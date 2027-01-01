import { useFrame } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { RoundedBox } from '@react-three/drei';
import { print, Studio } from './models';

export function Report() {
  const ref = useRef<THREE.Group>(null), sheet = useRef<THREE.Mesh>(null);
  // Illustrative page: ruled lines only, no patient or result data.
  const page = useMemo(() => print(512, 680, c => {
    c.fillStyle = '#fbfaf6'; c.fillRect(0, 0, 512, 680);
    c.fillStyle = '#1f5e52'; c.fillRect(44, 44, 200, 24);
    c.fillStyle = '#c9ced0'; for (let y = 110; y < 630; y += 38) { c.fillRect(44, y, 190, 9); c.fillRect(270, y, 70, 9); c.fillRect(380, y, 88, 9); }
    c.strokeStyle = '#8b9598'; c.lineWidth = 2; for (const y of [92, 244, 396]) { c.beginPath(); c.moveTo(44, y); c.lineTo(468, y); c.stroke(); }
  }), []);
  const leaf = useMemo(() => new THREE.PlaneGeometry(1.32, 1.76, 24, 2), []);
  useFrame(({ clock }) => {
    const t = clock.elapsedTime, p = leaf.attributes.position;
    const lift = (1 - Math.cos(t * 1.1)) / 2;
    for (let i = 0; i < p.count; i++) { const u = (p.getX(i) + 0.66) / 1.32; p.setZ(i, lift * 0.34 * u ** 3); }
    p.needsUpdate = true; leaf.computeVertexNormals();
    if (ref.current) ref.current.rotation.y = -0.25 + Math.sin(t * 0.35) * 0.18;
  });
  const board = (c: string) => <meshStandardMaterial color={c} roughness={0.75} />;
  return (
    <group ref={ref} rotation-x={-0.12}>
      <Studio />
      <RoundedBox args={[1.62, 2.06, 0.06]} radius={0.025} position-z={-0.1}>{board('#24564b')}</RoundedBox>
      <RoundedBox args={[0.6, 0.2, 0.06]} radius={0.025} position={[-0.42, 1.08, -0.1]}>{board('#24564b')}</RoundedBox>
      {[0, 1, 2].map(i => <mesh key={i} position={[0.015 * i, 0.06 - 0.012 * i, -0.04 + i * 0.012]} rotation-z={(i - 1) * -0.018}><planeGeometry args={[1.34, 1.78]} />{board('#ece8df')}</mesh>)}
      <mesh ref={sheet} geometry={leaf} position={[0, 0.06, 0.01]}><meshStandardMaterial map={page} roughness={0.88} side={THREE.DoubleSide} /></mesh>
      <RoundedBox args={[1.62, 0.92, 0.05]} radius={0.02} position={[0, -0.6, 0.14]} rotation-x={0.08}>{board('#2f7565')}</RoundedBox>
      <mesh position={[0, 0.9, 0.05]}><boxGeometry args={[0.46, 0.13, 0.08]} /><meshStandardMaterial color="#c9ced2" metalness={1} roughness={0.28} /></mesh>
    </group>
  );
}

const fire = (seed: number, alpha: number) => new THREE.ShaderMaterial({
  transparent: true, depthWrite: false, side: THREE.DoubleSide,
  uniforms: { t: { value: 0 }, seed: { value: seed }, alpha: { value: alpha } },
  vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader: `uniform float t,seed,alpha;varying vec2 u;
    float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
    float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
    float fbm(vec2 p){return .55*n(p)+.3*n(p*2.1)+.15*n(p*4.3);}
    void main(){
      float q=fbm(vec2(u.x*4.+seed,u.y*3.-t*2.4)), x=(u.x-.5)*2.+(q-.5)*u.y*1.3;
      float body=1.-smoothstep(0.,.28,abs(x)-(.62*pow(max(0.,1.-u.y),.65)*smoothstep(0.,.22,u.y+.05)));
      float a=body*smoothstep(.02,.16,u.y)*smoothstep(.15,.55,q+(1.-u.y)*.75);
      float core=clamp((1.-abs(x)*2.2)*(1.-u.y*1.7),0.,1.);
      vec3 col=mix(vec3(.55,.05,.0),vec3(1.,.42,.03),smoothstep(0.,.55,a*(1.-u.y)));
      col=mix(col,vec3(1.,.88,.5),core);
      gl_FragColor=vec4(col,a*alpha);
    }`,
});

export function Flame() {
  const mats = useMemo(() => [fire(0, 0.95), fire(3.7, 0.75), fire(8.1, 0.65)], []);
  const light = useRef<THREE.PointLight>(null);
  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    mats.forEach(m => { m.uniforms.t.value = t; });
    if (light.current) light.current.intensity = 2.2 + Math.sin(t * 13) * 0.25 + Math.sin(t * 7.3) * 0.2;
  });
  return (
    <group position-y={-0.1}>
      {mats.map((m, i) => <mesh key={i} material={m} position-y={0.28} rotation-y={(i * Math.PI) / 3}><planeGeometry args={[1.5, 2.3]} /></mesh>)}
      <pointLight ref={light} position={[0, -0.5, 0.4]} color="#ff8a2a" />
      <mesh position-y={-1.02}><cylinderGeometry args={[0.52, 0.4, 0.34, 72]} /><meshStandardMaterial color="#5b5f63" metalness={0.9} roughness={0.32} /></mesh>
      <mesh position-y={-0.84} rotation-x={Math.PI / 2}><torusGeometry args={[0.5, 0.035, 16, 72]} /><meshStandardMaterial color="#a9782f" metalness={1} roughness={0.25} /></mesh>
    </group>
  );
}


const glass = { color: '#5b8296', metalness: 0.75, roughness: 0.06, envMapIntensity: 2 };
function Wing({ w, h, d, x, z }: { w: number; h: number; d: number; x: number; z: number }) {
  const floors = Math.round(h / 0.26), bays = Math.round(w / 0.16);
  return (
    <group position={[x, -0.8 + h / 2, z]}>
      <mesh castShadow><boxGeometry args={[w, h, d]} /><meshPhysicalMaterial {...glass} /></mesh>
      {Array.from({ length: floors + 1 }, (_, i) => <mesh key={`f${i}`} position-y={-h / 2 + (i * h) / floors}><boxGeometry args={[w + 0.05, i === floors ? 0.09 : 0.055, d + 0.05]} /><meshStandardMaterial color="#e9e7e0" roughness={0.65} /></mesh>)}
      {Array.from({ length: bays + 1 }, (_, i) => <mesh key={`b${i}`} position={[-w / 2 + (i * w) / bays, 0, d / 2 + 0.008]}><boxGeometry args={[0.012, h, 0.012]} /><meshStandardMaterial color="#c7cdd0" metalness={0.8} roughness={0.35} /></mesh>)}
    </group>
  );
}

export function Hospital() {
  const ref = useRef<THREE.Group>(null);
  const sign = useMemo(() => print(512, 96, c => { c.fillStyle = '#f4f2ec'; c.fillRect(0, 0, 512, 96); c.fillStyle = '#b4232b'; c.font = '700 64px sans-serif'; c.textAlign = 'center'; c.fillText('HOSPITAL', 256, 70); }), []);
  useFrame(({ clock }) => { if (ref.current) ref.current.rotation.y = -0.32 + Math.sin(clock.elapsedTime * 0.22) * 0.2; });
  return (
    <group ref={ref} rotation-x={0.09} scale={1.04}>
      <Studio />
      <Wing w={1.15} h={1.75} d={0.7} x={0} z={-0.1} />
      <Wing w={0.95} h={1.05} d={0.62} x={-1.02} z={0} />
      <Wing w={0.95} h={1.05} d={0.62} x={1.02} z={0} />
      <mesh position={[0, 0.82, 0.275]}><planeGeometry args={[0.86, 0.16]} /><meshBasicMaterial map={sign} toneMapped={false} /></mesh>
      <mesh position={[0, -0.47, 0.5]}><boxGeometry args={[1.05, 0.06, 0.55]} /><meshStandardMaterial color="#e9e7e0" /></mesh>
      {[-0.46, 0.46].map(x => <mesh key={x} position={[x, -0.64, 0.72]}><cylinderGeometry args={[0.016, 0.016, 0.32, 12]} /><meshStandardMaterial color="#c9ced2" metalness={1} roughness={0.25} /></mesh>)}
      <mesh position={[0, -0.65, 0.262]}><planeGeometry args={[0.5, 0.29]} /><meshStandardMaterial color="#fff1d6" emissive="#ffca78" emissiveIntensity={0.7} /></mesh>
      <mesh position={[0, -0.845, 0.2]}><boxGeometry args={[3.2, 0.08, 1.6]} /><meshStandardMaterial color="#8d918f" roughness={0.95} /></mesh>
      {[-1.4, -1.12, -0.84, 0.84, 1.12, 1.4].map(x => (
        <group key={x} position={[x, -0.8, 0.72]}>
          <mesh position-y={0.09}><cylinderGeometry args={[0.012, 0.018, 0.18, 8]} /><meshStandardMaterial color="#5a4333" /></mesh>
          <mesh position-y={0.24} scale={[1, 1.15, 1]}><icosahedronGeometry args={[0.11, 3]} /><meshStandardMaterial color="#3f6444" roughness={1} /></mesh>
        </group>
      ))}
    </group>
  );
}
