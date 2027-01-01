import { MedicineAlerts } from '../components/dashboard/Insights';
import Tracker, { dateF, day, Rec } from '../components/dashboard/Tracker';
import { Button, Page, Scene } from '../ui';
import { useRecords } from '../data/useRecords';

export default function MedicationsPage() {
  const doses = useRecords<Rec>('doses');
  return (
    <Page title="Medicines">
      <Scene kind="capsule" />
      <MedicineAlerts />
      <Tracker name="medications" noun="medicine" fields={[{ key: 'name', label: 'Medicine name' }, { key: 'dose', label: 'Dose as prescribed' }, { key: 'time', label: 'Time', type: 'time' }, { key: 'frequency', label: 'How often', options: ['Once daily', 'Twice daily', 'Three times daily', 'As needed'] }]}
        show={r => `${r.name}, ${r.dose}, at ${r.time}${r.frequency ? ', ' + r.frequency : ''}. Taken today: ${doses.items.filter(d => d.medId === r.id && d.date === day()).length}`}
        extra={r => <Button onClick={() => doses.add({ medId: r.id, name: r.name, date: day(), time: new Date().toTimeString().slice(0, 5) }).catch(() => window.alert('Could not save the dose.'))}>Mark taken</Button>} />
      <Tracker name="doses" noun="dose" fields={[{ key: 'name', label: 'Medicine name' }, dateF, { key: 'time', label: 'Time taken', type: 'time' }]}
        show={r => `${r.date} ${r.time}: ${r.name}`} />
      <p className="text-sm">Alerts work only while the app is open. Set a phone alarm for anything important. Do not change a dose without your doctor.</p>
    </Page>
  );
}
