import Tracker, { dateF } from '../components/dashboard/Tracker';
import { Page, Scene } from '../ui';

export default function BMIPage() {
  return (
    <Page title="BMI and vitals">
      <Scene kind="heart" />
      <Tracker name="vitals" noun="measurement" fields={[dateF, { key: 'height', label: 'Height (cm)', type: 'number', min: 50, max: 250, step: 0.1 }, { key: 'weight', label: 'Weight (kg)', type: 'number', min: 2, max: 350, step: 0.1 }, { key: 'pulse', label: 'Heart rate (bpm)', type: 'number', min: 30, max: 250, optional: true }, { key: 'bp', label: 'Blood pressure, e.g. 120/80', optional: true }, { key: 'temp', label: 'Temperature (°F)', type: 'number', min: 90, max: 110, step: 0.1, optional: true }]}
        show={r => { const b = Number(r.weight) / (Number(r.height) / 100) ** 2; return `${r.date}: ${r.weight} kg, ${r.height} cm, BMI ${b.toFixed(1)} (${b < 18.5 ? 'under' : b < 25 ? 'healthy' : b < 30 ? 'over' : 'obese'} range, adults)${r.pulse ? `, ${r.pulse} bpm` : ''}${r.bp ? `, BP ${r.bp}` : ''}${r.temp ? `, ${r.temp} °F` : ''}`; }} />
      <p className="text-sm">BMI is a screening number, not a diagnosis. Ask a doctor what it means for you.</p>
    </Page>
  );
}
