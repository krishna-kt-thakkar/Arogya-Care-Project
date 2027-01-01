import { useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';

const BEAT = 60 / 70; // seconds per beat at a resting 70 bpm
// A smooth 0 → 1 → 0 swell between two points of the beat.
const wave = (p: number, from: number, to: number) => (p > from && p < to ? Math.sin((Math.PI * (p - from)) / (to - from)) ** 2 : 0);

function Anatomy({ organ }: { organ: 'heart' | 'lungs' }) {
  const { scene } = useGLTF(`${import.meta.env.BASE_URL}models/anatomical-${organ}.glb`, false, false);
  const ref = useRef<THREE.Group>(null);
  const { width, height } = useThree((state) => state.viewport);
  const fit = useMemo(() => {
    const box = new THREE.Box3();
    scene.updateWorldMatrix(true, true);
    // Measure in the model's own space so that refitting does not compound the parent's scale.
    const parent = scene.parent;
    parent?.remove(scene);
    box.setFromObject(scene);
    parent?.add(scene);
    const size = box.getSize(new THREE.Vector3());
    const scale = (Math.min(width, height) * (organ === 'heart' ? 0.92 : 0.84)) / Math.max(size.x, size.y, size.z);
    return { scale, position: box.getCenter(new THREE.Vector3()).multiplyScalar(-scale) };
  }, [scene, width, height, organ]);
  // Lobes are see-through so that the bronchial tree shows (from the original lungs patch).
  useMemo(() => {
    if (organ !== 'lungs') return;
    const solid = new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.5, clearcoat: 0.2 });
    const tissue = new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.62, clearcoat: 0.12, transparent: true, opacity: 0.6, depthWrite: false });
    scene.traverse((o) => {
      let n: THREE.Object3D | null = o;
      while (n && !n.name.startsWith('lobe_')) n = n.parent;
      if (o instanceof THREE.Mesh) o.material = n ? tissue : solid;
    });
  }, [scene, organ]);
  useFrame(({ clock }) => {
    if (!ref.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = clock.elapsedTime;
    if (organ === 'lungs') {
      const air = (1 - Math.cos((t * Math.PI * 2) / 6)) / 2;
      ref.current.scale.set(1 + air * 0.035, 1 + air * 0.018, 1 + air * 0.035);
      return;
    }
    const p = (t % BEAT) / BEAT;
    const atria = wave(p, 0, 0.18);
    const systole = wave(p, 0.14, 0.52); // the ventricles squeeze inwards
    const recoil = wave(p, 0.52, 0.72); // small rebound, then rest
    const squeeze = 1 - 0.01 * atria - 0.045 * systole + 0.012 * recoil;
    ref.current.scale.set(squeeze, 1 - 0.022 * systole + 0.006 * recoil, squeeze);
    ref.current.rotation.y = 0.035 * systole;
  });
  return (
    <group ref={ref}>
      <ambientLight intensity={2.2} />
      <directionalLight position={[3, 4, 5]} intensity={3.5} />
      <group scale={fit.scale} position={fit.position}><primitive object={scene} /></group>
    </group>
  );
}
export const AnatomicalHeart = () => <Anatomy organ="heart" />;
export const AnatomicalLungs = () => <Anatomy organ="lungs" />;
