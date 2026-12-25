import { useState, FormEvent } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../hooks/useLanguage';
import LanguagePicker from '../components/common/LanguagePicker';
import { Field, Scene } from '../ui';
import './landing.css';

// AuthContext returns English sentences; this maps each one to a translation key.
const known: Record<string, string> = {
  'Wrong email or password.': 'auth.wrong',
  'An account with this email already exists.': 'auth.exists',
  'Choose a stronger password.': 'auth.stronger',
  'Too many attempts. Try again later.': 'auth.tooMany',
  'Wrong OTP.': 'auth.otpWrong',
  'OTP expired. Request a new one.': 'auth.otpExpired',
  'Sign-in was cancelled.': 'auth.cancelled',
  'Something went wrong. Please try again.': 'auth.generic',
  'Sign-in is not configured. Add the Firebase keys.': 'auth.notConfigured',
  'Verify your email first. Check your inbox and spam folder.': 'auth.verifyFirst',
  'Account created. Open the verification link in your email, then sign in.': 'auth.created',
  'If an account exists, a reset link has been sent.': 'auth.resetSent',
  'Use the country code, for example +919876543210.': 'auth.countryCode',
  'OTP sent.': 'auth.otpSent',
  'Request an OTP first.': 'auth.otpFirst',
};

type Mode = 'signin' | 'signup' | 'phone';

export default function LoginPage() {
  const { login, signup, google, resetPassword, sendOtp, verifyOtp } = useAuth();
  const { t } = useLanguage();
  const still = useReducedMotion();
  const [params] = useSearchParams();
  const [mode, setMode] = useState<Mode>(params.get('mode') === 'signup' ? 'signup' : 'signin');
  const [f, setF] = useState({ name: '', email: '', password: '', phone: '+91', code: '' });
  const [sent, setSent] = useState(false);
  const [note, setNote] = useState(''); // a translation key, so it follows a language change
  const [busy, setBusy] = useState(false);

  const act = async (p: Promise<{ success: boolean; error?: string; message?: string }>) => {
    setBusy(true); setNote('');
    const r = await p;
    const raw = r.error || r.message;
    setNote(raw ? known[raw] ?? 'auth.generic' : '');
    setBusy(false);
    return r.success;
  };
  const go = (m: Mode) => { setMode(m); setSent(false); setNote(''); setF(v => ({ ...v, code: '' })); };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (busy) return;
    if (mode === 'phone') {
      if (sent) await act(verifyOtp(f.code.trim()));
      else setSent(await act(sendOtp(f.phone.replace(/[\s-]/g, ''))));
      return;
    }
    if (mode === 'signup' && !/^(?=.*[A-Za-z])(?=.*\d).{8,}$/.test(f.password)) return setNote('auth.weak');
    await act(mode === 'signup' ? signup(f.name.trim(), f.email.trim(), f.password) : login(f.email.trim(), f.password));
  };

  const bind = (k: keyof typeof f) => ({ required: true, value: f[k], onChange: (e: React.ChangeEvent<HTMLInputElement>) => setF({ ...f, [k]: e.target.value }) });
  const title = t(mode === 'signup' ? 'public.create' : 'public.signin');

  return (
    <div className="lp auth">
      <aside aria-hidden="true"><Scene kind="heart" /></aside>
      <motion.main initial={still ? false : { opacity: 0, rotateY: -14, x: 24 }} animate={{ opacity: 1, rotateY: 0, x: 0 }} transition={{ duration: 0.6 }} className="w-full max-w-sm mx-auto p-5">
        <div className="flex flex-wrap justify-between items-center gap-3">
          <Link to="/" className="brand font-bold min-h-[44px]"><img src="/logo.svg" alt="" className="logo3d" />AarogyaCare</Link>
          <LanguagePicker />
        </div>
        <h1 className="my-5" style={{ fontSize: '2rem' }}>{title}</h1>
        <form onSubmit={submit}>
          {mode === 'phone' ? <>
            <Field label={t('public.phone')} type="tel" autoComplete="tel" dir="ltr" readOnly={sent} {...bind('phone')} />
            {sent && <Field label={t('public.code')} inputMode="numeric" autoComplete="one-time-code" pattern="\d{6}" maxLength={6} dir="ltr" {...bind('code')} />}
          </> : <>
            {mode === 'signup' && <Field label={t('public.name')} autoComplete="name" {...bind('name')} />}
            <Field label={t('public.email')} type="email" autoComplete="email" dir="ltr" {...bind('email')} />
            <Field label={t('public.password')} type="password" autoComplete={mode === 'signup' ? 'new-password' : 'current-password'} dir="ltr" {...bind('password')} />
          </>}
          <button disabled={busy} className="cta w-full">{busy ? t('common.loading') : mode === 'phone' ? t(sent ? 'public.verify' : 'public.send') : title}</button>
        </form>
        {mode === 'phone' && sent && <button type="button" className="ghost w-full" onClick={() => go('phone')}>{t('auth.changeNumber')}</button>}
        <button type="button" disabled={busy} className="ghost w-full" onClick={() => go(mode === 'phone' ? 'signin' : 'phone')}>{t(mode === 'phone' ? 'auth.useEmail' : 'auth.usePhone')}</button>
        <button type="button" disabled={busy} className="ghost w-full" onClick={() => act(google())}>{t('public.google')}</button>
        <p role="status" className="my-3 text-sm font-semibold">{note && t(note)}</p>
        <div className="switch">
          <button type="button" onClick={() => go(mode === 'signup' ? 'signin' : 'signup')}>{t(mode === 'signup' ? 'public.signin' : 'public.create')}</button>
          {mode === 'signin' && <button type="button" disabled={busy} onClick={() => f.email ? act(resetPassword(f.email.trim())) : setNote('auth.emailFirst')}>{t('public.forgot')}</button>}
        </div>
        <div id="recaptcha" />
      </motion.main>
    </div>
  );
}
