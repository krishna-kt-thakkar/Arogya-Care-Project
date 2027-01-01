// A bench instrument: ceramic core in a glass shell, support rings and fibre paths. Light moves only as the chat does.
import { useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { Metal, Std, useDisposable, useGrain, useTween } from './kit3d';
import type { AiState, ModelProps } from './types';

const vertexShader = 'varying vec2 v; void main(){ v = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }';
// a soft packet travelling along the fibre; uv.x runs from the core (0) to the node (1)
const fragmentShader = `uniform float head; uniform float power; uniform float base; uniform vec3 colour; varying vec2 v;
void main(){ float d = (v.x - head) / 0.13; float pulse = exp(-d * d) * power; vec3 c = mix(vec3(0.20,0.30,0.32), colour, clamp(base + pulse, 0.0, 1.0)); gl_FragColor = vec4(c + colour * pulse * 0.8, 1.0); }`;

const PATHS = 9;
const nodeAt = (i: number) => {
  const a = (i / PATHS) * Math.PI * 2 + 0.3, y = Math.sin(i * 2.4) * 0.48;
  const r = Math.sqrt(0.8 * 0.8 - y * y);
  return new THREE.Vector3(Math.cos(a) * r, y, Math.sin(a) * r);
};

/** head position and strength of path i at time t */
function signal(state: AiState, i: number, t: number): [number, number, number] {
  if (state === 'listening') return [1 - ((t * 0.75 + (i % 3) / 3) % 1), i % 2 ? 0 : 1, 0.12];
  if (state === 'thinking') { const k = ((t * 2.6) - i * 0.9) % PATHS; const p = (k + PATHS) % PATHS; return [p / 1.6, p < 1.6 ? 1 : 0, 0.14]; }
  if (state === 'responding') return [Math.min(1.3, t * 0.9), 1, 0.18];
  if (state === 'off') return [-1, 0, 0];
  return [(t * 0.16) % 1.3, i === 0 ? 0.55 : 0, 0.07];
}

export default function AssistantCore({ calm, active, ai = 'idle' }: ModelProps) {
  const grain = useGrain(3);
  const invalidate = useThree(s => s.invalidate);
  const since = useRef(0), time = useRef(0);
  useEffect(() => { since.current = time.current; invalidate(); }, [ai, invalidate]);
  const paths = useMemo(() => Array.from({ length: PATHS }, (_, i) => {
    const end = nodeAt(i);
    const bend = end.clone().multiplyScalar(0.62).add(new THREE.Vector3(Math.cos(i * 3.1) * 0.2, Math.sin(i * 1.7) * 0.22, Math.sin(i * 2.2) * 0.2));
    return { end, curve: new THREE.CatmullRomCurve3([end.clone().setLength(0.34), bend, end]) };
  }), []);
  const fibres = useMemo(() => paths.map(p => new THREE.TubeGeometry(p.curve, 60, 0.014, 10)), [paths]);
  const materials = useMemo(() => paths.map(() => new THREE.ShaderMaterial({ vertexShader, fragmentShader, uniforms: { head: { value: 0 }, power: { value: 0 }, base: { value: 0.07 }, colour: { value: new THREE.Color('#38e0d0') } } })), [paths]);
  useEffect(() => () => { fibres.forEach(f => f.dispose()); materials.forEach(m => m.dispose()); }, [fibres, materials]);
  const heart = useRef<THREE.MeshStandardMaterial>(null);
  const lamps = useRef<(THREE.MeshStandardMaterial | null)[]>([]);

  useFrame((s, dt) => {
    time.current += Math.min(dt, 0.05);
    const t = calm ? 0.45 : time.current - since.current;
    materials.forEach((m, i) => {
      const [head, power, base] = signal(ai, i, t);
      m.uniforms.head.value = head; m.uniforms.power.value = calm ? 0 : power; m.uniforms.base.value = ai === 'off' ? 0 : calm && ai !== 'idle' ? 0.6 : base;
      m.uniforms.colour.value.set(ai === 'responding' ? '#ff9b8a' : '#38e0d0');
      const lamp = lamps.current[i];
      if (lamp) lamp.emissiveIntensity = ai === 'off' ? 0 : 0.25 + (power && !calm ? Math.exp(-(((head - 1) / 0.18) ** 2)) * 2.2 : 0);
    });
    if (heart.current) heart.current.emissiveIntensity = ai === 'off' ? 0 : ai === 'thinking' && !calm ? 0.9 + Math.sin(t * 5) * 0.35 : ai === 'responding' ? Math.max(0.5, 1.8 - t) : 0.5;
    // idle keeps a slow circulation; with reduced motion it draws once and stops
    if (!calm && ai !== 'off') s.invalidate();
  });

  const root = useRef<THREE.Group>(null);
  useTween(active ? 1 : 0, v => { if (root.current) root.current.rotation.y = v * 0.35; }, calm);
  const core = useDisposable(() => new THREE.IcosahedronGeometry(0.33, 1));
  const seams = useDisposable(() => new THREE.EdgesGeometry(core), [core]);
  return (
    <group position-y={0.08}>
      <group ref={root}>
        <mesh geometry={core} castShadow><meshPhysicalMaterial color="#e9e6df" roughness={0.32} clearcoat={0.8} flatShading bumpMap={grain} bumpScale={0.3} /></mesh>
        <lineSegments geometry={seams} scale={1.012}><lineBasicMaterial color={ai === 'off' ? '#556' : '#1fb8aa'} /></lineSegments>
        <mesh><sphereGeometry args={[0.345, 48, 32]} /><meshStandardMaterial ref={heart} transparent opacity={0.16} color="#6ff5e6" emissive="#38e0d0" depthWrite={false} /></mesh>
        {paths.map((p, i) => (
          <group key={i}>
            <mesh geometry={fibres[i]} material={materials[i]} />
            <group position={p.end} onUpdate={g => g.lookAt(0, 0.08, 0)}>
              <mesh rotation-x={Math.PI / 2} castShadow><cylinderGeometry args={[0.055, 0.065, 0.075, 32]} /><Metal color="#c7b07e" roughness={0.3} /></mesh>
              <mesh position-z={-0.042}><sphereGeometry args={[0.032, 24, 16]} /><meshStandardMaterial ref={m => { lamps.current[i] = m; }} color="#dffbf7" emissive="#38e0d0" emissiveIntensity={0.3} /></mesh>
            </group>
          </group>
        ))}
      </group>
      {/* support rings */}
      <mesh rotation-x={Math.PI / 2 - 0.0} castShadow><torusGeometry args={[1.02, 0.032, 20, 160]} /><Metal color="#d3d5d7" roughness={0.26} /></mesh>
      <mesh rotation={[0.25, 0, 0.62]} castShadow><torusGeometry args={[0.99, 0.018, 16, 160]} /><Metal color="#b6975f" roughness={0.3} /></mesh>
      <mesh rotation={[0, Math.PI / 2 - 0.3, 0]} castShadow><torusGeometry args={[1.0, 0.022, 16, 160]} /><meshPhysicalMaterial color="#e7e3da" roughness={0.25} clearcoat={1} /></mesh>
      {/* glass shell */}
      <mesh renderOrder={2}><sphereGeometry args={[0.93, 72, 48]} /><meshPhysicalMaterial color="#dff3f4" transparent opacity={0.1} roughness={0.02} clearcoat={1} depthWrite={false} envMapIntensity={2.4} /></mesh>
      {/* stem and weighted base */}
      <mesh position-y={-1.1} castShadow><cylinderGeometry args={[0.09, 0.16, 0.2, 40]} /><Metal color="#b6975f" roughness={0.3} /></mesh>
      <mesh position-y={-1.27} castShadow receiveShadow><cylinderGeometry args={[0.68, 0.74, 0.17, 96]} /><meshPhysicalMaterial color="#24262b" roughness={0.42} clearcoat={0.4} bumpMap={grain} bumpScale={0.6} /></mesh>
      <mesh position-y={-1.18} rotation-x={Math.PI / 2}><torusGeometry args={[0.6, 0.012, 10, 120]} /><Std color="#0c2f30" emissive="#38e0d0" emissiveIntensity={ai === 'off' ? 0 : ai === 'idle' ? 0.35 : 1} /></mesh>
    </group>
  );
}
