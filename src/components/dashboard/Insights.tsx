import { useEffect, useState } from 'react';
import { useRecords } from '../../data/useRecords';
import { Button, Card } from '../../ui';
import { day, Rec } from './Tracker';
import './insights.css';

/** Last 7 days as 3D bars, from the person's own records. */
export function WeekBars({ name, field, label, unit, goal, scale = 1 }: { name: string; field: string; label: string; unit: string; goal: number; scale?: number }) {
  const { items } = useRecords<Rec>(name);
  const days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(); d.setDate(d.getDate() - 6 + i);
    const key = day(d);
    // Sources can overlap, so use the largest source total.
    const by: Record<string, number> = {};
    items.filter(r => r.date === key).forEach(r => { by[String(r.source ?? '')] = (by[String(r.source ?? '')] ?? 0) + Number(r[field] || 0); });
    return { key, v: +(Math.max(0, ...Object.values(by)) / scale).toFixed(1) };
  });
  const [target, setTarget] = useState(() => Number(localStorage.getItem('arogya_goal_' + name)) || goal);
  const top = Math.max(target, ...days.map(d => d.v));
  return (
    <Card className="mb-4">
      <h2 className="font-semibold">{label}: last 7 days</h2>
      <p className="text-sm">Today {days[6].v} of {target} {unit}</p>
      <label className="text-sm">Goal <input type="number" min={1} className="ui-input" style={{ width: '7rem', display: 'inline-block' }} value={target} onChange={e => { const v = Number(e.target.value); setTarget(v); localStorage.setItem('arogya_goal_' + name, String(v)); }} /></label>
      <ul className="bars">
        {days.map(d => <li key={d.key} aria-label={`${d.key}: ${d.v} ${unit}`}><i style={{ height: `${(d.v / top) * 100}%` }} /><span>{d.key.slice(8)}</span></li>)}
      </ul>
    </Card>
  );
}

export function QuickWater() {
  const { add } = useRecords<Rec>('water');
  return (
    <div className="flex flex-wrap gap-2 mb-4">
      {[150, 250, 500].map(ml => <Button key={ml} onClick={() => add({ date: day(), ml }).catch(() => window.alert('Could not save.'))}>+ {ml} ml</Button>)}
    </div>
  );
}

/** Browser notification at each medicine time, only while the app is open. */
export function MedicineAlerts() {
  const { items } = useRecords<Rec>('medications');
  useEffect(() => {
    const sent = new Set<string>();
    const id = setInterval(() => {
      if (typeof Notification === 'undefined' || Notification.permission !== 'granted') return;
      const now = new Date().toTimeString().slice(0, 5);
      items.filter(m => m.time === now && !sent.has(m.id + now)).forEach(m => { sent.add(m.id + now); new Notification('Medicine time', { body: `${m.name}, ${m.dose}` }); });
    }, 20000);
    return () => clearInterval(id);
  }, [items]);
  if (typeof Notification === 'undefined') return null;
  return <Button variant="quiet" className="mb-4" onClick={async () => window.alert((await Notification.requestPermission()) === 'granted' ? 'Alerts are on while this page stays open.' : 'Notifications are blocked in your browser.')}>Turn on alerts</Button>;
}
