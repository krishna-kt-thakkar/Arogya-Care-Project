/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Timestamp } from 'firebase/firestore';
import { auth } from '../backend/firebase';
import { useRecords } from '../data/useRecords';
import { useConsent, EmergencyLine } from '../data/consent';
import { parseHeartRate } from '../data/heartRate';
import { Button, Card, Field, Page, Scene } from '../ui';

type Heart = { bpm: number; measuredAt: Timestamp; source: 'bluetooth' | 'healthConnect' | 'manual'; device?: string };
type Steps = { count: number; date: string; source: string };
type Sleep = { minutes: number; date: string; source: string };
const from: Record<string, string> = { bluetooth: 'Bluetooth', healthConnect: 'Health Connect', manual: 'Entered by you' };
const SAVE_EVERY_MS = 60_000;

/** Recent records without ids or internal timestamps, for the AI coach. */
const compact = (items: object[]) => items.slice(0, 7).map(x => Object.fromEntries(Object.entries(x).filter(([k, v]) => k !== 'id' && typeof v !== 'object')));

export default function DevicesPage() {
  const [status, setStatus] = useState('Not connected');
  const [bpm, setBpm] = useState<number | null>(null);
  const [battery, setBattery] = useState<number | null>(null);
  const [saveNote, setSaveNote] = useState('');
  const [steps, setSteps] = useState(0); const [walking, setWalking] = useState(false);
  const [question, setQuestion] = useState(''); const [answer, setAnswer] = useState(''); const [busy, setBusy] = useState(false);
  const device = useRef<any>(null); const last = useRef(0); const lastSaved = useRef(0);

  const heart = useRecords<Heart>('heartRate', 10, 'measuredAt');
  const daySteps = useRecords<Steps>('steps', 7);
  const nights = useRecords<Sleep>('sleep', 7);
  const water = useRecords<object>('water', 7);
  const medicines = useRecords<object>('medications', 20);
  const { consent } = useConsent();
  const save = useRef(heart.add); save.current = heart.add;

  useEffect(() => () => device.current?.gatt?.disconnect(), []);
  useEffect(() => {
    if (!walking) return;
    const onMove = (e: DeviceMotionEvent) => {
      const a = e.accelerationIncludingGravity; if (!a) return;
      if (Math.hypot(a.x ?? 0, a.y ?? 0, a.z ?? 0) > 12 && e.timeStamp - last.current > 350) { last.current = e.timeStamp; setSteps(s => s + 1); }
    };
    addEventListener('devicemotion', onMove); return () => removeEventListener('devicemotion', onMove);
  }, [walking]);

  const onReading = (value: DataView, name: string) => {
    const r = parseHeartRate(value);
    if (!r || !r.contact) { setBpm(null); setSaveNote('No clear reading. Check that the sensor touches your skin.'); return; }
    setBpm(r.bpm);
    setSaveNote(n => n.startsWith('No clear') ? '' : n);
    if (Date.now() - lastSaved.current < SAVE_EVERY_MS) return;
    lastSaved.current = Date.now();
    save.current({ bpm: r.bpm, measuredAt: Timestamp.now(), source: 'bluetooth', device: name.slice(0, 80) })
      .then(() => setSaveNote(`Saved ${r.bpm} bpm at ${new Date().toLocaleTimeString()}.`))
      .catch(() => { lastSaved.current = 0; setSaveNote('This reading could not be saved.'); });
  };

  const connect = async () => {
    const bt = (navigator as any).bluetooth;
    if (!bt) return setStatus('This browser has no Web Bluetooth, so it cannot read a sensor. It does not work in any iPhone or iPad Safari. Try Chrome or Edge on Android or a computer.');
    try {
      const d = await bt.requestDevice({ acceptAllDevices: true, optionalServices: ['heart_rate', 'battery_service'] });
      device.current?.gatt?.disconnect(); device.current = d; lastSaved.current = 0;
      setBpm(null); setBattery(null); setSaveNote(''); setStatus('Connecting…');
      d.addEventListener('gattserverdisconnected', () => { if (device.current !== d) return; setBpm(null); setBattery(null); setStatus('Disconnected'); });
      const server = await d.gatt.connect(); const found: string[] = []; const name = d.name || 'Device';
      try {
        const c = await (await server.getPrimaryService('heart_rate')).getCharacteristic('heart_rate_measurement');
        c.addEventListener('characteristicvaluechanged', (e: any) => { if (device.current === d) onReading(e.target.value, name); });
        await c.startNotifications(); found.push('heart rate');
      } catch { /* service not offered */ }
      try {
        const c = await (await server.getPrimaryService('battery_service')).getCharacteristic('battery_level');
        setBattery((await c.readValue()).getUint8(0)); found.push('battery');
      } catch { /* service not offered */ }
      setStatus(`${name} connected. ${found.length ? 'Reading ' + found.join(' and ') + '.' : 'It does not share readable health data with websites.'}`);
    } catch (e: any) { setStatus(e?.name === 'NotFoundError' ? 'No device selected.' : 'Could not connect to this device.'); }
  };
  const walk = async () => {
    const M = (window as any).DeviceMotionEvent;
    if (!M) return setStatus('No motion sensor on this device.');
    if (M.requestPermission && (await M.requestPermission()) !== 'granted') return;
    setWalking(w => !w);
  };
  const ask = async () => {
    setBusy(true); setAnswer('');
    try {
      const data = { water: compact(water.items), sleep: compact(nights.items), medications: compact(medicines.items) };
      const r = await fetch('/api/agent', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${await auth.currentUser?.getIdToken()}` }, body: JSON.stringify({ question, data, heartRate: bpm, sessionSteps: steps }) });
      const j = await r.json(); setAnswer(j.answer || j.error);
    } catch { setAnswer('The AI coach is not available right now.'); }
    setBusy(false);
  };
  const list = (s: { loading: boolean; error: string; items: { id: string }[] }, empty: string, rows: ReactNode) =>
    s.loading ? <p className="text-sm">Loading…</p> : s.error ? <p role="alert" className="text-sm">{s.error}</p> : s.items.length === 0 ? <p className="text-sm">{empty}</p> : <ul className="text-sm space-y-1">{rows}</ul>;

  return (
    <Page title="Devices">
      <p className="mb-4 flex flex-wrap gap-4"><Link to="/dashboard" className="underline">Back to dashboard</Link><Link to="/privacy" className="underline">Privacy and your data</Link></p>

      <Card className="mb-5">
        <Scene kind="watch" />
        <h2 className="font-semibold mb-2">Heart rate sensor (Bluetooth)</h2>
        <p className="text-sm mb-3">Works with sensors that share the standard Bluetooth heart rate service, such as many chest straps. Most watches do not share it with websites, and none share steps or sleep this way.</p>
        <Button onClick={connect}>Connect a device</Button>
        <p role="status" className="mt-3 text-sm">{status}</p>
        {bpm !== null && <p className="text-3xl flex items-center gap-3">
          {/* Beats at the measured rate. */}
          <span aria-hidden="true" className="inline-block h-3 w-3 rounded-full bg-teal-600 motion-safe:animate-ping" style={{ animationDuration: `${60 / bpm}s` }} />
          {bpm} bpm</p>}
        {battery !== null && <p className="text-sm">Battery {battery}%</p>}
        <p className="text-sm mt-2">While connected, one reading a minute is saved to your account.</p>
        <p aria-live="polite" className="text-sm">{saveNote}</p>
      </Card>

      <Card className="mb-5">
        <h2 className="font-semibold mb-2">Saved heart rate</h2>
        {list(heart, 'No readings saved yet.', heart.items.map(h => <li key={h.id} className="flex flex-wrap items-center justify-between gap-2">
          <span><b>{h.bpm} bpm</b> · {h.measuredAt.toDate().toLocaleString()} · {from[h.source]}</span>
          <Button variant="quiet" aria-label={`Delete reading of ${h.bpm} bpm`} onClick={() => heart.remove(h.id).catch(() => setSaveNote('Could not delete.'))}>Delete</Button></li>))}
      </Card>

      <Card className="mb-5">
        <h2 className="font-semibold mb-2">Steps and sleep</h2>
        <p className="text-sm mb-3">A website cannot read these from your watch. The AarogyaCare Android app can copy them from Health Connect, if your watch app writes to it. There is no iPhone app.</p>
        <h3 className="text-sm font-semibold">Steps</h3>
        {list(daySteps, 'No steps recorded yet.', daySteps.items.map(s => <li key={s.id}>{s.date}: {s.count.toLocaleString('en-IN')} steps · {from[s.source] ?? s.source}</li>))}
        <h3 className="text-sm font-semibold mt-3">Sleep</h3>
        {list(nights, 'No sleep recorded yet.', nights.items.map(n => <li key={n.id}>{n.date}: {Math.floor(n.minutes / 60)} h {n.minutes % 60} min · {from[n.source] ?? n.source}</li>))}
      </Card>

      <Card className="mb-5">
        <h2 className="font-semibold mb-2">Walk counter (on your phone)</h2>
        <p className="text-3xl mb-2">{steps}</p>
        <Button onClick={walk}>{walking ? 'Stop' : 'Start walking'}</Button>
        <p className="text-sm mt-2">A rough estimate from the motion sensor. It is not saved. Keep this screen open while walking.</p>
      </Card>

      <Card>
        <h2 className="font-semibold mb-2">AI coach</h2>
        {consent?.aiSharing ? <>
          <Field label="Your question" value={question} maxLength={500} onChange={e => setQuestion(e.target.value)} placeholder="How can I improve my sleep routine?" />
          <Button disabled={busy || !question.trim()} onClick={ask}>{busy ? 'Thinking…' : 'Ask'}</Button>
          <p aria-live="polite" className="mt-3 whitespace-pre-wrap">{answer}</p>
          <p className="text-sm mt-2">Sends your question and recent water, sleep and medicine records to an AI service. Not medical advice.</p>
        </> : <p className="text-sm">AI sharing is off. You can turn it on in <Link className="underline" to="/privacy">Privacy</Link>.</p>}
        <EmergencyLine />
      </Card>
    </Page>
  );
}
