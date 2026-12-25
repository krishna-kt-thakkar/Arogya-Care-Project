import Tracker, { dateF, day, Rec } from '../components/dashboard/Tracker';
import { Button, Card, Page, Scene } from '../ui';

export default function WaterTrackerPage() {
  return (
    <Page title="Water">
      <Scene kind="drop" />
      <Tracker name="water" noun="water" fields={[dateF, { key: 'ml', label: 'Amount (ml)', type: 'number', min: 1, max: 5000 }]}
        show={r => `${r.date}: ${r.ml} ml`} />
    </Page>
  );
}
