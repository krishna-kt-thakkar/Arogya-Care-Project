// Desk weekly tracker: seven enamel segments, a detent peg per day and a pointer dial, filled only from saved records.
import { useFrame, useThree } from '@react-three/fiber';
import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { Box, Metal, Std, useCanvas, useDisposable, useGrain, useTween } from './kit3d';
import type { ModelProps } from './types';

const DAYS = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];
const STEP = (Math.PI * 2) / 7, GAP = 0.07;
/** centre angle of a day, clockwise from twelve o'clock */
const mid = (i: number) => Math.PI / 2 - i * STEP;

function arc(inner: number, outer: number, from: number, to: number, depth: number) {
  const s = new THREE.Shape();
  s.absarc(0, 0, outer, from, to, false);
  s.absarc(0, 0, inner, to, from, true);
  return new THREE.ExtrudeGeometry(s, { depth, curveSegments: 32, bevelEnabled: true, bevelSize: 0.008, bevelThickness: 0.008, bevelSegments: 2 });
}

/** Critically-damped-ish spring with a little overshoot, like a detent. */
function useDetent(target: number, calm: boolean, apply: (v: number) => void) {
  const x = useRef(0), v = useRef(0);
  const invalidate = useThree(s => s.invalidate);
  useEffect(() => { invalidate(); }, [target, invalidate]);
  useFrame((s, dt) => {
    const h = Math.min(dt, 0.033);
    if (calm) { x.current = target; v.current = 0; } else {
      v.current += ((target - x.current) * 190 - v.current * 17) * h;
      x.current += v.current * h;
    }
    apply(x.current);
    if (Math.abs(target - x.current) > 0.001 || Math.abs(v.current) > 0.01) s.invalidate();
  });
}

function Day({ i, ratio, selected, calm }: { i: number; ratio: number; selected: boolean; calm: boolean }) {
  const track = useDisposable(() => arc(0.7, 0.98, mid(i) - STEP / 2 + GAP / 2, mid(i) + STEP / 2 - GAP / 2, 0.02), [i]);
  const fill = useRef<THREE.Mesh>(null), peg = useRef<THREE.Group>(null);
  const fillGeometry = useRef<THREE.BufferGeometry | null>(null);
  const drawn = useRef(-1);
  useEffect(() => () => fillGeometry.current?.dispose(), []);
  // enamel sweeps clockwise across the segment
  useTween(ratio, v => {
    if (!fill.current || Math.abs(v - drawn.current) < 0.004) return;
    drawn.current = v;
    fillGeometry.current?.dispose();
    const start = mid(i) + STEP / 2 - GAP / 2 - 0.012;
    fill.current.visible = v > 0.01;
    fillGeometry.current = arc(0.72, 0.96, start - (STEP - GAP - 0.024) * Math.max(v, 0.02), start, 0.022);
    fill.current.geometry = fillGeometry.current;
  }, calm, 6);
  useDetent(ratio >= 1 ? 1 : 0, calm, v => { if (peg.current) peg.current.position.z = 0.05 + v * 0.075; });
  return (
    <group>
      <mesh geometry={track} position-z={0.012} receiveShadow><meshPhysicalMaterial color={selected ? '#f3e9d8' : '#b9b0a0'} roughness={0.55} /></mesh>
      <mesh ref={fill} position-z={0.036} visible={false} castShadow><meshPhysicalMaterial color="#0f6f5f" roughness={0.16} clearcoat={1} /></mesh>
      <group ref={peg} position={[Math.cos(mid(i)) * 0.62, Math.sin(mid(i)) * 0.62, 0.05]}>
        <mesh rotation-x={Math.PI / 2} castShadow><cylinderGeometry args={[0.042, 0.048, 0.09, 32]} /><Metal color={ratio >= 1 ? '#d2a85c' : '#8b8f92'} roughness={0.25} /></mesh>
      </group>
    </group>
  );
}

export default function HabitDial({ active, calm, habit }: ModelProps) {
  const grain = useGrain(4);
  const total = habit?.total ?? 0;
  const ratio = (i: number) => (total ? Math.min(1, (habit!.done[i] ?? 0) / total) : 0);
  const week = total ? habit!.done.reduce((a, n) => a + Math.min(n, total), 0) / (total * 7) : 0;
  const labels = useCanvas(1024, 1024, g => {
    g.translate(512, 512); g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '700 36px Inter, Arial';
    DAYS.forEach((d, i) => {
      const a = -mid(i);
      g.fillStyle = habit && i === habit.today ? '#8c2f3b' : '#4b4a47';
      g.fillText(d, Math.cos(a) * 480, Math.sin(a) * 480);
    });
  }, [habit?.today]);
  const ring = useDisposable(() => new THREE.TorusGeometry(1.29, 0.022, 16, 180, Math.PI * 2 * Math.max(week, 0.0001)), [week]);
  const pointer = useRef<THREE.Group>(null), root = useRef<THREE.Group>(null);
  // the dial clicks round to the chosen day by the shortest way
  const angle = useRef(Math.PI / 2);
  const want = habit ? mid(habit.selected) : Math.PI / 2;
  angle.current += Math.atan2(Math.sin(want - angle.current), Math.cos(want - angle.current));
  useDetent(angle.current, calm, v => { if (pointer.current) pointer.current.rotation.z = v - Math.PI / 2; });
  useTween(active ? 1 : 0, v => { if (root.current) root.current.rotation.y = -0.22 + v * 0.12; }, calm);
  return (
    <group ref={root} rotation-y={-0.22}>
      {/* stone wedge stand */}
      <Box size={[2.3, 0.2, 1.25]} r={0.07} position={[0, -1.2, -0.05]}><meshPhysicalMaterial color="#2c2b2e" roughness={0.55} bumpMap={grain} bumpScale={1.5} /></Box>
      <Box size={[1.2, 0.5, 0.45]} r={0.1} position={[0, -0.95, -0.28]}><meshPhysicalMaterial color="#2c2b2e" roughness={0.55} bumpMap={grain} bumpScale={1.5} /></Box>
      <group position={[0, 0.12, 0]} rotation-x={-0.24}>
        {/* machined body and bezel */}
        <mesh rotation-x={Math.PI / 2} position-z={-0.12} castShadow receiveShadow><cylinderGeometry args={[1.34, 1.3, 0.24, 96]} /><Metal color="#8e9194" roughness={0.34} /></mesh>
        <mesh castShadow><torusGeometry args={[1.29, 0.055, 24, 140]} /><Metal color="#c9ccce" roughness={0.2} /></mesh>
        <mesh position-z={0.004} receiveShadow><circleGeometry args={[1.25, 96]} /><meshPhysicalMaterial color="#e8e1d2" roughness={0.75} bumpMap={grain} bumpScale={0.5} /></mesh>
        <mesh position-z={0.011}><planeGeometry args={[2.4, 2.4]} /><meshStandardMaterial map={labels} transparent roughness={0.7} /></mesh>
        {DAYS.map((d, i) => <Day key={d} i={i} ratio={ratio(i)} selected={habit?.selected === i} calm={calm} />)}
        {/* week total, clockwise from the top */}
        {week > 0 && <group rotation-z={Math.PI / 2} scale-y={-1}><mesh geometry={ring} position-z={0.05}><meshPhysicalMaterial color="#c2475a" roughness={0.2} clearcoat={1} side={THREE.DoubleSide} /></mesh></group>}
        {/* knurled centre dial with pointer */}
        <group ref={pointer}>
          <mesh rotation-x={Math.PI / 2} position-z={0.09} castShadow><cylinderGeometry args={[0.3, 0.32, 0.16, 72]} /><Metal color="#b6975f" roughness={0.3} /></mesh>
          {Array.from({ length: 56 }, (_, k) => { const a = (k / 56) * Math.PI * 2; return <Box key={k} size={[0.014, 0.022, 0.14]} r={0.003} position={[Math.cos(a) * 0.312, Math.sin(a) * 0.312, 0.09]} rotation-z={a}><Metal color="#a3854f" roughness={0.35} /></Box>; })}
          <mesh position-z={0.175}><circleGeometry args={[0.24, 64]} /><Metal color="#d9c08a" roughness={0.45} /></mesh>
          <Box size={[0.026, 0.34, 0.016]} position={[0, 0.4, 0.18]}><Metal color="#8c2f3b" roughness={0.3} /></Box>
          <mesh position={[0, 0.14, 0.186]}><circleGeometry args={[0.028, 24]} /><Std color="#8c2f3b" /></mesh>
        </group>
        {/* thin glass cover */}
        <mesh position-z={0.02} rotation-x={Math.PI / 2} scale={[1, 0.22, 1]}><sphereGeometry args={[1.24, 72, 24, 0, Math.PI * 2, 0, Math.PI / 2]} /><meshPhysicalMaterial color="#ffffff" transparent opacity={0.07} roughness={0.02} clearcoat={1} depthWrite={false} /></mesh>
      </group>
    </group>
  );
}
