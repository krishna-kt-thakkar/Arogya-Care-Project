import Tracker, { dateF, day, Rec } from '../components/dashboard/Tracker';
import { Button, Card, Page, Scene } from '../ui';

export default function WorkoutPage() {
  return (
    <Page title="Workouts">
      <Scene kind="lungs" />
      <Tracker name="workouts" noun="workout" fields={[dateF, { key: 'activity', label: 'Activity' }, { key: 'minutes', label: 'Minutes', type: 'number', min: 1, max: 600 }]}
        show={r => `${r.date}: ${r.activity}, ${r.minutes} min`} />
    </Page>
  );
}
