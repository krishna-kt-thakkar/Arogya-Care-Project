import { Routines } from '../components/dashboard/Extras';
import Tracker, { dateF } from '../components/dashboard/Tracker';
import { Card, Page, Scene } from '../ui';

export default function MentalWellnessPage() {
  return (
    <Page title="Mental wellness">
      <Scene kind="brain" />
      <Card className="mb-4"><p>In a crisis, call Tele-MANAS <a className="underline" href="tel:14416">14416</a> or emergency <a className="underline" href="tel:112">112</a>.</p></Card>
      <Routines title="Breathing" list={{ 'Box breathing': Array(4).fill([['Breathe in', 4], ['Hold', 4], ['Breathe out', 4], ['Hold', 4]]).flat(), 'Long exhale': Array(6).fill([['Breathe in', 4], ['Breathe out', 6]]).flat() }} />
      <Routines title="Gentle yoga" list={{ 'Morning': [['Mountain pose', 30], ['Cat and cow', 45], ['Downward dog', 30], ['Child pose', 45]], 'Evening': [['Seated forward bend', 45], ['Reclined twist, left', 30], ['Reclined twist, right', 30], ['Lie flat and rest', 90]] }} />
      <Card className="mb-4"><h2 className="font-semibold mb-2">Reading</h2><ul><li>Atomic Habits, James Clear</li><li>Ikigai, Héctor García and Francesc Miralles</li><li>Mindfulness in Plain English, Bhante Gunaratana</li></ul></Card>
      <Tracker name="journal" noun="journal" fields={[dateF, { key: 'mood', label: 'Mood (1 low to 5 good)', type: 'number', min: 1, max: 5 }, { key: 'note', label: 'What are you grateful for today?', optional: true }]}
        show={r => `${r.date}: mood ${r.mood}/5 ${r.note}`} />
    </Page>
  );
}
