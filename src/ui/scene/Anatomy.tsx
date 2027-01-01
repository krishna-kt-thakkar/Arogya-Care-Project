import { useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';

const pulse = (t: number, at: number) => Math.exp(-(((t % 1.1) - at) ** 2) / 0.004);

function Anatomy({ organ }: { organ: 'heart' | 'lungs' }) {
  const { scene } = useGLTF(`${import.meta.env.BASE_URL}models/anatomical-${organ}.glb`, false, false);
  const ref = useRef<THREE.Group>(null);
  const width = useThree((state) => state.viewport.width);
  const fit = useMemo(() => {
    const box = new THREE.Box3();
    scene.updateWorldMatrix(true, true);
    // Measure in the model's own space so that refitting does not compound the parent's scale.
    const parent = scene.parent;
    parent?.remove(scene);
    box.setFromObject(scene);
    parent?.add(scene);
    const size = box.getSize(new THREE.Vector3());
    const scale = Math.min(3.2, width * 0.85) / Math.max(size.x, size.y, size.z);
    return { scale, position: box.getCenter(new THREE.Vector3()).multiplyScalar(-scale) };
  }, [scene, width]);
  useFrame(({ clock }) => {
    if (!ref.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = clock.elapsedTime;
    ref.current.scale.setScalar(organ === 'heart' ? 1 + 0.05 * pulse(t, 0.15) + 0.03 * pulse(t, 0.42) : 1 + 0.025 * Math.sin(t * 1.4));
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
