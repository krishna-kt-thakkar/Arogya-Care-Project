import { useRef, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import type { OrbitControls as Controls } from 'three-stdlib';
import Scene3D from '../ui/scene/Scene3D';
import type { SceneKind } from '../ui';

const info: Partial<Record<SceneKind, [string, string]>> = {
  lungs: ['Lungs', 'Guided breathing and yoga timers. It does not measure your breathing.'],
  brain: ['Wellness assistant', 'Ask everyday health questions. Replies need a configured AI service.'],
  blood: ['Blood information', 'Blood requests are reviewed by a person before donors see them.'],
  drop: ['Water tracker', 'Log the water you drink each day.'],
  capsule: ['Medicines', 'Keep a list of your medicines.'],
  watch: ['Devices', 'Heart rate from compatible Bluetooth sensors only.'],
  hospital: ['Nearby hospitals', 'Needs location permission and a network connection.'],
  moon: ['Sleep', 'Record your sleep. It is not synced automatically.'],
  cycle: ['Menstrual cycle', 'Record dates and follow your cycle.'],
};

export default function ViewerPage() {
  const kind = useParams().kind as SceneKind;
  const [paused, setPaused] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [speed, setSpeed] = useState(1);
  const controls = useRef<Controls>(null);
  const item = info[kind];
  if (!item) return <Navigate to="/" replace />;
  const onKey = (e: React.KeyboardEvent) => {
    const c = controls.current;
    if (!c) return;
    const camera = c.object;
    if (e.key === 'ArrowLeft') c.setAzimuthalAngle(c.getAzimuthalAngle() - 0.2);
    else if (e.key === 'ArrowRight') c.setAzimuthalAngle(c.getAzimuthalAngle() + 0.2);
    else if (e.key === '+' || e.key === '=') camera.position.setLength(Math.max(c.minDistance, camera.position.length() - 0.5));
    else if (e.key === '-') camera.position.setLength(Math.min(c.maxDistance, camera.position.length() + 0.5));
    else return;
    e.preventDefault();
    c.update();
  };
  const button = { padding: '12px 16px', borderRadius: 8, border: '1px solid var(--line)', background: 'var(--surface)', color: 'var(--ink)' };
  return (
    <main style={{ minHeight: '100vh', padding: 24, background: 'var(--bg)', color: 'var(--ink)' }}>
      <Link to="/">Back</Link>
      <h1 style={{ fontSize: 32, margin: '16px 0 8px' }}>{item[0]}</h1>
      <p>{item[1]}</p>
      <style>{'@media (prefers-reduced-motion: no-preference) { .viewer-stage { animation: viewer-in .6s cubic-bezier(.2,.7,.2,1) both; } } @keyframes viewer-in { from { opacity: 0; transform: scale(.88); filter: blur(8px); } }'}</style>
      <div className="viewer-stage" tabIndex={0} role="group" onKeyDown={onKey} style={{ height: '60vh', touchAction: 'none' }} aria-label={`3D model: ${item[0]}. Drag to rotate, scroll or pinch to zoom. Arrow keys rotate, plus and minus zoom.`}>
        <Scene3D kind={kind} viewer={{ speed: paused ? 0 : speed, controls }} />
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, alignItems: 'center' }}>
        <button style={button} onClick={() => setPaused(!paused)}>{paused ? 'Play' : 'Pause'}</button>
        <label>Speed <input type="range" min="0.25" max="2" step="0.25" value={speed} onChange={(e) => setSpeed(Number(e.target.value))} /> {speed}×</label>
        <button style={button} onClick={() => controls.current?.reset()}>Reset camera</button>
      </div>
    </main>
  );
}
