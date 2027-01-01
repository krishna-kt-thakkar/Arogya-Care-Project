import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, MotionConfig } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { Activity, FileText, HeartPulse, Droplet, Pill, Siren, Sparkles, Watch, ShieldCheck, Globe2, ChevronDown } from 'lucide-react';
import { Scene, type SceneKind } from '../ui';
import LanguagePicker from '../components/common/LanguagePicker';
import { useLanguage } from '../hooks/useLanguage';
import './app.i18n';
import './home.css';

gsap.registerPlugin(ScrollTrigger);

const tilt = {
  onPointerMove: (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse') return;
    const r = e.currentTarget.getBoundingClientRect();
    const rx = (0.5 - (e.clientY - r.top) / r.height) * 10;
    const ry = ((e.clientX - r.left) / r.width - 0.5) * 10;
    e.currentTarget.style.transform = `perspective(900px) rotateY(${ry}deg) rotateX(${rx}deg)`;
  },
  onPointerLeave: (e: React.PointerEvent<HTMLElement>) => {
    e.currentTarget.style.transform = '';
  },
};

const worlds: readonly { kind: SceneKind; label: string; title: string; body: string }[] = [
  { kind: 'capsule', label: 'Medicines', title: 'Medicines', body: 'Your doctor’s schedule, ticked off dose by dose.' },
  { kind: 'blood', label: 'Blood Network', title: 'Blood network', body: 'Requests are reviewed by a person before donors see them.' },
  { kind: 'watch', label: 'Devices', title: 'Devices', body: 'Heart rate over Bluetooth from supported devices.' },
  { kind: 'drop', label: 'Hydration', title: 'Daily hydration', body: 'Quick water logging with 7-day progress trends.' },
  { kind: 'lungs', label: 'Breathing', title: 'Mind & breathing', body: 'Guided breathing and yoga timers for calm daily focus.' },
  { kind: 'brain', label: 'AI Coach', title: 'Wellness assistant', body: 'Ask everyday health questions in plain language.' },
];

const features = [
  [Sparkles, 'Daily vitals & habits', 'Log water, sleep, steps, BMI, blood pressure, and 4-week habit streaks in one place.'],
  [FileText, 'Health report reader', 'Upload a PDF or photo report, confirm extracted values, and read plain-language explanations.'],
  [Siren, 'Emergency SOS & hospitals', 'One-tap 112 or 108 calling, emergency contacts, and an interactive nearby hospitals map.'],
  [Droplet, 'Blood donor network', 'Submit or respond to blood requests reviewed before donors see them.'],
  [Watch, 'Bluetooth heart rate & AI', 'Connect supported Bluetooth heart-rate devices, plus AI wellness & mood support.'],
] as const;

const steps = [
  ['Create your account', 'Sign up with email or phone and verify it.'],
  ['Add your details', 'Medicines, emergency contacts and reports.'],
  ['Follow your day', 'Log water, sleep and doses in one place.'],
];

const screens = [
  ['Today’s plan', 'Reports', 'Medicines', 'Water'],
  ['Emergency', 'Sleep', 'Coach', 'Blood'],
  ['Hospitals', 'Habits', 'Heart rate', 'BMI'],
];

const strip = ['Medicines', 'Health reports', 'Emergency help', 'Blood requests', 'Daily coach', 'Nearby hospitals'];

const phoneViews = {
  plan: {
    label: "Today's plan",
    rows: [
      ['Water', '1,500 ml'],
      ['Sleep', '7.5 h'],
      ['Steps', '6,400'],
    ],
  },
  meds: {
    label: 'Medicines',
    rows: [
      ['Morning dose', 'Taken'],
      ['Afternoon', '14:00'],
      ['Night dose', '21:00'],
    ],
  },
  vitals: {
    label: 'Vitals & SOS',
    rows: [
      ['Heart rate', '72 bpm'],
      ['BP', '118/78'],
      ['Emergency', '112 / 108'],
    ],
  },
} as const;

const faqs = [
  ['Where is my health data stored?', 'Your entries and connected device readings are saved to your private account in Google Firebase, protected by per-user Firestore security rules.'],
  ['Can I download or delete my records?', 'Yes. You can export your data or delete your records and consent anytime from the Privacy page inside the app.'],
  ['Does AarogyaCare diagnose or replace a doctor?', 'No. AarogyaCare helps you organize daily routines, read report values, and access emergency numbers (112, 108, 14416). Always consult a qualified doctor for medical advice.'],
  ['How does blood request verification work?', 'Blood requests submitted in the app are reviewed by a human reviewer before donors can view them.'],
] as const;

const pop = (i = 0) =>
  ({
    initial: { opacity: 0, y: 36 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.25 },
    transition: { duration: 0.55, delay: i * 0.06 },
  }) as const;

export default function LandingPage() {
  const { t } = useLanguage();
  const rootRef = useRef<HTMLDivElement>(null);
  const [worldGroup, setWorldGroup] = useState<'primary' | 'wellness'>('primary');
  const [phoneTab, setPhoneTab] = useState<keyof typeof phoneViews>('plan');
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const lenis = new Lenis({ lerp: 0.045, duration: 1.5, smoothWheel: true });
    lenis.on('scroll', ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const ctx = gsap.context(() => {
      // Scroll storytelling: headings rise into view and the hero copy hands off gently.
      if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        gsap.utils.toArray<HTMLElement>('.hm h2').forEach((el) => {
          gsap.from(el, { y: 36, opacity: 0, duration: 0.7, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 85%' } });
        });
        gsap.to('.hm .hero h1', { yPercent: -12, opacity: 0.35, ease: 'none', scrollTrigger: { trigger: '.hm .hero', start: 'top top', end: 'bottom top', scrub: true } });
      }
      gsap.to('.hm .orb', {
        y: -24,
        scale: 1.04,
        ease: 'none',
        scrollTrigger: { trigger: '.hm .hero', start: 'top top', end: 'bottom top', scrub: 1.2 },
      });
      gsap.from('.hm .show article', {
        y: 32,
        opacity: 0.6,
        stagger: 0.12,
        ease: 'power2.out',
        scrollTrigger: { trigger: '.hm .show', start: 'top 85%', end: 'top 40%', scrub: 1 },
      });
      gsap.to('.hm .split .phone', {
        rotateY: -10,
        y: -14,
        ease: 'none',
        scrollTrigger: { trigger: '.hm .split', start: 'top 80%', end: 'bottom 30%', scrub: 1.2 },
      });
    }, rootRef);

    return () => {
      ctx.revert();
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  const visibleWorlds = worldGroup === 'primary' ? worlds.slice(0, 3) : worlds.slice(3, 6);

  return (
    <MotionConfig reducedMotion="user">
      <div className="hm" ref={rootRef}>
        <nav aria-label={t('nav.main')}>
          <span className="brand">
            <img src="/logo.svg" alt="" width={28} height={28} />
            AarogyaCare
          </span>
          <span className="links">
            <a href="#features">{t('lp.features')}</a>
            <a href="#worlds">{t('lp.care3d')}</a>
            <a href="#how">{t('lp.how')}</a>
            <Link to="/tools">{t('public.tools')}</Link>
          </span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
            <LanguagePicker />
            <Link to="/login" className="btn">{t('public.signin')}</Link>
          </span>
        </nav>

        <header className="hero">
          <div className="wall" aria-hidden="true">
            {[0, 1, 2, 3, 4, 5].map(c => (
              <div className="col" key={c}>
                {[...screens[c % 3], ...screens[c % 3]].map((s, i) => (
                  <div key={i} className={`mini${(i + c) % 3 === 0 ? ' g' : ''}`}>
                    {s}
                    <i />
                    <i />
                    <i />
                  </div>
                ))}
              </div>
            ))}
          </div>
          <div className="shade" />
          {[
            [HeartPulse, '10%', '24%'],
            [Activity, '85%', '22%'],
            [Pill, '8%', '70%'],
            [Droplet, '88%', '66%'],
          ].map(([Icon, left, top], i) => {
            const I = Icon as typeof Pill;
            return (
              <span key={i} className="float" aria-hidden="true" style={{ left: left as string, top: top as string, animationDelay: `${-i}s` }}>
                <I size={22} />
              </span>
            );
          })}
          <motion.div className="in" initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <div>
              <span className="pill">{t('lp.heroPill')}</span>
              <h1>
                {t('lp.heroTitle1')}
                <br />
                <span>{t('lp.heroTitle2')}</span>
              </h1>
              <p>{t('public.sub')}</p>
              <div className="hero-actions">
                <Link to="/login?mode=signup" className="btn">{t('public.create')}</Link>
                <a href="tel:112" className="btn sos">{t('lp.call112')}</a>
                <Link to="/tools" className="btn line">{t('public.tools')}</Link>
              </div>
            </div>
            <div className="orb">
              <Scene kind="heart" />
            <p style={{ position: 'absolute', insetInline: 12, bottom: 4, margin: 0, color: '#F7F4F1', textAlign: 'center', fontSize: 12, opacity: 0.75 }}>Illustrative heartbeat, not a medical reading. Model: HuBMAP Human Reference Atlas, CC BY 4.0, adapted.</p>
              </div>
          </motion.div>
        </header>

        <div className="strip" aria-hidden="true">
          <div>
            {[...strip, ...strip, ...strip, ...strip].map((s, i) => (
              <span key={i}>{s}</span>
            ))}
          </div>
        </div>

        <section className="sec light center" id="features">
          <h2>{t('lp.whyTitle')}</h2>
          <p className="sub">{t('lp.whySub')}</p>
          <div className="bento">
            {features.map(([Icon, title, body], i) => (
              <motion.div key={title} className="hm-tile" {...pop(i % 3)}>
                <div {...tilt}>
                  <Icon />
                  <h3>{title}</h3>
                  <p>{body}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        <section className="sec center" id="worlds">
          <h2>{t('lp.worldsTitle')}</h2>
          <p className="sub">Explore the core parts of your daily care in real-time 3D.</p>
          <div className="show-tabs" role="tablist" aria-label="3D Care Modules">
            <button
              type="button"
              role="tab"
              aria-selected={worldGroup === 'primary'}
              className={`show-tab ${worldGroup === 'primary' ? 'active' : ''}`}
              onClick={() => setWorldGroup('primary')}
            >
              Medicines, Blood &amp; Devices
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={worldGroup === 'wellness'}
              className={`show-tab ${worldGroup === 'wellness' ? 'active' : ''}`}
              onClick={() => setWorldGroup('wellness')}
            >
              Hydration, Mind &amp; AI Coach
            </button>
          </div>
          <div className="show">
            {visibleWorlds.map((w, i) => (
              <motion.article key={w.kind} {...pop(i)}>
                <Scene kind={w.kind} />
                {w.kind !== 'heart' && <Link to={`/viewer/${w.kind}`}>Preview {w.label}</Link>}
                <h3>{w.title}</h3>
                <p>{w.body}</p>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="sec split">
          <motion.div {...pop()}>
            <h2>{t('lp.companionTitle')}</h2>
            <p>Plan your day, tick off what you did and ask questions in plain language. For anything serious, see a doctor.</p>
            <div className="phone-tabs" role="tablist" aria-label="Phone preview modes">
              {(Object.keys(phoneViews) as Array<keyof typeof phoneViews>).map(key => (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={phoneTab === key}
                  className={`phone-tab ${phoneTab === key ? 'active' : ''}`}
                  onClick={() => setPhoneTab(key)}
                >
                  {phoneViews[key].label}
                </button>
              ))}
            </div>
            <Link to="/login" className="btn">{t('lp.startJourney')}</Link>
          </motion.div>
          <motion.div className="iso" {...pop(1)} aria-hidden="true">
            <div className="plate" />
            <div className="phone">
              {phoneViews[phoneTab].label}
              <b />
              {phoneViews[phoneTab].rows.map(([k, v]) => (
                <div className="phone-row" key={k}>
                  <span>{k}</span>
                  <span>{v}</span>
                </div>
              ))}
            </div>
            <span className="float" style={{ left: '8%', top: '22%' }}><Siren size={20} /></span>
            <span className="float" style={{ right: '8%', top: '45%', animationDelay: '-2s' }}><HeartPulse size={20} /></span>
          </motion.div>
        </section>

        <section className="sec light center" id="how">
          <h2>{t('lp.how')}</h2>
          <p className="sub">Three steps to get started.</p>
          <div className="cards3">
            {steps.map(([title, body], i) => (
              <motion.article key={title} className="hm-step" {...pop(i)}>
                <big>{i + 1}</big>
                <small>Step {i + 1}</small>
                <h3>{title}</h3>
                <p>{body}</p>
              </motion.article>
            ))}
          </div>
          <div style={{ marginTop: 72 }}>
            <h2>{t('lp.faqTitle')}</h2>
            <p className="sub">Clear answers on privacy, emergency access, and how AarogyaCare works.</p>
            <div className="faq-list">
              {faqs.map(([q, a], i) => (
                <div className="faq-item" key={q}>
                  <button
                    type="button"
                    className="faq-btn"
                    aria-expanded={openFaq === i}
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  >
                    <span>{q}</span>
                    <ChevronDown size={18} style={{ transform: openFaq === i ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s ease' }} />
                  </button>
                  {openFaq === i && <p className="faq-ans">{a}</p>}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="sec center">
          <h2>Built for privacy and Indian families</h2>
          <p className="sub">Clear controls over your records and accessible language support.</p>
          <div className="trust-grid">
            <div className="trust-card">
              <ShieldCheck size={28} color="#E8858F" style={{ marginBottom: 12 }} />
              <h3>You own your records</h3>
              <p>Download or delete your health records anytime from the privacy panel.</p>
            </div>
            <div className="trust-card">
              <Globe2 size={28} color="#E8858F" style={{ marginBottom: 12 }} />
              <h3>14 languages supported</h3>
              <p>Switch languages seamlessly across login, emergency tools, and core care pages.</p>
            </div>
            <div className="trust-card">
              <Siren size={28} color="#FF6B5C" style={{ marginBottom: 12 }} />
              <h3>Direct emergency access</h3>
              <p>One-tap access to 112, 108, and Tele-MANAS 14416 when every second counts.</p>
            </div>
          </div>

          <motion.div {...pop()} style={{ marginTop: 64 }}>
            <h2>{t('lp.ctaEnd')}</h2>
            <p style={{ margin: '22px 0' }}>
              <Link to="/login?mode=signup" className="btn">{t('public.create')}</Link>
            </p>
          </motion.div>
        </section>

        <footer>
          AarogyaCare does not diagnose or replace a doctor. Emergency: <a href="tel:112">112</a> <a href="tel:108">108</a>
          <br />
          Thinking of harming yourself? Call Tele-MANAS <a href="tel:14416">14416</a>
          <br />
          <Link to="/privacy">Privacy</Link>
        </footer>
      </div>
    </MotionConfig>
  );
}
