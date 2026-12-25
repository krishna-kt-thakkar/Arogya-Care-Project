import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { useLanguage } from '../hooks/useLanguage';
import LanguagePicker from '../components/common/LanguagePicker';
import { Scene, SceneKind } from '../ui';
import './landing.css';

const chapters: { kind: SceneKind; title: string; text: string }[] = [
  { kind: 'capsule', title: 'public.medicines', text: 'landing.medicinesText' },
  { kind: 'drop', title: 'public.log', text: 'landing.logText' },
  { kind: 'hospital', title: 'public.emergency', text: 'landing.emergencyText' },
];

function Chapter({ kind, title, text, flip }: { kind: SceneKind; title: string; text: string; flip: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'center center'] });
  const rotateX = useTransform(scrollYProgress, [0, 1], [38, 0]);
  const y = useTransform(scrollYProgress, [0, 1], [70, 0]);
  return (
    <section ref={ref} className={`chapter${flip ? ' flip' : ''}`}>
      <motion.div className="panel" style={still ? undefined : { rotateX, y }}><h2>{title}</h2><p>{text}</p></motion.div>
      <Scene kind={kind} />
    </section>
  );
}

export default function LandingPage() {
  const { t } = useLanguage();
  const { scrollYProgress } = useScroll();
  const bar = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  return (
    <div className="lp">
      <nav>
        <b className="brand"><img src="/logo.svg" alt="" className="logo3d" /><span>AarogyaCare</span></b>
        <span className="actions">
          <LanguagePicker />
          <a href="tel:112" className="sos">112</a>
          <Link to="/login" className="signin">{t('public.signin')}</Link>
        </span>
        <motion.i className="progress" style={{ scaleX: bar }} aria-hidden="true" />
      </nav>
      <main>
        <header className="hero">
          <div>
            <h1>{t('public.h1')}</h1>
            <p>{t('public.sub')}</p>
            <Link to="/login?mode=signup" className="cta">{t('public.create')}</Link>
            <Link to="/tools" className="ghost">{t('public.tools')}</Link>
          </div>
          <Scene kind="heart" />
        </header>
        {chapters.map((c, i) => <Chapter key={c.kind} kind={c.kind} title={t(c.title)} text={t(c.text)} flip={i % 2 === 0} />)}
      </main>
      <footer>
        <p>{t('public.note')}</p>
        <p><a href="tel:112">112</a> · <a href="tel:108">108</a></p>
        <p>{t('landing.crisis')} <a href="tel:14416">14416</a></p>
      </footer>
    </div>
  );
}
