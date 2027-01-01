import Tracker, { dateF, day, Rec } from '../components/dashboard/Tracker';
import { Card, Page, Scene } from '../ui';
import { useRecords } from '../data/useRecords';

export default function MenstruationPage() {
  const { items, loading, error } = useRecords<Rec>('cycles');
  const starts = [...new Set(items.map(r => r.date as string))].sort();
  const gaps = starts.slice(1).map((d, i) => (Date.parse(d) - Date.parse(starts[i])) / 864e5);
  let next = '';
  if (gaps.length) {
    const d = new Date(`${starts[starts.length - 1]}T12:00:00`);
    d.setDate(d.getDate() + Math.round(gaps.reduce((a, b) => a + b, 0) / gaps.length));
    next = day(d);
  }
  return (
    <Page title="Cycle">
      <Scene kind="cycle" />
      <Card className="mb-4">{loading ? 'Loading…' : error || (next ? `Estimated next start: ${next}. This is only an estimate; do not use it for contraception.` : 'Add at least two start dates to see an estimate.')}</Card>
      <Tracker name="cycles" noun="period" fields={[{ ...dateF, label: 'Start date' }, { key: 'length', label: 'Days of bleeding', type: 'number', min: 1, max: 15 }, { key: 'flow', label: 'Flow', options: ['Spotting', 'Light', 'Medium', 'Heavy'] }, { key: 'symptoms', label: 'Symptoms', optional: true }]}
        show={r => `Started ${r.date}, ${r.length} days${r.flow ? ', ' + r.flow : ''}${r.symptoms ? ', ' + r.symptoms : ''}`} />
      <Card><h2 className="font-semibold">Insights and comfort</h2><p>{starts.length} cycles tracked{gaps.length ? `, average ${Math.round(gaps.reduce((a, b) => a + b, 0) / gaps.length)} days` : ''}.</p><p className="text-sm">Warm compress, fluids, rest and gentle movement may help. See a doctor for very heavy bleeding, severe pain or a missed period.</p></Card>
    </Page>
  );
}
