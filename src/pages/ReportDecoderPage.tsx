import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button, Card, Field, Page, Scene } from '../ui';
import { useRecords } from '../data/useRecords';
import { auth } from '../backend/firebase';
import { explain, parseReport, position, type Test } from './reportParse';
import './part3.css';

type Report = { title: string; reportDate: string; tests: Test[] };
const blank: Test = { name: '', value: '', unit: '', low: '', high: '' };
const COLS: [keyof Test, string][] = [['name', 'Test'], ['value', 'Value'], ['unit', 'Unit'], ['low', 'Range from'], ['high', 'Range to']];

function Explained({ tests }: { tests: Test[] }) {
  return <ul className="space-y-2">{tests.map((t, i) => <li key={i} className="border-l-4 pl-3" style={{ borderColor: position(t) === 'within' || position(t) === 'unknown' ? '#671E2B' : '#b45309' }}><b>{t.name}</b><p className="text-sm">{explain(t)}</p></li>)}</ul>;
}

export default function ReportDecoderPage() {
  const { items, loading, error, add, remove } = useRecords<Report>('reports', 20);
  const [busy, setBusy] = useState('');
  const [problem, setProblem] = useState('');
  const [draft, setDraft] = useState<Test[] | null>(null);
  const [raw, setRaw] = useState('');
  const [title, setTitle] = useState('');
  const [date, setDate] = useState('');
  const [hindi, setHindi] = useState(false);
  const [checked, setChecked] = useState(false);
  const [done, setDone] = useState<Test[] | null>(null);
  const [ai, setAi] = useState('');
  const [asking, setAsking] = useState(false);

  const pick = async (file?: File) => {
    if (!file) return;
    setProblem(''); setDraft(null); setDone(null); setAi(''); setChecked(false);
    if (!(file.type.startsWith('image/') || file.type === 'application/pdf')) return setProblem('Choose a photo or a PDF.');
    if (file.size > 10 * 1024 * 1024) return setProblem('The file is larger than 10 MB.');
    setBusy('Reading your report…');
    try {
      const { readReport } = await import('./reportRead');
      const text = await readReport(file, hindi, setBusy);
      setRaw(text); setTitle(file.name.replace(/\.[^.]+$/, '').slice(0, 60));
      const found = parseReport(text);
      setDraft(found.length ? found : [blank]);
      if (!found.length) setProblem('No test values were recognised. Type them from your report, or try a sharper photo.');
    } catch { setProblem('This file could not be read. Try a clear, straight photo in good light.'); }
    finally { setBusy(''); }
  };
  const edit = (i: number, key: keyof Test, v: string) => { setChecked(false); setDraft((d) => d!.map((t, n) => (n === i ? { ...t, [key]: v } : t))); };
  const confirm = async () => {
    const tests = draft!.map((t) => ({ ...t, name: t.name.trim(), value: t.value.trim() })).filter((t) => t.name && t.value);
    if (!tests.length) return setProblem('Add at least one test with a value.');
    setDone(tests); setDraft(null); setRaw(''); setProblem('');
    add({ title: title.trim() || 'Report', reportDate: date, tests }).catch(() => setProblem('Explained below, but it could not be saved to your account.'));
  };
  const askAi = async () => {
    setAsking(true); setAi('');
    try {
      const r = await fetch('/api/agent', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${await auth.currentUser?.getIdToken()}` },
        body: JSON.stringify({ mode: 'explain', question: 'Explain these confirmed values in simple words.', consent: true, records: done }) });
      const j = await r.json().catch(() => ({}));
      setAi(j.answer || j.error || 'The AI explanation is not available.');
    } catch { setAi('No connection.'); }
    finally { setAsking(false); }
  };

  return (
    <Page title="Report reader">
      <Scene kind="brain" />
      <Link to="/dashboard" className="p3-back">Back to dashboard</Link>
      <Card className="mb-4">
        <p className="mb-3">Upload a photo or PDF of a lab report. It is read on this device. You check every value before anything is explained.</p>
        <label className="block text-sm mb-3"><input type="checkbox" checked={hindi} onChange={(e) => setHindi(e.target.checked)} /> The report also has Hindi text</label>
        <input type="file" accept="image/*,application/pdf" disabled={!!busy} aria-label="Choose report file" className="w-full text-sm" onChange={(e) => { void pick(e.target.files?.[0]); e.target.value = ''; }} />
        {busy && <div className="mt-3"><div className="p3-scan" aria-hidden="true" /><p role="status" className="text-sm mt-2">{busy}</p></div>}
      </Card>
      {problem && <p role="alert" className="mb-3">{problem}</p>}
      {draft && (
        <Card className="mb-4">
          <h2 className="font-semibold mb-1">Check the values against your report</h2>
          <p className="text-sm mb-3">Reading can make mistakes, especially with decimal points. Only the first 5 pages of a PDF are read.</p>
          <Field label="Report name" value={title} maxLength={60} onChange={(e) => setTitle(e.target.value)} />
          <Field label="Report date" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
          {draft.map((t, i) => (
            <fieldset key={i} className="border border-slate-400/30 rounded-lg p-3 mb-2 grid grid-cols-2 sm:grid-cols-5 gap-2">
              {COLS.map(([k, label]) => <label key={k} className={`text-xs ${k === 'name' ? 'col-span-2 sm:col-span-1' : ''}`}>{label}<input className="w-full rounded border border-slate-400/50 bg-transparent p-2 text-sm" value={t[k]} inputMode={k === 'value' || k === 'low' || k === 'high' ? 'decimal' : undefined} onChange={(e) => edit(i, k, e.target.value)} /></label>)}
              <button className="underline text-sm text-left" onClick={() => { setChecked(false); setDraft(draft.filter((_, n) => n !== i)); }}>Remove</button>
            </fieldset>
          ))}
          <Button variant="quiet" onClick={() => setDraft([...draft, blank])}>Add a row</Button>
          {raw && <details className="my-3 text-sm"><summary>See the text that was read</summary><pre className="whitespace-pre-wrap break-words mt-2">{raw}</pre></details>}
          <label className="block my-3 text-sm"><input type="checkbox" checked={checked} onChange={(e) => setChecked(e.target.checked)} /> I compared these values with my report and they are correct</label>
          <Button onClick={confirm} disabled={!checked}>Confirm and explain</Button>
        </Card>
      )}
      {done && (
        <Card className="mb-4">
          <h2 className="font-semibold mb-3">What your values mean</h2>
          <Explained tests={done} />
          <p className="text-sm my-3">This is not a diagnosis. A value outside the range is not always a problem, and one inside it does not rule out illness. Show the report to your doctor.</p>
          <p className="text-sm mb-2">For a longer explanation, these values can be sent to the AI service.</p>
          <Button variant="quiet" onClick={askAi} disabled={asking}>{asking ? 'Asking…' : 'Send and explain more'}</Button>
          {ai && <p className="mt-3 whitespace-pre-wrap">{ai}</p>}
        </Card>
      )}
      <Card>
        <h2 className="font-semibold mb-2">Saved reports</h2>
        {loading && <p>Loading…</p>}
        {error && <p role="alert">{error}</p>}
        {!loading && !error && !items.length && <p className="opacity-70">No reports saved yet.</p>}
        {items.map((r) => (
          <details key={r.id} className="border-t border-slate-400/30 py-2">
            <summary>{r.title}{r.reportDate ? `, ${r.reportDate}` : ''}</summary>
            <div className="mt-2"><Explained tests={r.tests} /><button className="underline text-sm mt-2" onClick={() => { if (window.confirm('Delete this saved report?')) remove(r.id).catch(() => setProblem('Could not delete.')); }}>Delete report</button></div>
          </details>
        ))}
      </Card>
    </Page>
  );
}
