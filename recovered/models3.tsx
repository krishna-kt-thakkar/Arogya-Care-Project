import { RoundedBox, useTexture } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { print, Studio } from './models';

type V = [number, number, number];
const Box = ({ s, p, c, r = 0.03, m = 0, ro = 0.5 }: { s: V; p?: V; c: string; r?: number; m?: number; ro?: number }) => (
  <RoundedBox args={s} position={p} radius={r} smoothness={4}><meshStandardMaterial color={c} metalness={m} roughness={ro} /></RoundedBox>
);
const Gold = () => <meshPhysicalMaterial color="#d9aa45" metalness={0.85} roughness={0.28} clearcoat={0.5} envMapIntensity={3.5} emissive="#3a2805" side={THREE.DoubleSide} />;
const useAnim = (fn: (g: THREE.Group, t: number) => void) => {
  const ref = useRef<THREE.Group>(null);
  useFrame(({ clock }) => { if (ref.current) fn(ref.current, clock.elapsedTime); });
  return ref;
};

export function Emergency() {
  const lid = useAnim((g, t) => { g.rotation.x = -1.75 * THREE.MathUtils.smoothstep(Math.sin(t * 0.7), -0.1, 0.7); });
  const red = '#a51d24';
  return (
    <group rotation={[0.55, -0.4, 0]} position-y={-0.2}>
      <Studio />
      <Box s={[2.1, 0.12, 1.3]} p={[0, -0.42, 0]} c={red} ro={0.35} />
      {[-0.62, 0.62].map(z => <Box key={z} s={[2.1, 0.55, 0.08]} p={[0, -0.14, z]} c={red} ro={0.35} />)}
      {[-1.01, 1.01].map(x => <Box key={x} s={[0.08, 0.55, 1.2]} p={[x, -0.14, 0]} c={red} ro={0.35} />)}
      {[-0.65, -0.3].map(x => <mesh key={x} position={[x, -0.18, -0.1]} rotation-x={Math.PI / 2}><cylinderGeometry args={[0.15, 0.15, 0.6, 40]} /><meshStandardMaterial color="#f1ede2" roughness={0.95} /></mesh>)}
      <Box s={[0.5, 0.22, 0.75]} p={[0.18, -0.24, -0.1]} c="#e9eef0" />
      <mesh position={[0.68, -0.14, -0.1]}><cylinderGeometry args={[0.15, 0.15, 0.42, 32]} /><meshPhysicalMaterial color="#8a4b17" roughness={0.1} clearcoat={1} /></mesh>
      {[-0.55, 0.55].map(x => <Box key={x} s={[0.18, 0.2, 0.06]} p={[x, 0.04, 0.67]} c="#c9ced2" m={0.9} ro={0.25} />)}
      <group ref={lid} position={[0, 0.15, -0.65]}>
        <Box s={[2.14, 0.22, 1.34]} p={[0, 0.11, 0.65]} c={red} r={0.08} ro={0.3} />
        <Box s={[0.62, 0.02, 0.19]} p={[0, 0.23, 0.65]} c="#f7f5ef" r={0.008} />
        <Box s={[0.19, 0.022, 0.62]} p={[0, 0.23, 0.65]} c="#f7f5ef" r={0.008} />
      </group>
    </group>
  );
}





export function Calendar() {
  // The real current month; no appointments are invented.
  const pages = useMemo(() => [0, 1].map(offset => print(512, 400, c => {
    const now = new Date(), m = new Date(now.getFullYear(), now.getMonth() + offset, 1);
    c.fillStyle = '#fbf9f4'; c.fillRect(0, 0, 512, 400);
    c.fillStyle = '#a8323a'; c.fillRect(0, 0, 512, 82);
    c.fillStyle = '#fff'; c.font = '600 38px sans-serif'; c.textAlign = 'center'; c.fillText(m.toLocaleString('en', { month: 'long', year: 'numeric' }), 256, 55);
    c.fillStyle = '#2a3438'; c.font = '26px sans-serif';
    const days = new Date(m.getFullYear(), m.getMonth() + 1, 0).getDate();
    for (let d = 1; d <= days; d++) { const i = d + m.getDay() - 1; c.fillText(String(d), 52 + (i % 7) * 68, 130 + Math.floor(i / 7) * 50); }
  })), []);
  const leaf = useAnim((g, t) => { g.rotation.x = -Math.PI * 1.1 * THREE.MathUtils.smoothstep((t % 4.5) / 4.5, 0.65, 0.98); });
  return (
    <group rotation={[0.1, -0.35, 0]}>
      <Studio />
      <Box s={[2, 1.66, 0.09]} p={[0, -0.05, -0.08]} c="#22343a" />
      <Box s={[2.05, 0.1, 0.75]} p={[0, -0.9, -0.15]} c="#22343a" />
      <mesh position={[0, -0.07, -0.025]}><planeGeometry args={[1.86, 1.45]} /><meshStandardMaterial map={pages[1]} roughness={0.85} /></mesh>
      <group ref={leaf} position={[0, 0.655, 0.01]}><mesh position-y={-0.725}><planeGeometry args={[1.86, 1.45]} /><meshStandardMaterial map={pages[0]} roughness={0.85} side={THREE.DoubleSide} /></mesh></group>
      {Array.from({ length: 11 }, (_, i) => <mesh key={i} position={[(i - 5) * 0.16, 0.71, -0.02]} rotation-y={Math.PI / 2}><torusGeometry args={[0.085, 0.014, 10, 32]} /><meshStandardMaterial color="#cdd2d6" metalness={1} roughness={0.25} /></mesh>)}
    </group>
  );
}

export function Globe() {
  const map = useTexture('/models/earth.png');
  map.colorSpace = THREE.SRGBColorSpace;
  const spin = useAnim((g, t) => { g.rotation.y = -2.95 + Math.sin(t * 0.22) * 0.9; });
  const ping = useAnim((g, t) => { const k = (t * 0.7) % 1; g.scale.setScalar(0.5 + k * 1.6); ((g.children[0] as THREE.Mesh).material as THREE.Material).opacity = 1 - k; });
  // A marker over central India.
  const lat = (22 * Math.PI) / 180, lon = (79 * Math.PI) / 180;
  const pin = new THREE.Vector3(Math.cos(lat) * Math.cos(lon), Math.sin(lat), -Math.cos(lat) * Math.sin(lon));
  const face = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), pin);
  return (
    <group rotation-x={0.3}>
      <Studio />
      <group ref={spin}>
        <mesh><sphereGeometry args={[1.12, 96, 64]} /><meshPhysicalMaterial map={map} roughness={0.38} clearcoat={0.7} /></mesh>
        <group position={pin.clone().multiplyScalar(1.135)} quaternion={face}>
          <mesh><sphereGeometry args={[0.035, 16, 16]} /><meshStandardMaterial color="#ff6b6b" emissive="#c22a31" /></mesh>
          <group ref={ping}><mesh><ringGeometry args={[0.06, 0.075, 48]} /><meshBasicMaterial color="#ffb3b3" transparent side={THREE.DoubleSide} /></mesh></group>
        </group>
      </group>
      <mesh rotation={[0, 0, 0.4]}><torusGeometry args={[1.27, 0.025, 12, 128, Math.PI * 1.15]} /><Gold /></mesh>
    </group>
  );
}
