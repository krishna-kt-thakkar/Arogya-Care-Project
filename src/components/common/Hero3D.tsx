import { useLocation } from 'react-router-dom';
import { FileText, Smile, PhoneCall, Stethoscope } from 'lucide-react';
import './hero3d.css';

const map = {
  '/emergency-contacts': [PhoneCall, 'ring'], '/doctor-booking': [Stethoscope, 'swing'], '/reports': [FileText, 'page'], '/ai-mood-companion': [Smile, 'sway'],
} as const;

export default function Hero3D() {
  const item = map[useLocation().pathname as keyof typeof map];
  if (!item) return null;
  const [Icon, motion] = item;
  return (
    <div className="hero3d" aria-hidden="true"><div className={`solid ${motion}`}>
      {[0, 1, 2, 3, 4, 5].map(i => <span key={i} style={{ transform: `translateZ(${i * 3 - 9}px)`, opacity: i === 5 ? 1 : 0.35 }}><Icon size={44} strokeWidth={2.2} /></span>)}
    </div></div>
  );
}
