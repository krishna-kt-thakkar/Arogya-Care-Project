// Shared UI kit. Names and props are a contract with the other parts: do not change them.
import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import Still from './scene/Still';
import './ui.css';

export const Page = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <main className="ui-page"><h1 className="ui-title">{title}</h1>{children}</main>
);

export const Card = ({ children, className = '' }: { children: React.ReactNode; className?: string }) => (
  <section className={`ui-card ${className}`}>{children}</section>
);

export const Button = ({ variant = 'primary', className = '', ...p }: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'danger' | 'quiet' }) => (
  <button {...p} className={`ui-btn ui-btn-${variant} ${className}`} />
);

export const Field = ({ label, className = '', ...p }: React.InputHTMLAttributes<HTMLInputElement> & { label: string }) => (
  <label className="ui-field">{label}<input {...p} className={`ui-input ${className}`} /></label>
);

export const Modal = ({ open, title, onClose, children }: { open: boolean; title: string; onClose(): void; children: React.ReactNode }) => {
  const { t } = useLanguage();
  const box = useRef<HTMLDivElement>(null);
  const close = useRef(onClose);
  close.current = onClose;
  useEffect(() => {
    if (!open) return;
    const before = document.activeElement as HTMLElement | null;
    const scroll = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    if (!box.current?.contains(document.activeElement)) box.current?.focus();
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') return close.current();
      if (e.key !== 'Tab' || !box.current) return;
      const all = box.current.querySelectorAll<HTMLElement>('a[href],button:not(:disabled),input:not(:disabled),select,textarea,[tabindex="0"]');
      const first = all[0], last = all[all.length - 1];
      if (e.shiftKey && (document.activeElement === first || document.activeElement === box.current)) { e.preventDefault(); last?.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first?.focus(); }
    };
    document.addEventListener('keydown', key);
    return () => { document.removeEventListener('keydown', key); document.body.style.overflow = scroll; before?.focus(); };
  }, [open]);
  if (!open) return null;
  return (
    <div className="ui-overlay" onClick={onClose}>
      <div ref={box} tabIndex={-1} role="dialog" aria-modal="true" aria-label={title} className="ui-dialog" onClick={e => e.stopPropagation()}>
        <div className="ui-dialog-head">
          <h2 className="font-bold text-lg">{title}</h2>
          <button type="button" className="ui-close" onClick={onClose} aria-label={t('common.close')}><X size={20} /></button>
        </div>
        {children}
      </div>
    </div>
  );
};

export type SceneKind = 'heart' | 'drop' | 'capsule' | 'moon' | 'lungs' | 'brain' | 'hospital' | 'blood' | 'watch' | 'cycle';

const Scene3D = lazy(() => import('./scene/Scene3D'));

const canUse3D = () => {
  if (typeof window === 'undefined') return false;
  if ((navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData) return false;
  try {
    const c = document.createElement('canvas');
    return !!(c.getContext('webgl2') || c.getContext('webgl') || c.getContext('experimental-webgl'));
  } catch {
    return false;
  }
};
let webgl: boolean | undefined;

class Fallback extends React.Component<{ still: React.ReactNode; children: React.ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() { return this.state.failed ? this.props.still : this.props.children; }
}

export const Scene = ({ kind }: { kind: SceneKind }) => {
  const host = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(true);
  const [reduced, setReduced] = useState(() => typeof window !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches);
  useEffect(() => {
    const m = matchMedia('(prefers-reduced-motion: reduce)');
    const change = () => setReduced(m.matches);
    m.addEventListener('change', change);
    return () => m.removeEventListener('change', change);
  }, []);
  useEffect(() => {
    if (!host.current || !('IntersectionObserver' in window)) return;
    // The canvas is removed when far off screen, which also frees its WebGL context.
    const o = new IntersectionObserver(([e]) => setNear(e.isIntersecting), { rootMargin: '200px' });
    o.observe(host.current);
    return () => o.disconnect();
  }, []);
  const still = <Still kind={kind} />;
  const live = near && !reduced && (webgl ??= canUse3D());
  return (
    <div ref={host} data-scene={kind} className="ui-scene" aria-hidden="true">
      {live ? <Fallback still={still}><Suspense fallback={still}><Scene3D kind={kind} /></Suspense></Fallback> : still}
    </div>
  );
};
