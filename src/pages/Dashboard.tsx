import Tracker, { dateF, day, Rec } from '../components/dashboard/Tracker';
import { Button, Card, Page, Scene } from '../ui';
import { useRecords } from '../data/useRecords';
import EmergencyButton from '../components/gamification/EmergencyButton';

export default function Dashboard() {
  const water = useRecords<Rec>('water'), sleep = useRecords<Rec>('sleep'), steps = useRecords<Rec>('steps'), doses = useRecords<Rec>('doses');
  const today = (list: Rec[]) => list.filter(r => r.date === day());
  const sum = (list: Rec[], k: string) => today(list).reduce((a, r) => a + Number(r[k] || 0), 0);
  // Sources can overlap, so take the largest source total instead of adding them.
  const stepTotal = Math.max(0, ...['manual', 'healthConnect', 'googleHealth'].map(s => sum(steps.items.filter(r => r.source === s), 'count')));
  const stat = (label: string, q: { items: Rec[]; loading: boolean; error: string }, value: string) =>
    <Card><p className="text-sm">{label}</p><p className="text-2xl font-semibold">{q.loading ? '…' : q.error ? 'Unavailable' : today(q.items).length ? value : 'No entry'}</p></Card>;
  return (
    <Page title="Dashboard">
      <Scene kind="heart" />
      <EmergencyButton />
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
        {stat('Water today', water, `${sum(water.items, 'ml')} ml`)}
        {stat('Sleep today', sleep, `${+(sum(sleep.items, 'minutes') / 60).toFixed(1)} h`)}
        {stat('Steps today', steps, String(stepTotal))}
        {stat('Doses today', doses, String(today(doses.items).length))}
      </div>
      <Tracker name="sleep" noun="sleep" fields={[dateF, { key: 'minutes', label: 'Minutes slept', type: 'number', min: 1, max: 1440 }]}
        show={r => `${r.date}: ${Math.floor(r.minutes / 60)} h ${r.minutes % 60} min`} fixed={{ source: 'manual' }} />
      <Tracker name="steps" noun="steps" fields={[dateF, { key: 'count', label: 'Steps', type: 'number', min: 0, max: 100000 }]}
        show={r => `${r.date}: ${r.count} steps (${r.source})`} fixed={{ source: 'manual' }} />
    </Page>
  );
}
