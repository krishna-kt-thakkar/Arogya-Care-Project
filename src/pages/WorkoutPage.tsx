import { useState } from 'react';
import { Routines } from '../components/dashboard/Extras';
import Tracker, { dateF } from '../components/dashboard/Tracker';
import { Card, Page, Scene } from '../ui';

const PLANS: Record<string, string[]> = {
  Vegetarian: ['Vegetable poha with peanuts', 'Dal, roti, sabzi and curd', 'Fruit and roasted chana', 'Vegetable khichdi with salad'],
  Vegan: ['Oats with banana and nuts', 'Rajma, rice and salad', 'Sprouts chaat', 'Tofu sabzi with roti'],
  'Non-vegetarian': ['Egg bhurji with roti', 'Fish or chicken curry, rice and salad', 'Fruit and nuts', 'Grilled chicken with vegetables'],
};

export default function WorkoutPage() {
  const [diet, setDiet] = useState('Vegetarian');
  return (
    <Page title="Workouts">
      <Scene kind="lungs" />
      <Routines title="Guided workouts" list={{ 'Warm up': [['March in place', 45], ['Arm circles', 30], ['Hip circles', 30]], 'Full body': [['Squats', 40], ['Rest', 20], ['Wall push-ups', 40], ['Rest', 20], ['Jumping jacks', 30]], 'Stretch': [['Hamstring stretch', 30], ['Chest opener', 30], ['Child pose', 45]] }} />
      <Card className="mb-4"><h2 className="font-semibold mb-2">Sample day of meals</h2>
        <select className="ui-input mb-2" aria-label="Food preference" value={diet} onChange={e => setDiet(e.target.value)}>{Object.keys(PLANS).map(k => <option key={k}>{k}</option>)}</select>
        <ul>{PLANS[diet].map((m, i) => <li key={m}><b>{['Breakfast', 'Lunch', 'Snack', 'Dinner'][i]}:</b> {m}</li>)}</ul>
        <p className="text-sm mt-2">A general example, not a medical diet. Ask a doctor or dietitian if you have a health condition or allergy.</p></Card>
      <Tracker name="workouts" noun="workout" fields={[dateF, { key: 'activity', label: 'Activity' }, { key: 'minutes', label: 'Minutes', type: 'number', min: 1, max: 600 }]}
        show={r => `${r.date}: ${r.activity}, ${r.minutes} min`} />
    </Page>
  );
}
