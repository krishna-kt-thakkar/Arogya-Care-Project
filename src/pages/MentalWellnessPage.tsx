import Tracker, { dateF, day, Rec } from '../components/dashboard/Tracker';
import { Button, Card, Page, Scene } from '../ui';

export default function MentalWellnessPage() {
  return (
    <Page title="Mental wellness">
      <Scene kind="brain" />
      <Card className="mb-4"><p>In a crisis, call Tele-MANAS <a className="underline" href="tel:14416">14416</a> or emergency <a className="underline" href="tel:112">112</a>.</p></Card>
      <Tracker name="journal" noun="journal" fields={[dateF, { key: 'mood', label: 'Mood (1 low to 5 good)', type: 'number', min: 1, max: 5 }, { key: 'note', label: 'Note', optional: true }]}
        show={r => `${r.date}: mood ${r.mood}/5 ${r.note}`} />
    </Page>
  );
}
