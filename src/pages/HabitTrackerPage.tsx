import Tracker, { day, Rec } from '../components/dashboard/Tracker';
import { Button, Card, Page, Scene } from '../ui';
import { useRecords } from '../data/useRecords';

export default function HabitTrackerPage() {
  const { items, add } = useRecords<Rec>('habits');
  const last = Array.from({ length: 28 }, (_, i) => { const d = new Date(); d.setDate(d.getDate() - 27 + i); return day(d); });
  return (
    <Page title="Habits">
      <Scene kind="heart" />
      <Card className="mb-4"><h2 className="font-semibold mb-2">Ideas</h2><div className="flex flex-wrap gap-2">{['Stretch for 5 minutes', 'No phone for first 30 minutes', 'Write 3 priorities for tomorrow', 'Walk after dinner'].filter(t => !items.some(h => h.title === t)).map(t => <Button key={t} variant="quiet" onClick={() => add({ title: t }).catch(() => window.alert('Could not save.'))}>+ {t}</Button>)}</div></Card>
      <Card className="mb-4"><h2 className="font-semibold mb-2">Last 4 weeks</h2><div className="grid grid-cols-7 gap-1">{last.map(d => { const n = items.filter(h => (h.days as string[] | undefined)?.includes(d)).length; return <span key={d} title={`${d}: ${n} done`} className="h-7 rounded text-xs grid place-items-center" style={n ? { background: 'var(--brand)', color: 'var(--on-brand)' } : { background: 'var(--surface-2)' }}>{d.slice(8)}</span>; })}</div></Card>
      <Tracker name="habits" noun="habit" fields={[{ key: 'title', label: 'Habit' }]}
        show={r => { const d = new Date(); let n = 0; if (!(r.days as string[] | undefined)?.includes(day(d))) d.setDate(d.getDate() - 1); while ((r.days as string[] | undefined)?.includes(day(d))) { n++; d.setDate(d.getDate() - 1); } return `${r.title}: ${n}-day streak, ${(r.days as string[] | undefined)?.length ?? 0} days in total`; }}
        extra={(r, update) => {
          const days = (r.days as string[] | undefined) ?? [], done = days.includes(day());
          return <Button onClick={() => update({ days: done ? days.filter(d => d !== day()) : [...days, day()] })}>{done ? 'Undo today' : 'Done today'}</Button>;
        }} />
    </Page>
  );
}
