import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Button, Card, Field, Modal, Page } from '../ui';
import { useRecords } from '../data/useRecords';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../hooks/useLanguage';
import './part3.css';

type Contact = { name: string; relation: string; phone: string; primary: boolean };
type Fix = { lat: number; lng: number; accuracy: number; at: Date };
const MAX = 5, HOLD_MS = 1500, OLD_KEY = 'emergency_contacts';
const clean = (p: string) => p.replace(/[^\d+]/g, '');
const waNumber = (p: string) => { const d = p.replace(/\D/g, '').replace(/^0/, ''); return d.length === 10 ? '91' + d : d; };

function readOld(): Contact[] {
  try {
    const list = JSON.parse(localStorage.getItem(OLD_KEY) || '[]');
    return list.map((c: any) => ({ name: String(c.name), relation: String(c.relationship || ''), phone: clean(`${c.countryCode || ''}${c.phone}`), primary: !!c.isPrimary }));
  } catch { return []; }
}

export default function EmergencyContactsPage() {
  const { user } = useAuth();
  const { t } = useLanguage();
  const { items, loading, error, add, update, remove } = useRecords<Contact>('emergencyContacts', 20);
  const [editing, setEditing] = useState<string | 'new' | null>(null);
  const [form, setForm] = useState({ name: '', relation: '', phone: '' });
  const [problem, setProblem] = useState('');
  const [doomed, setDoomed] = useState<string | null>(null);
  const [old, setOld] = useState(readOld);
  const [sos, setSos] = useState(false);
  const [fix, setFix] = useState<Fix | null>(null);
  const [locating, setLocating] = useState(false);
  const [locError, setLocError] = useState('');
  const [copied, setCopied] = useState('');
  const [fill, setFill] = useState(0);
  const frame = useRef(0);
  const primary = items.find((c) => c.primary) || items[0];

  const locate = () => {
    if (!navigator.geolocation) { setLocError('This browser cannot read your location.'); return; }
    setLocating(true); setLocError('');
    navigator.geolocation.getCurrentPosition(
      (p) => { setFix({ lat: p.coords.latitude, lng: p.coords.longitude, accuracy: Math.round(p.coords.accuracy), at: new Date() }); setLocating(false); },
      () => { setLocError('Location is not available. Allow location access, or say where you are on the call.'); setLocating(false); },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 30000 });
  };
  const openSos = () => { setSos(true); setCopied(''); setFix(null); locate(); };
  const stop = () => { cancelAnimationFrame(frame.current); frame.current = 0; setFill(0); };
  const start = () => {
    if (frame.current) return;
    const t0 = performance.now();
    const tick = (now: number) => {
      const part = (now - t0) / HOLD_MS;
      if (part >= 1) { stop(); openSos(); return; }
      setFill(part * 360); frame.current = requestAnimationFrame(tick);
    };
    frame.current = requestAnimationFrame(tick);
  };
  useEffect(() => () => cancelAnimationFrame(frame.current), []);
  useEffect(() => { localStorage.removeItem('last_emergency_action'); }, []); // old version kept a call log here

  const message = `${user?.name || 'I'} needs help. ${fix
    ? `Location at ${fix.at.toLocaleTimeString('en-IN')} (within about ${fix.accuracy} m): https://www.openstreetmap.org/?mlat=${fix.lat}&mlon=${fix.lng}#map=18/${fix.lat}/${fix.lng}`
    : 'Location is not available.'}`;
  const share = () => navigator.share({ text: message }).catch(() => {});
  const copy = () => navigator.clipboard.writeText(message).then(() => setCopied('Message copied.')).catch(() => setCopied('Could not copy. Select the message text and copy it.'));

  const open = (c?: Contact & { id: string }) => { setEditing(c?.id || 'new'); setForm({ name: c?.name || '', relation: c?.relation || '', phone: c?.phone || '' }); setProblem(''); };
  const save = async () => {
    const value = { name: form.name.trim(), relation: form.relation.trim(), phone: clean(form.phone) };
    if (!value.name || !/^\+?\d{10,15}$/.test(value.phone)) return setProblem('Enter a name and a phone number with 10 to 15 digits.');
    if (items.some((c) => c.id !== editing && c.phone === value.phone)) return setProblem('This number is already saved.');
    try {
      if (editing === 'new') await add({ ...value, primary: !items.length }); else await update(editing!, value);
      setEditing(null);
    } catch { setProblem('Could not save. Check your connection.'); }
  };
  const makePrimary = (id: string) => Promise.all(items.map((c) => update(c.id, { primary: c.id === id }))).catch(() => setProblem('Could not update.'));
  const importOld = async () => {
    try {
      const have = new Set(items.map((c) => c.phone));
      const fresh = old.filter((c) => !have.has(c.phone)), room = Math.max(0, MAX - items.length);
      for (const c of fresh.slice(0, room)) await add({ ...c, primary: !items.length && c.primary });
      const rest = fresh.slice(room); // never delete a contact that did not fit
      if (rest.length) localStorage.setItem(OLD_KEY, JSON.stringify(rest.map((c) => ({ ...c, relationship: c.relation, countryCode: '', isPrimary: false }))));
      else localStorage.removeItem(OLD_KEY);
      setOld(rest);
    } catch { setProblem('Import failed. Your old contacts are still in this browser.'); }
  };

  return (
    <Page title={t('emergencyContacts')}>
      <Link to="/dashboard" className="p3-back">Back to dashboard</Link>
      <Card className="mb-4 flex flex-col items-center text-center gap-5">
        <button type="button" className={`p3-sos ${fill ? 'on' : ''}`} style={{ ['--p3-fill' as string]: `${fill}deg` }} aria-label="Hold for SOS"
          onPointerDown={start} onPointerUp={stop} onPointerLeave={stop} onPointerCancel={stop} onContextMenu={(e) => e.preventDefault()}
          onKeyDown={(e) => { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) { e.preventDefault(); start(); } }} onKeyUp={stop}><span>SOS</span></button>
        <p className="text-sm mt-2">Hold for one and a half seconds. Nothing is called or sent until you choose.</p>
        <div className="flex flex-wrap gap-3 justify-center">
          <a className="p3-call" href="tel:112">Call 112</a><a className="p3-call" href="tel:108">Ambulance 108</a>
          <Button variant="quiet" onClick={openSos}>Open SOS without holding</Button>
        </div>
      </Card>

      {old.length > 0 && !loading && !error && (
        <Card className="mb-4">
          <p className="mb-3">{old.length} contact(s) are stored only in this browser from the old version. Move up to {Math.max(0, MAX - items.length)} to your account and remove the browser copy?</p>
          <Button onClick={importOld} disabled={items.length >= MAX}>Move to my account</Button>
        </Card>
      )}

      <Card>
        <div className="flex justify-between items-center mb-3 gap-2"><h2 className="font-semibold">Your contacts ({items.length} of {MAX})</h2><Button onClick={() => open()} disabled={items.length >= MAX}>Add contact</Button></div>
        {loading && <p>Loading…</p>}
        {(error || (problem && !editing)) && <p role="alert">{error || problem}</p>}
        {!loading && !error && !items.length && <p className="opacity-70">No emergency contacts yet. Add someone who will answer the phone.</p>}
        <ul className="divide-y divide-slate-400/30">
          {items.map((c) => (
            <li key={c.id} className="py-3">
              <p className="font-semibold break-words">{c.name} {c.id === primary?.id && <span className="text-sm font-normal">(primary)</span>}</p>
              <p className="text-sm mb-2">{[c.relation, c.phone].filter(Boolean).join(', ')}</p>
              <div className="flex flex-wrap gap-3 text-sm">
                <a className="underline" href={`tel:${c.phone}`}>Call</a>
                <button className="underline" onClick={() => open(c)}>Edit</button>
                {c.id !== primary?.id && <button className="underline" onClick={() => makePrimary(c.id)}>Make primary</button>}
                <button className="underline" onClick={() => setDoomed(c.id)}>Delete</button>
              </div>
            </li>
          ))}
        </ul>
      </Card>

      <Modal open={editing !== null} title={editing === 'new' ? 'Add contact' : 'Edit contact'} onClose={() => setEditing(null)}>
        <Field label="Name" value={form.name} maxLength={60} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <Field label="Relationship" value={form.relation} maxLength={40} onChange={(e) => setForm({ ...form, relation: e.target.value })} />
        <Field label="Phone number" type="tel" value={form.phone} maxLength={20} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
        {problem && <p role="alert" className="text-sm mb-3">{problem}</p>}
        <Button onClick={save}>Save contact</Button>
      </Modal>
      <Modal open={!!doomed} title="Delete this contact?" onClose={() => setDoomed(null)}>
        <Button variant="danger" onClick={() => { remove(doomed!).catch(() => setProblem('Could not delete.')); setDoomed(null); }}>Delete contact</Button>
      </Modal>
      <Modal open={sos} title="Get help now" onClose={() => setSos(false)}>
        <div className="max-h-[65vh] overflow-y-auto space-y-3">
          <div className="flex flex-wrap gap-2"><a className="p3-call" href="tel:112">Call 112</a><a className="p3-call" href="tel:108">Call 108</a>{primary && <a className="p3-call" href={`tel:${primary.phone}`}>Call {primary.name}</a>}</div>
          <p className="text-sm" role="status">{locating ? 'Finding your location…' : locError || (fix ? `Location found, within about ${fix.accuracy} m.` : '')}</p>
          <p className="text-sm border rounded-lg p-3" style={{ overflowWrap: 'anywhere' }}>{message}</p>
          <p className="text-sm">Nothing is sent until you press send in your messaging app. The link shows where you were at that moment; it does not follow you.</p>
          <div className="flex flex-wrap gap-2">
            {typeof navigator.share === 'function' && <Button onClick={share} disabled={locating}>Share</Button>}
            <Button variant="quiet" onClick={copy}>Copy</Button>
            <Button variant="quiet" onClick={locate} disabled={locating}>Update location</Button>
          </div>
          {copied && <p className="text-sm" role="status">{copied}</p>}
          {!items.length && <p className="text-sm">No saved contacts. Use Share or Copy.</p>}
          {items.length > 0 && <a className="underline block" href={`sms:${items.map((c) => c.phone).join(',')}?body=${encodeURIComponent(message)}`}>SMS all contacts</a>}
          {items.map((c) => <a key={c.id} className="underline block text-sm" target="_blank" rel="noreferrer" href={`https://wa.me/${waNumber(c.phone)}?text=${encodeURIComponent(message)}`}>WhatsApp {c.name}</a>)}
        </div>
      </Modal>
    </Page>
  );
}
