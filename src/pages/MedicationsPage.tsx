import Tracker, { dateF, day, Rec } from '../components/dashboard/Tracker';
import { Button, Card, Page, Scene } from '../ui';
import { useRecords } from '../data/useRecords';

export default function MedicationsPage() {
  const doses = useRecords<Rec>('doses');
  return (
    <Page title="Medicines">
      <Scene kind="capsule" />
      <Tracker name="medications" noun="medicine" fields={[{ key: 'name', label: 'Medicine name' }, { key: 'dose', label: 'Dose as prescribed' }, { key: 'time', label: 'Time', type: 'time' }]}
        show={r => `${r.name}, ${r.dose}, at ${r.time}`}
        extra={r => <Button onClick={() => doses.add({ medId: r.id, name: r.name, date: day(), time: new Date().toTimeString().slice(0, 5) }).catch(() => window.alert('Could not save the dose.'))}>Mark taken</Button>} />
      <Tracker name="doses" noun="dose" fields={[{ key: 'name', label: 'Medicine name' }, dateF, { key: 'time', label: 'Time taken', type: 'time' }]}
        show={r => `${r.date} ${r.time}: ${r.name}`} />
      <p className="text-sm">Push reminders are not available yet. Do not rely on this page to remind you. Do not change a dose without your doctor.</p>
    </Page>
  );
}
