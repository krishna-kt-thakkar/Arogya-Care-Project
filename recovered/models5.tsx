import { useFrame } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { Studio } from './models';

const silver = { color: '#c9ced3', metalness: 1, roughness: 0.26 };
const wine = '#6e1625';

function useTick(fn: (t: number) => void) { useFrame(({ clock }) => fn(clock.elapsedTime)); }

/** Rounded extrusion centred on z; its front face sits at depth / 2 + bevel. */
function slab(w: number, h: number, r: number, depth: number, bevel: number) {
  const s = new THREE.Shape(), x = w / 2 - bevel, y = h / 2 - bevel;
  s.absarc(x - r, y - r, r, 0, Math.PI / 2, false).absarc(r - x, y - r, r, Math.PI / 2, Math.PI, false)
    .absarc(r - x, r - y, r, Math.PI, Math.PI * 1.5, false).absarc(x - r, r - y, r, Math.PI * 1.5, Math.PI * 2, false);
  const g = new THREE.ExtrudeGeometry(s, { depth, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 6, curveSegments: 24 });
  g.translate(0, 0, -depth / 2);
  return g;
}

export function AIAssistantModel() {
  const root = useRef<THREE.Group>(null), core = useRef<THREE.Mesh>(null), pulses = useRef<THREE.Group>(null), nodes = useRef<THREE.Group>(null);
  const net = useMemo(() => {
    // Evenly spread nodes, each wired to the core by a curved pathway and to its neighbour.
    const pts = Array.from({ length: 18 }, (_, i) => {
      const y = 1 - (2 * (i + 0.5)) / 18, r = Math.sqrt(1 - y * y), a = i * 2.39996;
      return new THREE.Vector3(Math.cos(a) * r, y, Math.sin(a) * r).multiplyScalar(1.18);
    });
    const curves = pts.map((p, i) => new THREE.QuadraticBezierCurve3(new THREE.Vector3(), p.clone().multiplyScalar(0.5).applyAxisAngle(new THREE.Vector3(0, 1, 0), 0.7), i % 2 ? p : p.clone().multiplyScalar(0.98)));
    const links = pts.map((p, i) => new THREE.LineCurve3(p, pts[(i + 5) % 18]));
    return { pts, curves, tubes: curves.map(c => new THREE.TubeGeometry(c, 32, 0.012, 8)), links: links.map(c => new THREE.TubeGeometry(c, 2, 0.004, 6)) };
  }, []);
  useTick(t => {
    if (root.current) root.current.rotation.y = Math.sin(t * 0.3) * 0.45;
    core.current?.scale.setScalar(1 + Math.sin(t * 2) * 0.06);
    pulses.current?.children.forEach((m, i) => m.position.copy(net.curves[i * 3].getPoint((t * 0.55 + i * 0.17) % 1)));
    nodes.current?.children.forEach((m, i) => { ((m as THREE.Mesh).material as THREE.MeshStandardMaterial).emissiveIntensity = Math.max(0, Math.sin(t * 2.2 - i * 0.55)) ** 4 * 1.6; });
  });
  return (
    <group ref={root}>
      <Studio />
      <mesh ref={core}><icosahedronGeometry args={[0.3, 1]} /><meshPhysicalMaterial color={wine} metalness={0.7} roughness={0.18} clearcoat={1} flatShading emissive="#4a0d18" /></mesh>
      {[0, 1].map(i => <mesh key={i} rotation={[i ? 1.1 : -0.5, i ? 0.6 : 0, 0]}><torusGeometry args={[0.46 + i * 0.09, 0.018, 12, 96]} /><meshStandardMaterial {...silver} /></mesh>)}
      <mesh><sphereGeometry args={[0.66, 64, 48]} /><meshPhysicalMaterial color="#f3e6e4" transparent opacity={0.14} roughness={0.02} clearcoat={1} envMapIntensity={2.5} depthWrite={false} /></mesh>
      {net.tubes.map((g, i) => <mesh key={i} geometry={g}><meshStandardMaterial color="#8d7478" metalness={0.8} roughness={0.35} /></mesh>)}
      {net.links.map((g, i) => <mesh key={i} geometry={g}><meshStandardMaterial {...silver} /></mesh>)}
      <group ref={nodes}>{net.pts.map((p, i) => <mesh key={i} position={p}><sphereGeometry args={[0.065, 24, 16]} /><meshStandardMaterial color="#e9dfd8" metalness={0.6} roughness={0.25} emissive="#ff8a72" /></mesh>)}</group>
      <group ref={pulses}>{[0, 1, 2, 3, 4, 5].map(i => <mesh key={i}><sphereGeometry args={[0.04, 12, 12]} /><meshBasicMaterial color="#ffb7a0" /></mesh>)}</group>
    </group>
  );
}

export function MoodCompanionModel() {
  const petals = useRef<THREE.Group>(null), orb = useRef<THREE.MeshStandardMaterial>(null), halo = useRef<THREE.PointLight>(null);
  const petal = useMemo(() => {
    const g = new THREE.SphereGeometry(1, 64, 48), p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), y = p.getY(i), z = p.getZ(i), h = (y + 1) / 2;
      p.setXYZ(i, x * 0.34 * Math.sin(Math.PI * h * 0.85 + 0.2), h * 1.15, z * 0.07 + 0.36 * h * h - 0.1 * Math.sin(Math.PI * h));
    }
    g.computeVertexNormals();
    return g;
  }, []);
  useTick(t => {
    // 10 s breath: in 4, hold 1, out 4, rest 1.
    const s = t % 10, open = s < 4 ? THREE.MathUtils.smoothstep(s, 0, 4) : s < 5 ? 1 : 1 - THREE.MathUtils.smoothstep(s, 5, 9);
    petals.current?.children.forEach((g, i) => { g.children[0].rotation.x = (i < 8 ? 0.2 : 0.05) + open * (i < 8 ? 0.55 : 0.3); });
    if (orb.current) orb.current.emissiveIntensity = 0.35 + open * 0.8;
    if (halo.current) halo.current.intensity = 0.4 + open * 2.2;
    if (petals.current) petals.current.rotation.y = Math.sin(t * 0.2) * 0.3;
  });
  return (
    <group position-y={-0.45} rotation-x={0.36} scale={1.12}>
      <Studio />
      <group ref={petals}>
        {Array.from({ length: 13 }, (_, i) => {
          const inner = i >= 8;
          return (
            <group key={i} rotation-y={inner ? ((i - 8) / 5) * Math.PI * 2 + 0.4 : (i / 8) * Math.PI * 2}>
              <mesh geometry={petal} position-z={inner ? 0.14 : 0.24} scale={inner ? 0.72 : 1}>
                <meshPhysicalMaterial color={inner ? '#e9b9b4' : '#f4ebe2'} roughness={0.32} clearcoat={0.8} sheen={1} sheenColor="#ffd9d0" transparent opacity={0.94} />
              </mesh>
            </group>
          );
        })}
      </group>
      <mesh position-y={0.3}><sphereGeometry args={[0.2, 48, 32]} /><meshStandardMaterial ref={orb} color="#ffe3c4" emissive="#ff9d6b" roughness={0.3} /></mesh>
      <pointLight ref={halo} position={[0, 0.65, 0]} color="#ffb48a" distance={3} />
      <mesh position-y={-0.08}><cylinderGeometry args={[0.72, 0.84, 0.16, 96]} /><meshPhysicalMaterial color="#3a1a20" roughness={0.22} clearcoat={1} /></mesh>
      <mesh position-y={0.01} rotation-x={Math.PI / 2}><torusGeometry args={[0.72, 0.018, 12, 96]} /><meshStandardMaterial color="#c9a27a" metalness={1} roughness={0.3} /></mesh>
    </group>
  );
}

export function SmartwatchModel() {
  const root = useRef<THREE.Group>(null);
  const geo = useMemo(() => ({ body: slab(1.2, 1.42, 0.28, 0.2, 0.07), glass: slab(1.08, 1.3, 0.26, 0.03, 0.03), link: slab(0.76, 0.2, 0.05, 0.07, 0.025) }), []);
  // Placeholder interface: no reading is shown until a sensor is connected.
  const screen = useMemo(() => {
    const el = Object.assign(document.createElement('canvas'), { width: 384, height: 456 }), c = el.getContext('2d')!, tex = new THREE.CanvasTexture(el);
    tex.colorSpace = THREE.SRGBColorSpace;
    const draw = (t: number) => {
      c.clearRect(0, 0, 384, 456); c.fillStyle = '#0d0809'; c.beginPath(); c.roundRect(0, 0, 384, 456, 72); c.fill();
      c.lineWidth = 12; c.lineCap = 'round'; c.strokeStyle = '#3a1c22'; c.beginPath(); c.arc(192, 196, 130, 0, 7); c.stroke();
      c.strokeStyle = '#d8566a'; c.beginPath(); c.arc(192, 196, 130, t * 1.4, t * 1.4 + 1.3); c.stroke();
      c.textAlign = 'center'; c.fillStyle = '#f6f1ec'; c.font = '300 84px sans-serif'; c.fillText('– –', 192, 210); c.font = '30px sans-serif'; c.fillText('bpm', 192, 256);
      c.fillStyle = '#b79da1'; c.fillText('No sensor connected', 192, 392);
      tex.needsUpdate = true;
    };
    draw(0);
    return { tex, draw };
  }, []);
  const last = useRef(0);
  useTick(t => {
    if (root.current) root.current.rotation.set(0.1 + Math.sin(t * 0.7) * 0.08, -0.45 + Math.sin(t * 0.45) * 0.4, 0);
    if (t - last.current > 0.08 || t < last.current) { last.current = t; screen.draw(t); }
  });
  // Strap links follow a loop behind the case.
  const links = Array.from({ length: 19 }, (_, i) => { const a = 0.72 + (i / 18) * (Math.PI * 2 - 1.44); return { a, y: Math.sin(a) * 1.08, z: -0.62 + Math.cos(a) * 0.62 }; });
  return (
    <group ref={root}>
      <Studio />
      {links.map((l, i) => (
        <group key={i} position={[0, l.y, l.z]} rotation-x={Math.atan2(-Math.cos(l.a) * 1.08, -Math.sin(l.a) * 0.62) + Math.PI / 2}>
          <mesh geometry={geo.link}><meshStandardMaterial color="#3b1a21" roughness={0.72} /></mesh>
          {i > 11 && i < 17 && <mesh position-z={-0.062}><circleGeometry args={[0.035, 20]} /><meshStandardMaterial color="#0e0708" side={THREE.DoubleSide} /></mesh>}
        </group>
      ))}
      <mesh geometry={geo.body}><meshStandardMaterial color="#b4bac0" metalness={1} roughness={0.34} /></mesh>
      <mesh geometry={geo.glass} position-z={0.17}><meshPhysicalMaterial color="#050506" roughness={0.03} clearcoat={1} envMapIntensity={1.4} /></mesh>
      <mesh position-z={0.222}><planeGeometry args={[0.94, 1.12]} /><meshBasicMaterial map={screen.tex} transparent toneMapped={false} /></mesh>
      <mesh position={[0.66, 0.24, 0]} rotation-z={Math.PI / 2}><cylinderGeometry args={[0.14, 0.14, 0.13, 48]} /><meshStandardMaterial {...silver} flatShading /></mesh>
      <mesh position={[0.62, -0.24, 0]}><capsuleGeometry args={[0.055, 0.28, 8, 16]} /><meshStandardMaterial {...silver} /></mesh>
    </group>
  );
}

const METALS = { gold: '#d4a94e', silver: '#c3c8cd', bronze: '#a96b42' };
const Metal = ({ m }: { m: keyof typeof METALS }) => <meshPhysicalMaterial color={METALS[m]} metalness={0.9} roughness={0.26} envMapIntensity={3} clearcoat={0.4} side={THREE.DoubleSide} />;

export function AchievementsModel() {
  const cup = useRef<THREE.Group>(null), medals = useRef<THREE.Group>(null), shine = useRef<THREE.PointLight>(null);
  const g = useMemo(() => {
    const star = new THREE.Shape();
    for (let i = 0; i < 10; i++) { const r = i % 2 ? 0.065 : 0.15, a = Math.PI / 2 + (i * Math.PI) / 5; if (i) star.lineTo(Math.cos(a) * r, Math.sin(a) * r); else star.moveTo(Math.cos(a) * r, Math.sin(a) * r); }
    return {
      cup: new THREE.LatheGeometry([[0, -0.55], [0.3, -0.54], [0.28, -0.46], [0.09, -0.36], [0.08, -0.08], [0.15, 0], [0.08, 0.08], [0.26, 0.18], [0.46, 0.42], [0.56, 0.74], [0.59, 1.1], [0.63, 1.14], [0.56, 1.15], [0.52, 0.76], [0.4, 0.46], [0, 0.28]].map(([x, y]) => new THREE.Vector2(x, y)), 96),
      star: new THREE.ExtrudeGeometry(star, { depth: 0.02, bevelThickness: 0.012, bevelSize: 0.008, bevelSegments: 3 }),
    };
  }, []);
  useTick(t => {
    if (cup.current) { cup.current.rotation.y = Math.sin(t * 0.5) * 0.35; cup.current.scale.setScalar(1 + Math.max(0, Math.sin(t * 1.05)) ** 12 * 0.06); }
    medals.current?.children.forEach((m, i) => { m.rotation.z = Math.sin(t * 1.3 + i * 2) * 0.09; });
    shine.current?.position.set(Math.sin(t) * 2, 0.6, 1.4);
  });
  return (
    <group>
      <Studio />
      <pointLight ref={shine} color="#fff0d0" intensity={2.4} />
      <group ref={cup} position={[0, 0.02, -0.15]}>
        <mesh geometry={g.cup}><Metal m="gold" /></mesh>
        {[-1, 1].map(s => <mesh key={s} position={[s * 0.54, 0.74, 0]} rotation-z={s > 0 ? -1.85 : 1.45}><torusGeometry args={[0.26, 0.04, 16, 64, Math.PI * 1.15]} /><Metal m="gold" /></mesh>)}
        <mesh geometry={g.star} position={[0, 0.72, 0.565]}><Metal m="silver" /></mesh>
      </group>
      <mesh position={[0, -0.72, -0.15]}><cylinderGeometry args={[0.52, 0.6, 0.36, 72]} /><meshPhysicalMaterial color="#24141a" roughness={0.2} clearcoat={1} /></mesh>
      <group ref={medals}>
        {([['silver', -0.92], ['bronze', 0.92]] as const).map(([m, x]) => (
          <group key={m} position={[x, 0.3, 0.25]}>
            {[-1, 1].map(s => <mesh key={s} position={[s * 0.09, -0.24, -0.02]} rotation-z={s * 0.34}><boxGeometry args={[0.15, 0.56, 0.02]} /><meshStandardMaterial color={wine} roughness={0.7} /></mesh>)}
            <group position-y={-0.72}>
              <mesh rotation-x={Math.PI / 2}><cylinderGeometry args={[0.29, 0.29, 0.08, 72]} /><Metal m={m} /></mesh>
              {[0.28, 0.2].map(r => <mesh key={r} position-z={0.045}><torusGeometry args={[r, 0.016, 12, 72]} /><Metal m={m} /></mesh>)}
              <mesh geometry={g.star} position-z={0.04}><Metal m={m} /></mesh>
            </group>
          </group>
        ))}
      </group>
    </group>
  );
}

function crest(k: number) {
  const s = new THREE.Shape();
  s.moveTo(0, 1.25 * k);
  s.bezierCurveTo(0.4 * k, 1.02 * k, 0.75 * k, 0.95 * k, 1.05 * k, 0.92 * k);
  s.bezierCurveTo(1.05 * k, -0.1 * k, 0.75 * k, -0.85 * k, 0, -1.3 * k);
  s.bezierCurveTo(-0.75 * k, -0.85 * k, -1.05 * k, -0.1 * k, -1.05 * k, 0.92 * k);
  s.bezierCurveTo(-0.75 * k, 0.95 * k, -0.4 * k, 1.02 * k, 0, 1.25 * k);
  return s;
}

export function PrivacyShieldModel() {
  const root = useRef<THREE.Group>(null), inner = useRef<THREE.Group>(null), front = useRef<THREE.Group>(null), shackle = useRef<THREE.Group>(null), light = useRef<THREE.Mesh>(null);
  const g = useMemo(() => {
    const plate = (k: number) => new THREE.ExtrudeGeometry(crest(k), { depth: 0.1, bevelThickness: 0.06, bevelSize: 0.05, bevelSegments: 6, curveSegments: 48 });
    const edge = new THREE.CatmullRomCurve3(crest(0.93).getSpacedPoints(120).map(p => new THREE.Vector3(p.x, p.y, 0.18)), true);
    return { outer: plate(1), mid: plate(0.82), glass: plate(0.66), edge, rim: new THREE.TubeGeometry(edge, 240, 0.014, 8, true) };
  }, []);
  useTick(t => {
    const apart = (1 + Math.sin(t * 1.1)) / 2;
    if (root.current) root.current.rotation.y = Math.sin(t * 0.45) * 0.45;
    if (inner.current) inner.current.position.z = 0.12 + apart * 0.1;
    if (front.current) front.current.position.z = 0.28 + apart * 0.2;
    // The shackle lifts and drops shut every six seconds.
    const c = t % 6;
    if (shackle.current) shackle.current.position.y = 0.14 * (THREE.MathUtils.smoothstep(c, 1, 1.5) - THREE.MathUtils.smoothstep(c, 3.5, 3.9));
    light.current?.position.copy(g.edge.getPointAt((t * 0.18) % 1));
  });
  return (
    <group ref={root}>
      <Studio />
      <mesh geometry={g.outer}><meshPhysicalMaterial color="#2b2a2e" metalness={0.9} roughness={0.3} clearcoat={1} /></mesh>
      <mesh geometry={g.rim}><meshStandardMaterial {...silver} /></mesh>
      <mesh ref={light}><sphereGeometry args={[0.035, 16, 16]} /><meshBasicMaterial color="#ffd5cc" /></mesh>
      <group ref={inner}><mesh geometry={g.mid}><meshPhysicalMaterial color={wine} metalness={0.65} roughness={0.28} clearcoat={1} /></mesh></group>
      <group ref={front}>
        <mesh geometry={g.glass}><meshPhysicalMaterial color="#f1e4e4" transparent opacity={0.16} roughness={0.03} clearcoat={1} envMapIntensity={2.5} depthWrite={false} /></mesh>
        <group position={[0, -0.16, 0.25]}>
          <mesh geometry={useMemo(() => slab(0.62, 0.52, 0.08, 0.12, 0.035), [])}><meshStandardMaterial {...silver} roughness={0.34} /></mesh>
          <mesh position={[0, 0.03, 0.1]}><circleGeometry args={[0.065, 32]} /><meshStandardMaterial color="#1a0c10" /></mesh>
          <mesh position={[0, -0.07, 0.1]}><planeGeometry args={[0.05, 0.13]} /><meshStandardMaterial color="#1a0c10" /></mesh>
          <group ref={shackle}>
            <mesh position-y={0.4}><torusGeometry args={[0.18, 0.045, 20, 48, Math.PI]} /><meshStandardMaterial {...silver} /></mesh>
            {[-0.18, 0.18].map(x => <mesh key={x} position={[x, 0.31, 0]}><cylinderGeometry args={[0.045, 0.045, 0.19, 20]} /><meshStandardMaterial {...silver} /></mesh>)}
          </group>
        </group>
      </group>
    </group>
  );
}
