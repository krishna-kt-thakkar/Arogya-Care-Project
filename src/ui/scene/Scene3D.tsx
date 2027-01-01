// Procedural 3D models with studio lighting, clearcoat physical materials, orbital depth, and pointer parallax.
import { Canvas, useFrame } from '@react-three/fiber';
import { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import type { SceneKind } from '..';
import { AnatomicalHeart, AnatomicalLungs } from './Anatomy';

const TEAL = '#7D1F2D';
const TEAL_BRIGHT = '#E8858F';
const TEAL_DARK = '#5C1420';
const PALE = '#EEE6E7';
const RED = '#C93B2B';
const RED_SOFT = '#FF6B5C';
const INK = '#1E0E11';

const Mat = ({
  color = TEAL,
  flat = false,
  metal = 0.08,
  rough = 0.22,
  clearcoat = 0.85,
  emissive = '#000000',
  emissiveIntensity = 0,
}: {
  color?: string;
  flat?: boolean;
  metal?: number;
  rough?: number;
  clearcoat?: number;
  emissive?: string;
  emissiveIntensity?: number;
}) => (
  <meshPhysicalMaterial
    color={color}
    roughness={rough}
    metalness={metal}
    clearcoat={clearcoat}
    clearcoatRoughness={0.14}
    sheen={0.35}
    sheenColor="#ffffff"
    flatShading={flat}
    emissive={emissive}
    emissiveIntensity={emissiveIntensity}
  />
);

/** Runs `fn` every frame with the group and elapsed seconds. */
function useMotion(fn: (g: THREE.Group, t: number) => void) {
  const ref = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    if (ref.current) fn(ref.current, clock.elapsedTime);
  });
  return ref;
}

const extrude = (shape: THREE.Shape, depth: number) => {
  const g = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness: 0.16,
    bevelSize: 0.12,
    bevelSegments: 8,
    curveSegments: 40,
  });
  g.center();
  return g;
};

function useGeometry<T extends THREE.BufferGeometry>(make: () => T) {
  const g = useMemo(make, []); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => () => g.dispose(), [g]);
  return g;
}

const dropGeometry = () => {
  const p: THREE.Vector2[] = [];
  for (let i = 0; i <= 48; i++) {
    const a = (i / 48) * Math.PI;
    p.push(new THREE.Vector2(Math.sin(a) * Math.sin(a / 2) * 1.05, Math.cos(a) * 1.25));
  }
  return new THREE.LatheGeometry(p, 48);
};

function OrbitNodes({ radius = 1.85, color = TEAL_BRIGHT, count = 4 }: { radius?: number; color?: string; count?: number }) {
  const ring = useMotion((g, t) => {
    g.rotation.z = t * 0.28;
    g.rotation.x = 1.15 + Math.sin(t * 0.4) * 0.12;
  });
  return (
    <group ref={ring}>
      <mesh>
        <torusGeometry args={[radius, 0.024, 16, 80]} />
        <Mat color={TEAL_DARK} rough={0.35} clearcoat={0.4} />
      </mesh>
      {Array.from({ length: count }, (_, i) => {
        const a = (i / count) * Math.PI * 2;
        return (
          <mesh key={i} position={[Math.cos(a) * radius, Math.sin(a) * radius, 0]}>
            <sphereGeometry args={[0.085, 20, 20]} />
            <Mat color={color} emissive={color} emissiveIntensity={0.22} />
          </mesh>
        );
      })}
    </group>
  );
}

function ShadowDisc({ y = -1.55, scale = 1.3 }: { y?: number; scale?: number }) {
  return (
    <mesh position={[0, y, 0]} rotation={[-Math.PI / 2, 0, 0]} scale={[scale, scale * 0.55, 1]}>
      <circleGeometry args={[1, 32]} />
      <meshBasicMaterial color="#200F12" transparent opacity={0.14} />
    </mesh>
  );
}

function Heart() {
  const geo = useGeometry(() => {
    const s = new THREE.Shape();
    s.moveTo(0, -1.16);
    s.bezierCurveTo(-1.76, -0.05, -1.42, 1.24, -0.56, 1.12);
    s.bezierCurveTo(-0.18, 1.06, -0.02, 0.72, 0, 0.52);
    s.bezierCurveTo(0.02, 0.72, 0.18, 1.06, 0.56, 1.12);
    s.bezierCurveTo(1.42, 1.24, 1.76, -0.05, 0, -1.16);
    return extrude(s, 0.62);
  });
  const pulseRing = useRef<THREE.Mesh>(null);
  const heartMat = useRef<THREE.MeshPhysicalMaterial>(null);
  const coreMat = useRef<THREE.MeshPhysicalMaterial>(null);
  const ref = useMotion((g, t) => {
    // Realistic ~72 BPM human cardiac lub-dub cycle (0.84s)
    const p = (t % 0.84) / 0.84;
    const lub = Math.exp(-((p - 0.14) ** 2) * 280);
    const dub = 0.72 * Math.exp(-((p - 0.34) ** 2) * 300);
    const beat = lub + dub;
    g.scale.set(1 + beat * 0.2, 1 + beat * 0.22, 1 + beat * 0.16);
    g.rotation.y = Math.sin(t * 0.55) * 0.42;
    g.position.y = Math.sin(t * 0.9) * 0.05;
    if (heartMat.current) {
      heartMat.current.emissiveIntensity = 0.18 + beat * 0.45;
    }
    if (coreMat.current) {
      coreMat.current.emissiveIntensity = 0.35 + beat * 1.35;
    }
    if (pulseRing.current) {
      const wave = (p - 0.1 + 1) % 1;
      pulseRing.current.scale.setScalar(0.9 + wave * 1.05);
      (pulseRing.current.material as THREE.MeshBasicMaterial).opacity = Math.max(0, (1 - wave) * 0.48);
    }
  });
  return (
    <group>
      <group ref={ref}>
        {/* Main sculpted crimson heart */}
        <mesh geometry={geo} rotation={[0, 0, -0.06]}>
          <meshPhysicalMaterial
            ref={heartMat}
            color="#C92A2A"
            emissive="#7F1D1D"
            emissiveIntensity={0.2}
            roughness={0.2}
            metalness={0.06}
            clearcoat={0.92}
            clearcoatRoughness={0.12}
            sheen={0.4}
            sheenColor="#FCA5A5"
          />
        </mesh>
        {/* Aortic arch & superior vessel */}
        <mesh position={[0.16, 0.98, 0.02]} rotation={[0, 0, -0.35]}>
          <torusGeometry args={[0.26, 0.11, 16, 32, Math.PI]} />
          <Mat color="#991B1B" rough={0.25} clearcoat={0.85} />
        </mesh>
        <mesh position={[-0.22, 0.96, 0.06]} rotation={[0, 0, 0.25]}>
          <cylinderGeometry args={[0.1, 0.12, 0.48, 20]} />
          <Mat color="#B91C1C" rough={0.25} clearcoat={0.85} />
        </mesh>
        {/* Blinking systolic core highlight */}
        <mesh position={[-0.14, 0.12, 0.45]} scale={[0.42, 0.42, 0.22]}>
          <sphereGeometry args={[0.36, 24, 24]} />
          <meshPhysicalMaterial ref={coreMat} color="#FF6B5C" emissive="#EF4444" emissiveIntensity={0.45} roughness={0.16} clearcoat={0.95} />
        </mesh>
      </group>
      <mesh ref={pulseRing}>
        <ringGeometry args={[1.18, 1.25, 48]} />
        <meshBasicMaterial color="#FF6B5C" transparent opacity={0.35} side={THREE.DoubleSide} />
      </mesh>
      <OrbitNodes radius={1.9} color="#FF6B5C" count={3} />
      <ShadowDisc y={-1.65} scale={1.35} />
    </group>
  );
}

function Drop() {
  const geo = useGeometry(dropGeometry);
  const ring = useRef<THREE.Mesh>(null);
  const ref = useMotion((g, t) => {
    const p = (t % 2.6) / 2.6;
    g.position.y = p < 0.55 ? 1 - (p / 0.55) ** 2 * 1.2 : -0.2 + Math.sin(((p - 0.55) / 0.45) * Math.PI) * 0.35;
    g.scale.y = p > 0.52 && p < 0.62 ? 0.82 : 1;
    g.rotation.y = t * 0.45;
    if (ring.current) {
      const q = Math.max(0, (p - 0.55) / 0.45);
      ring.current.scale.setScalar(0.4 + q * 1.8);
      (ring.current.material as THREE.MeshStandardMaterial).opacity = q ? 1 - q : 0;
    }
  });
  return (
    <group>
      <group ref={ref}>
        <mesh geometry={geo} scale={0.85}>
          <Mat color={TEAL_BRIGHT} rough={0.12} clearcoat={1} />
        </mesh>
      </group>
      <mesh ref={ring} position-y={-1.35} rotation-x={Math.PI / 2}>
        <torusGeometry args={[0.75, 0.05, 12, 48]} />
        <meshStandardMaterial color={TEAL} transparent />
      </mesh>
      <ShadowDisc y={-1.5} scale={1.1} />
    </group>
  );
}

function Capsule() {
  const a = useRef<THREE.Group>(null);
  const b = useRef<THREE.Group>(null);
  const ref = useMotion((g, t) => {
    g.rotation.x = t * 0.65;
    g.rotation.z = -0.68;
    g.rotation.y = Math.sin(t * 0.5) * 0.35;
    const gap = Math.max(0, Math.sin(t * 1.1)) * 0.32;
    if (a.current) a.current.position.y = gap;
    if (b.current) b.current.position.y = -gap;
  });
  const half = (top: boolean, color: string) => (
    <>
      <mesh position-y={top ? 0.45 : -0.45}>
        <cylinderGeometry args={[0.64, 0.64, 0.9, 48]} />
        <Mat color={color} rough={0.16} clearcoat={0.95} />
      </mesh>
      <mesh position-y={top ? 0.9 : -0.9} rotation-x={top ? 0 : Math.PI}>
        <sphereGeometry args={[0.64, 48, 24, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <Mat color={color} rough={0.16} clearcoat={0.95} />
      </mesh>
    </>
  );
  return (
    <group>
      <group ref={ref}>
        <group ref={a}>{half(true, TEAL)}</group>
        <group ref={b}>{half(false, PALE)}</group>
      </group>
      <OrbitNodes radius={1.9} color={TEAL_BRIGHT} count={2} />
      <ShadowDisc y={-1.65} />
    </group>
  );
}

function Moon() {
  const geo = useGeometry(() => {
    const s = new THREE.Shape();
    s.absarc(0, 0, 1.25, Math.PI * 0.34, Math.PI * 1.66, false);
    s.quadraticCurveTo(-0.55, 0, 1.25 * Math.cos(Math.PI * 0.34), 1.25 * Math.sin(Math.PI * 0.34));
    return extrude(s, 0.42);
  });
  const ref = useMotion((g, t) => {
    g.rotation.z = -0.25 + Math.sin(t * 0.55) * 0.22;
    g.position.y = Math.sin(t * 0.4) * 0.15;
    g.rotation.y = Math.sin(t * 0.3) * 0.45;
  });
  const stars = useMotion((g, t) =>
    g.children.forEach((c, i) => {
      c.scale.setScalar(0.75 + 0.45 * Math.abs(Math.sin(t * 0.8 + i * 2)));
      c.rotation.y = t + i;
    })
  );
  return (
    <group>
      <group ref={ref}>
        <mesh geometry={geo}>
          <Mat color={TEAL} />
        </mesh>
      </group>
      <group ref={stars}>
        {[
          [1.5, 0.9],
          [1.2, -0.8],
          [1.9, 0.1],
        ].map(([x, y], i) => (
          <mesh key={i} position={[x, y, -0.35]}>
            <octahedronGeometry args={[0.15]} />
            <Mat color={PALE} emissive={TEAL_BRIGHT} emissiveIntensity={0.25} />
          </mesh>
        ))}
      </group>
      <ShadowDisc y={-1.6} />
    </group>
  );
}

function Lungs() {
  const left = useRef<THREE.Mesh>(null);
  const right = useRef<THREE.Mesh>(null);
  const ref = useMotion((g, t) => {
    const air = (1 - Math.cos((t * Math.PI * 2) / 8)) / 2;
    for (const m of [left.current, right.current]) m?.scale.set(0.62 + air * 0.16, 1.05 + air * 0.14, 0.52 + air * 0.16);
    g.rotation.y = Math.sin(t * 0.35) * 0.45;
  });
  return (
    <group>
      <group ref={ref}>
        <mesh ref={left} position={[-0.72, -0.15, 0]} rotation-z={-0.18}>
          <sphereGeometry args={[1, 36, 36]} />
          <Mat color={TEAL} />
        </mesh>
        <mesh ref={right} position={[0.72, -0.15, 0]} rotation-z={0.18}>
          <sphereGeometry args={[1, 36, 36]} />
          <Mat color={TEAL} />
        </mesh>
        <mesh position-y={0.95}>
          <cylinderGeometry args={[0.13, 0.13, 1.1, 20]} />
          <Mat color={PALE} />
        </mesh>
        {[-1, 1].map(s => (
          <mesh key={s} position={[s * 0.24, 0.3, 0]} rotation-z={s * 0.9}>
            <cylinderGeometry args={[0.09, 0.09, 0.6, 16]} />
            <Mat color={PALE} />
          </mesh>
        ))}
      </group>
      <ShadowDisc y={-1.55} />
    </group>
  );
}

function Brain() {
  const geo = useGeometry(() => {
    const g = new THREE.SphereGeometry(1, 64, 48);
    const p = g.attributes.position;
    const v = new THREE.Vector3();
    for (let i = 0; i < p.count; i++) {
      v.fromBufferAttribute(p, i);
      v.multiplyScalar(1 + 0.075 * Math.sin(v.x * 11 + Math.sin(v.y * 7)) * Math.sin(v.y * 9 + Math.sin(v.z * 8)) + 0.05 * Math.sin(v.z * 13));
      p.setXYZ(i, v.x, v.y, v.z);
    }
    g.computeVertexNormals();
    return g;
  });
  const ref = useMotion((g, t) => {
    g.rotation.y = t * 0.38;
    g.rotation.x = 0.22 + Math.sin(t * 0.6) * 0.14;
  });
  return (
    <group>
      <group ref={ref}>
        {[-1, 1].map(s => (
          <mesh key={s} geometry={geo} position-x={s * 0.55} scale={[0.6, 1.02, 1.28]}>
            <Mat color={TEAL} />
          </mesh>
        ))}
      </group>
      <OrbitNodes radius={1.9} color={TEAL_BRIGHT} count={4} />
      <ShadowDisc y={-1.6} />
    </group>
  );
}

function Hospital() {
  const floors = useRef<THREE.Group>(null);
  const ref = useMotion((g, t) => {
    g.rotation.y = -0.5 + Math.sin(t * 0.4) * 0.5;
    g.rotation.x = 0.14;
    const p = t % 7;
    floors.current?.children.forEach((c, i) => {
      const k = Math.min(1, Math.max(0, p * 1.8 - i));
      c.position.y = -0.85 + i * 0.62 + (1 - k) ** 3 * 1.6;
      c.visible = k > 0;
    });
  });
  return (
    <group>
      <group ref={ref}>
        <group ref={floors}>
          {[0, 1, 2].map(i => (
            <group key={i}>
              <mesh>
                <boxGeometry args={[2.05, 0.56, 1.15]} />
                <Mat color={PALE} rough={0.3} />
              </mesh>
              {[-0.65, 0, 0.65].map(x => (
                <mesh key={x} position={[x, 0, 0.58]}>
                  <boxGeometry args={[0.32, 0.3, 0.05]} />
                  <Mat color={TEAL_DARK} />
                </mesh>
              ))}
            </group>
          ))}
        </group>
        <group position={[0, 1.18, 0]}>
          <mesh>
            <boxGeometry args={[0.66, 0.22, 0.24]} />
            <Mat color={RED} emissive={RED} emissiveIntensity={0.2} />
          </mesh>
          <mesh>
            <boxGeometry args={[0.22, 0.66, 0.24]} />
            <Mat color={RED} emissive={RED} emissiveIntensity={0.2} />
          </mesh>
        </group>
      </group>
      <ShadowDisc y={-1.55} scale={1.45} />
    </group>
  );
}

function Blood() {
  const geo = useGeometry(dropGeometry);
  const cells = useMotion((g, t) => {
    g.rotation.y = t * 0.9;
    g.children.forEach((c, i) => {
      c.rotation.x = t * 1.4 + i;
      c.position.y = Math.sin(t * 1.5 + i * 1.3) * 0.35;
    });
  });
  const ref = useMotion((g, t) => {
    g.rotation.y = Math.sin(t * 0.7) * 0.55;
    g.scale.setScalar(1 + Math.sin(t * 2.2) * 0.035);
  });
  return (
    <group>
      <group ref={ref}>
        <mesh geometry={geo}>
          <Mat color={RED} clearcoat={1} rough={0.14} />
        </mesh>
      </group>
      <group ref={cells}>
        {Array.from({ length: 5 }, (_, i) => {
          const a = (i / 5) * Math.PI * 2;
          return (
            <mesh key={i} position={[Math.cos(a) * 1.65, 0, Math.sin(a) * 1.65]} scale={[1, 0.45, 1]}>
              <torusGeometry args={[0.17, 0.1, 14, 28]} />
              <Mat color={RED_SOFT} />
            </mesh>
          );
        })}
      </group>
      <ShadowDisc y={-1.55} />
    </group>
  );
}

function Watch() {
  const hand = useRef<THREE.Group>(null);
  const ref = useMotion((g, t) => {
    g.rotation.y = Math.sin(t * 0.6) * 0.75;
    g.rotation.x = -0.18;
    if (hand.current) hand.current.rotation.z = -Math.floor(t * 4) * (Math.PI / 120);
  });
  return (
    <group>
      <group ref={ref}>
        <mesh position-z={-0.8} rotation-y={Math.PI / 2} scale={[0.55, 1.05, 1]}>
          <torusGeometry args={[1.35, 0.2, 16, 64]} />
          <Mat color={INK} rough={0.35} />
        </mesh>
        <mesh rotation-x={Math.PI / 2}>
          <cylinderGeometry args={[0.92, 0.92, 0.38, 48]} />
          <Mat color={TEAL} metal={0.2} />
        </mesh>
        <mesh position-z={0.21}>
          <circleGeometry args={[0.74, 48]} />
          <Mat color={PALE} />
        </mesh>
        <group ref={hand} position-z={0.25}>
          <mesh position-y={0.28}>
            <boxGeometry args={[0.07, 0.56, 0.03]} />
            <Mat color={RED} />
          </mesh>
        </group>
        <mesh position={[0.17, 0, 0.24]}>
          <boxGeometry args={[0.34, 0.09, 0.03]} />
          <Mat color={INK} />
        </mesh>
        <mesh position={[1, 0.15, 0]}>
          <boxGeometry args={[0.2, 0.32, 0.2]} />
          <Mat color={PALE} metal={0.3} />
        </mesh>
      </group>
      <ShadowDisc y={-1.65} />
    </group>
  );
}

function Cycle() {
  const marker = useRef<THREE.Mesh>(null);
  const ref = useMotion((g, t) => {
    g.rotation.x = -0.58 + Math.sin(t * 0.4) * 0.14;
    g.rotation.z = t * 0.08;
    const a = ((Math.floor(t * 2.5) % 28) / 28) * Math.PI * 2;
    marker.current?.position.set(Math.sin(a) * 1.35, Math.cos(a) * 1.35, 0.12);
  });
  return (
    <group>
      <group ref={ref}>
        {Array.from({ length: 28 }, (_, i) => {
          const a = (i / 28) * Math.PI * 2;
          return (
            <mesh key={i} position={[Math.sin(a) * 1.35, Math.cos(a) * 1.35, 0]}>
              <sphereGeometry args={[0.11, 18, 18]} />
              <Mat color={PALE} />
            </mesh>
          );
        })}
        <mesh ref={marker}>
          <sphereGeometry args={[0.25, 28, 28]} />
          <Mat color={TEAL} emissive={TEAL_DARK} emissiveIntensity={0.2} />
        </mesh>
      </group>
      <ShadowDisc y={-1.6} />
    </group>
  );
}

const models: Record<SceneKind, () => JSX.Element> = {
  heart: AnatomicalHeart,
  drop: Drop,
  capsule: Capsule,
  moon: Moon,
  lungs: AnatomicalLungs,
  brain: Brain,
  hospital: Hospital,
  blood: Blood,
  watch: Watch,
  cycle: Cycle,
};

/** Combines scroll rotation and pointer parallax so the 3D scene responds naturally to movement. */
function InteractiveRig({ children }: { children: React.ReactNode }) {
  const ref = useRef<THREE.Group>(null);
  useFrame(({ pointer }) => {
    if (!ref.current) return;
    const targetY = Math.sin(window.scrollY / 500) * 0.55 + pointer.x * 0.42;
    const targetX = -pointer.y * 0.28 + 0.08;
    ref.current.rotation.y = THREE.MathUtils.lerp(ref.current.rotation.y, targetY, 0.08);
    ref.current.rotation.x = THREE.MathUtils.lerp(ref.current.rotation.x, targetX, 0.08);
  });
  return <group ref={ref}>{children}</group>;
}

export default function Scene3D({ kind }: { kind: SceneKind }) {
  const Model = models[kind];
  const [hidden, setHidden] = useState(document.hidden);
  useEffect(() => {
    const f = () => setHidden(document.hidden);
    document.addEventListener('visibilitychange', f);
    return () => document.removeEventListener('visibilitychange', f);
  }, []);
  return (
    <Canvas
      dpr={[1, 2]}
      frameloop={hidden ? 'never' : 'always'}
      camera={{ position: [0, 0.15, 5.5], fov: 38 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'default' }}
    >
      <hemisphereLight args={['#ffffff', '#3E1E24', 1.4]} />
      <directionalLight position={[4, 6, 5]} intensity={2.2} color="#ffffff" />
      <pointLight position={[-4, 2.5, -3]} intensity={2.2} color="#CD5268" />
      <pointLight position={[3, -3, 3]} intensity={0.9} color="#fff2dc" />
      <InteractiveRig>
        <Model key={kind} />
      </InteractiveRig>
    </Canvas>
  );
}
