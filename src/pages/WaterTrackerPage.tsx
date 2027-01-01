import { WeekBars, QuickWater } from '../components/dashboard/Insights';
import Tracker, { dateF } from '../components/dashboard/Tracker';
import { Page, Scene } from '../ui';

export default function WaterTrackerPage() {
  return (
    <Page title="Water">
      <Scene kind="drop" />
      <QuickWater />
      <WeekBars name="water" field="ml" label="Water" unit="ml" goal={2000} />
      <Tracker name="water" noun="water" fields={[dateF, { key: 'ml', label: 'Amount (ml)', type: 'number', min: 1, max: 5000 }]}
        show={r => `${r.date}: ${r.ml} ml`} />
    </Page>
  );
}
