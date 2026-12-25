import Tracker, { dateF, day, Rec } from '../components/dashboard/Tracker';
import { Button, Card, Page, Scene } from '../ui';
import { useRecords } from '../data/useRecords';

export default function AchievementsPage() {
  const data = [['Water', useRecords<Rec>('water')], ['Sleep', useRecords<Rec>('sleep')], ['Workouts', useRecords<Rec>('workouts')], ['Journal', useRecords<Rec>('journal')]] as const;
  return (
    <Page title="Achievements">
      <Scene kind="heart" />
      <div className="grid gap-3 sm:grid-cols-2">
        {data.map(([label, q]) => {
          const days = new Set(q.items.map(r => r.date)).size;
          return <Card key={label}><h2 className="font-semibold">{label}</h2><p>{q.loading ? 'Loading…' : q.error || `${days} days logged`}</p>
            <p className="text-sm">{[7, 30, 100].filter(m => days >= m).map(m => `${m}-day milestone`).join(', ') || 'First milestone at 7 days'}</p></Card>;
        })}
      </div>
    </Page>
  );
}
