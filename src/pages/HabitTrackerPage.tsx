import Tracker, { dateF, day, Rec } from '../components/dashboard/Tracker';
import { Button, Card, Page, Scene } from '../ui';

export default function HabitTrackerPage() {
  return (
    <Page title="Habits">
      <Scene kind="heart" />
      <Tracker name="habits" noun="habit" fields={[{ key: 'title', label: 'Habit' }]}
        show={r => `${r.title}: done on ${r.days?.length ?? 0} days`}
        extra={(r, update) => {
          const days: string[] = r.days ?? [], done = days.includes(day());
          return <Button onClick={() => update({ days: done ? days.filter(d => d !== day()) : [...days, day()] })}>{done ? 'Undo today' : 'Done today'}</Button>;
        }} />
    </Page>
  );
}
