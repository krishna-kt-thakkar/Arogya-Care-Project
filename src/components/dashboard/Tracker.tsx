import React, { useState } from 'react';
import { useRecords } from '../../data/useRecords';
import { Button, Card, Field, Modal } from '../../ui';

export type Rec = Record<string, string | number | string[] | undefined>;
export type F = { key: string; label: string; type?: 'text' | 'number' | 'date' | 'time'; options?: string[]; min?: number; max?: number; step?: number; optional?: boolean };
export const day = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
export const dateF: F = { key: 'date', label: 'Date', type: 'date' };

export default function Tracker({ name, noun, fields, show, extra, fixed }: {
  name: string; noun: string; fields: F[]; show(r: Rec): React.ReactNode;
  extra?(r: Rec, update: (v: Rec) => Promise<void>): React.ReactNode; fixed?: Rec;
}) {
  const { items, loading, error, add, update, remove } = useRecords<Rec>(name);
  const [form, setForm] = useState<Record<string, string> | null>(null);
  const [id, setId] = useState('');
  const [busy, setBusy] = useState(false);
  const [fail, setFail] = useState('');
  const open = (r?: Rec) => {
    setId(String(r?.id ?? '')); setFail('');
    setForm(Object.fromEntries(fields.map(f => [f.key, String(r?.[f.key] ?? (f.type === 'date' ? day() : ''))])));
  };
  const run = async (job: () => Promise<unknown>) => {
    setBusy(true); setFail('');
    try { await job(); setForm(null); } catch { setFail('Could not save. Check your connection and try again.'); }
    setBusy(false);
  };
  const save = (e: React.FormEvent) => {
    e.preventDefault();
    const value: Rec = { ...(id ? {} : fixed) };
    fields.forEach(f => { const v = form![f.key].trim(); value[f.key] = f.type === 'number' && v ? Number(v) : v; });
    run(() => (id ? update(id, value) : add(value)));
  };
  return (
    <Card className="mb-4">
      <div className="flex justify-between items-center mb-3"><h2 className="font-semibold capitalize">{noun} records</h2><Button onClick={() => open()}>Add {noun}</Button></div>
      {(error || fail) && <p role="alert" className="text-red-700 mb-2">{error || fail}</p>}
      {loading ? <p>Loading…</p> : !items.length ? !error && <p>No {noun} records yet.</p> : (
        <ul className="divide-y divide-slate-400/30">
          {items.map(r => (
            <li key={r.id} className="py-3 flex flex-wrap gap-2 items-center justify-between">
              <span className="break-words min-w-0">{show(r)}</span>
              <span className="flex flex-wrap gap-2">
                {extra?.(r, v => run(() => update(r.id, v)))}
                <Button variant="quiet" onClick={() => open(r)}>Edit</Button>
                <Button variant="quiet" disabled={busy} onClick={() => window.confirm('Delete this record?') && run(() => remove(r.id))}>Delete</Button>
              </span>
            </li>
          ))}
        </ul>
      )}
      <Modal open={!!form} title={`${id ? 'Edit' : 'Add'} ${noun}`} onClose={() => setForm(null)}>
        <form onSubmit={save}>
          {form && fields.map(f => f.options
            ? <label key={f.key} className="ui-field">{f.label}<select className="ui-input" required={!f.optional} value={form[f.key]} onChange={e => setForm({ ...form, [f.key]: e.target.value })}><option value="">Choose</option>{f.options.map(o => <option key={o}>{o}</option>)}</select></label>
            : <Field key={f.key} label={f.label} type={f.type ?? 'text'} min={f.min} max={f.max} step={f.step} required={!f.optional} value={form[f.key]} onChange={e => setForm({ ...form, [f.key]: e.target.value })} />)}
          {fail && <p role="alert" className="text-red-700 mb-2">{fail}</p>}
          <Button type="submit" disabled={busy}>{busy ? 'Saving…' : 'Save'}</Button>
        </form>
      </Modal>
    </Card>
  );
}
