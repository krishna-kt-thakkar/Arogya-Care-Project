// Dimensional shaded SVG shown while 3D loads, with reduced motion, data saver, or without WebGL.
import type { SceneKind } from '..';

const beads = Array.from({ length: 28 }, (_, i) => {
  const a = (i / 28) * Math.PI * 2;
  return (
    <circle
      key={i}
      cx={60 + 38 * Math.sin(a)}
      cy={58 - 38 * Math.cos(a)}
      r={i === 0 ? 7.5 : 3.4}
      fill={i === 0 ? 'url(#s3-teal)' : 'url(#s3-pale)'}
    />
  );
});

const art: Record<SceneKind, JSX.Element> = {
  heart: (
    <g>
      <ellipse cx="60" cy="58" rx="46" ry="18" transform="rotate(-18 60 58)" fill="none" stroke="var(--danger)" strokeOpacity=".34" strokeWidth="2.2" />
      <path d="M60 98C22 72 18 50 24 38c8-17 29-15 36 1 7-16 28-18 36-1 6 12 2 34-36 60z" fill="url(#s3-red)" filter="url(#s3-shadow)" />
      <path d="M35 37c6-6 14-5 19 1" fill="none" stroke="#fff" strokeOpacity=".55" strokeWidth="3.2" strokeLinecap="round" />
      <circle cx="96" cy="40" r="4" fill="var(--danger)" />
      <circle cx="24" cy="74" r="3" fill="var(--danger)" opacity=".75" />
    </g>
  ),
  drop: (
    <g filter="url(#s3-shadow)">
      <ellipse cx="60" cy="100" rx="26" ry="5" fill="none" stroke="var(--brand)" strokeOpacity=".4" strokeWidth="2" />
      <path d="M60 14C45 40 32 56 32 74a28 28 0 0 0 56 0c0-18-13-34-28-60z" fill="url(#s3-teal)" />
      <path d="M46 58c-3 8-2 17 2 23" fill="none" stroke="#fff" strokeOpacity=".55" strokeWidth="3.5" strokeLinecap="round" />
    </g>
  ),
  capsule: (
    <g filter="url(#s3-shadow)" transform="rotate(-38 60 58)">
      <path d="M60 38H38a20 20 0 0 0 0 40h22z" fill="url(#s3-teal)" />
      <path d="M60 38h22a20 20 0 0 1 0 40H60z" fill="url(#s3-pale)" />
      <path d="M36 46h48" stroke="#fff" strokeOpacity=".45" strokeWidth="3.5" strokeLinecap="round" />
    </g>
  ),
  moon: (
    <g filter="url(#s3-shadow)">
      <path d="M74 16a42 42 0 1 0 24 64 34 34 0 0 1-24-64z" fill="url(#s3-teal)" />
      <circle cx="88" cy="30" r="3.5" fill="url(#s3-pale)" />
      <circle cx="96" cy="52" r="2.5" fill="url(#s3-pale)" />
    </g>
  ),
  lungs: (
    <g filter="url(#s3-shadow)">
      <rect x="56" y="16" width="8" height="38" rx="4" fill="url(#s3-pale)" />
      <path d="M52 38c-22 4-30 34-28 54 8 8 28 4 30-8V42z" fill="url(#s3-teal)" />
      <path d="M68 38c22 4 30 34 28 54-8 8-28 4-30-8V42z" fill="url(#s3-teal)" />
    </g>
  ),
  brain: (
    <g filter="url(#s3-shadow)">
      <path d="M58 22c-12-8-28 0-28 12-14 4-16 24-4 32-4 16 14 30 32 22z" fill="url(#s3-teal)" />
      <path d="M62 22c12-8 28 0 28 12 14 4 16 24 4 32 4 16-14 30-32 22z" fill="url(#s3-teal)" />
    </g>
  ),
  hospital: (
    <g filter="url(#s3-shadow)">
      <path d="M26 36l34-10 34 10v64H26z" fill="url(#s3-pale)" />
      <path d="M60 26l34 10v64H60z" fill="#000" fillOpacity=".07" />
      <path d="M54 46h12v10h10v12H66v10H54V68H44V56h10z" fill="url(#s3-red)" />
    </g>
  ),
  blood: (
    <g filter="url(#s3-shadow)">
      <path d="M60 14C45 40 32 56 32 74a28 28 0 0 0 56 0c0-18-13-34-28-60z" fill="url(#s3-red)" />
      <path d="M46 58c-3 8-2 17 2 23" fill="none" stroke="#fff" strokeOpacity=".5" strokeWidth="3.5" strokeLinecap="round" />
    </g>
  ),
  watch: (
    <g filter="url(#s3-shadow)">
      <rect x="46" y="10" width="28" height="96" rx="8" fill="#35191E" />
      <rect x="34" y="32" width="52" height="52" rx="18" fill="url(#s3-teal)" />
      <circle cx="60" cy="58" r="19" fill="url(#s3-pale)" />
      <path d="M60 46v13l9 7" fill="none" stroke="var(--danger)" strokeWidth="3.5" strokeLinecap="round" />
    </g>
  ),
  cycle: <g filter="url(#s3-shadow)">{beads}</g>,
};

export default function Still({ kind }: { kind: SceneKind }) {
  return (
    <svg viewBox="0 0 120 120" className="still-3d" focusable="false">
      <defs>
        <radialGradient id="s3-teal" cx="32%" cy="28%" r="72%">
          <stop offset="0%" stopColor="#E8858F" />
          <stop offset="45%" stopColor="#7D1F2D" />
          <stop offset="100%" stopColor="#2E161A" />
        </radialGradient>
        <radialGradient id="s3-red" cx="32%" cy="28%" r="72%">
          <stop offset="0%" stopColor="#f87171" />
          <stop offset="50%" stopColor="#c93429" />
          <stop offset="100%" stopColor="#6b140e" />
        </radialGradient>
        <linearGradient id="s3-pale" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#DDD1D3" />
        </linearGradient>
        <filter id="s3-shadow" x="-20%" y="-20%" width="140%" height="145%">
          <feDropShadow dx="0" dy="8" stdDeviation="5" floodColor="#12080A" floodOpacity="0.28" />
        </filter>
      </defs>
      <ellipse cx="60" cy="108" rx="34" ry="5" fill="#12080A" fillOpacity="0.14" />
      {art[kind]}
    </svg>
  );
}
