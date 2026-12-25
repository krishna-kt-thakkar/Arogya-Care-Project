// Consent is stored at users/{uid}/consents/current. Without it, firestore.rules rejects wearable data.
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { deleteDoc, doc, onSnapshot, serverTimestamp, setDoc } from 'firebase/firestore';
import { db } from '../backend/firebase';
import { useAuth } from '../contexts/AuthContext';
import { Button, Card, Page } from '../ui';

export const CONSENT_VERSION = 1; // raise this when the text below changes in substance
export interface Consent { version: number; healthData: boolean; aiSharing: boolean; adult: boolean }

export function useConsent() {
  const { user } = useAuth();
  const uid = user?.id;
  const [state, setState] = useState<{ uid?: string; consent: Consent | null; error: boolean }>({ consent: null, error: false });
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    if (!uid) return;
    return onSnapshot(doc(db, 'users', uid, 'consents', 'current'),
      s => setState({ uid, consent: s.exists() ? s.data() as Consent : null, error: false }),
      () => setState({ uid, consent: null, error: true }));
  }, [uid, attempt]);
  const ref = () => { if (!uid) throw new Error('Not signed in'); return doc(db, 'users', uid, 'consents', 'current'); };
  const loading = !!uid && state.uid !== uid;
  const consent = !loading && state.consent?.version === CONSENT_VERSION && state.consent.healthData ? state.consent : null;
  return {
    consent, loading, error: !loading && state.error,
    retry: () => { setState({ consent: null, error: false }); setAttempt(a => a + 1); },
    give: (aiSharing: boolean) => setDoc(ref(), { version: CONSENT_VERSION, healthData: true, aiSharing, adult: true, acceptedAt: serverTimestamp(), createdAt: serverTimestamp() }),
    withdraw: () => deleteDoc(ref()),
  };
}

export const EmergencyLine = () => (
  <p className="text-sm my-3">Emergency: <a className="underline font-semibold" href="tel:112">112</a> or <a className="underline font-semibold" href="tel:108">108</a>. Thoughts of harming yourself: <a className="underline font-semibold" href="tel:14416">14416</a> (Tele-MANAS).</p>
);

export function ConsentGate({ children }: { children: React.ReactNode }) {
  const { logout } = useAuth();
  const { consent, loading, error, give, retry } = useConsent();
  const [agree, setAgree] = useState(false);
  const [adult, setAdult] = useState(false);
  const [ai, setAi] = useState(false);
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState('');

  if (loading) return <Page title="One moment"><p role="status">Checking your privacy choices…</p></Page>;
  if (consent) return <>{children}</>;
  if (error) return <Page title="Could not check your privacy choices"><Card><p className="mb-3">Check your connection and try again.</p><Button onClick={retry}>Try again</Button><EmergencyLine /></Card></Page>;

  const accept = async () => {
    setBusy(true); setNote('');
    try { await give(ai); } catch { setNote('Your choice was not saved. Check your connection and try again.'); }
    setBusy(false);
  };
  const box = (checked: boolean, set: (v: boolean) => void, text: string) => (
    <label className="flex gap-3 items-start mb-3 text-sm"><input type="checkbox" className="mt-1 h-5 w-5 shrink-0" checked={checked} onChange={e => set(e.target.checked)} /><span>{text}</span></label>
  );
  return (
    <Page title="Your health data, your choice">
      <Card>
        <p className="mb-3">AarogyaCare saves what you enter, and readings from devices you connect, to your account in Google Firebase. It uses them only to show them back to you and run the features you use.</p>
        <p className="mb-4 text-sm">You can download or delete everything, or take back this permission, on the Privacy page at any time. This app does not diagnose and does not replace a doctor.</p>
        {box(agree, setAgree, 'I agree to AarogyaCare storing and processing my health data.')}
        {box(adult, setAdult, 'I am 18 or older.')}
        {box(ai, setAi, 'Optional: when I ask the AI coach, send my question and recent records to OpenAI. This AI service may process them outside India.')}
        <div className="flex flex-wrap gap-3 mt-4">
          <Button disabled={!agree || !adult || busy} onClick={accept}>{busy ? 'Saving…' : 'Agree and continue'}</Button>
          <Button variant="quiet" onClick={() => logout()}>Not now, sign out</Button>
        </div>
        <p role="status" className="text-sm mt-3">{note}</p>
        <p className="text-sm"><Link className="underline" to="/privacy">Privacy, download and delete</Link></p>
        <EmergencyLine />
      </Card>
    </Page>
  );
}
