// A ceramic breathing sculpture: two glazed shells round a frosted core on a stone plinth.
import { useFrame, useThree } from '@react-three/fiber';
import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { useDisposable, useGrain, useTween } from './kit3d';
import type { ModelProps } from './types';

// light colour for the mood the user tapped
const TONES: Record<string, string> = { Good: '#ffc46b', Okay: '#6fd6c2', Low: '#7ea6e8', Anxious: '#b9a2ea', Angry: '#ee8d78' };
const REST = '#ffb784';
// the page's circle grows for the first 40% of a 12 s cycle and shrinks for the rest
const CYCLE = 12, IN = 0.4;
const breathAt = (t: number) => {
  const u = (t % CYCLE) / CYCLE;
  return u < IN ? (1 - Math.cos((u / IN) * Math.PI)) / 2 : (1 + Math.cos(((u - IN) / (1 - IN)) * Math.PI)) / 2;
};

/** One curved shell with thickness, lathed through part of a turn. */
function shellGeometry(from: number) {
  const outer: THREE.Vector2[] = [], inner: THREE.Vector2[] = [];
  for (let i = 0; i <= 40; i++) {
    const a = 0.02 + (i / 40) * 2.15; // from the base up, open at the top
    const r = Math.sin(a) * (1 - 0.1 * Math.cos(a));
    outer.push(new THREE.Vector2(r * 0.86, -Math.cos(a) * 1.0));
    inner.push(new THREE.Vector2(r * 0.8, -Math.cos(a) * 0.93));
  }
  const lip = outer[40].clone().lerp(inner[40], 0.5).add(new THREE.Vector2(0, 0.035));
  return new THREE.LatheGeometry([...outer, lip, ...inner.reverse()], 72, from, Math.PI * 0.58);
}

export default function MoodStone({ calm, active, mood }: ModelProps) {
  const grain = useGrain(3);
  // the shells cup the core from both sides and leave the front open
  const rightShell = useDisposable(() => shellGeometry(Math.PI * 0.37));
  const leftShell = useDisposable(() => shellGeometry(Math.PI * 1.05));
  const invalidate = useThree(s => s.invalidate);
  const core = useRef<THREE.Group>(null), left = useRef<THREE.Group>(null), right = useRef<THREE.Group>(null), root = useRef<THREE.Group>(null);
  const glow = useRef<THREE.MeshStandardMaterial>(null), skin = useRef<THREE.MeshPhysicalMaterial>(null), lamp = useRef<THREE.PointLight>(null);
  const t = useRef(0), level = useRef(0.25);
  const breathing = !!mood?.breathing;
  const tone = useRef(new THREE.Color(REST));
  useEffect(() => { t.current = 0; invalidate(); }, [breathing, mood?.mood, invalidate]);
  useFrame((s, dt) => {
    const h = Math.min(dt, 0.05);
    const goal = new THREE.Color(TONES[mood?.mood ?? ''] ?? REST);
    if (calm) tone.current.copy(goal); else tone.current.lerp(goal, 1 - Math.exp(-2 * h));
    // wall-clock time, so a slow device does not drift from the page's circle
    if (breathing) t.current += Math.min(dt, 0.5);
    // reduced motion keeps the core still; the page's text still paces the breath
    const want = breathing && !calm ? breathAt(t.current) : 0.25;
    level.current = calm ? want : THREE.MathUtils.damp(level.current, want, 6, h);
    const v = level.current;
    core.current?.scale.setScalar(0.8 + v * 0.34);
    if (left.current) left.current.rotation.z = v * 0.26;
    if (right.current) right.current.rotation.z = -v * 0.26;
    if (glow.current) { glow.current.emissive.copy(tone.current); glow.current.emissiveIntensity = 0.2 + v * 0.95; glow.current.color.copy(tone.current).lerp(new THREE.Color('#8a7a6c'), 0.25); }
    skin.current?.color.copy(tone.current).lerp(new THREE.Color('#ffffff'), 0.55);
    if (lamp.current) { lamp.current.color.copy(tone.current); lamp.current.intensity = 0.5 + v * 2.4; }
    const settled = !breathing && Math.abs(v - want) < 0.002 && Math.abs(tone.current.r - goal.r) + Math.abs(tone.current.g - goal.g) + Math.abs(tone.current.b - goal.b) < 0.01;
    if (!settled && !(calm)) s.invalidate();
  });
  useTween(active ? 1 : 0, v => { if (root.current) root.current.rotation.y = -0.25 + v * 0.3; }, calm);
  const glaze = <meshPhysicalMaterial color="#b79c8b" roughness={0.36} clearcoat={0.75} clearcoatRoughness={0.18} bumpMap={grain} bumpScale={0.35} side={THREE.DoubleSide} />;
  return (
    <group ref={root} rotation-y={-0.25}>
      {/* the two shells pivot at their base */}
      <group position-y={-0.93}>
        <group ref={left}><mesh geometry={leftShell} position-y={0.95} castShadow receiveShadow>{glaze}</mesh></group>
        <group ref={right}><mesh geometry={rightShell} position-y={0.95} castShadow receiveShadow>{glaze}</mesh></group>
      </group>
      <group ref={core} position-y={-0.02}>
        <mesh scale={[0.52, 0.72, 0.52]}><sphereGeometry args={[1, 64, 48]} /><meshStandardMaterial ref={glow} color="#d9c3ae" roughness={0.5} emissive={REST} emissiveIntensity={0.5} /></mesh>
        <mesh scale={[0.59, 0.8, 0.59]}><sphereGeometry args={[1, 64, 48]} /><meshPhysicalMaterial ref={skin} transparent opacity={0.3} roughness={0.28} clearcoat={1} depthWrite={false} envMapIntensity={1.8} /></mesh>
        <pointLight ref={lamp} distance={2.6} intensity={1} />
      </group>
      <mesh position-y={-1.03} castShadow><cylinderGeometry args={[0.44, 0.52, 0.12, 80]} /><meshPhysicalMaterial color="#b6975f" metalness={0.9} roughness={0.34} /></mesh>
      <mesh position-y={-1.19} castShadow receiveShadow><cylinderGeometry args={[0.86, 0.9, 0.2, 96]} /><meshPhysicalMaterial color="#5e5650" roughness={0.82} bumpMap={grain} bumpScale={2.5} /></mesh>
    </group>
  );
}
