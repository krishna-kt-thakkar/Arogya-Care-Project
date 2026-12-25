import Tracker, { dateF, day, Rec } from '../components/dashboard/Tracker';
import { Button, Card, Page, Scene } from '../ui';

export default function BMIPage() {
  return (
    <Page title="BMI and vitals">
      <Scene kind="heart" />
      <Tracker name="vitals" noun="measurement" fields={[dateF, { key: 'height', label: 'Height (cm)', type: 'number', min: 50, max: 250, step: 0.1 }, { key: 'weight', label: 'Weight (kg)', type: 'number', min: 2, max: 350, step: 0.1 }]}
        show={r => `${r.date}: ${r.weight} kg, ${r.height} cm, BMI ${(r.weight / (r.height / 100) ** 2).toFixed(1)}`} />
      <p className="text-sm">BMI is a screening number, not a diagnosis. Ask a doctor what it means for you.</p>
    </Page>
  );
}
