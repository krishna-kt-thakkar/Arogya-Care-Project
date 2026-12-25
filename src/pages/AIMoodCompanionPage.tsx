import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Button, Card, Page } from '../ui';
import { useRecords } from '../data/useRecords';
import ChatPanel from '../components/chat/ChatPanel';
import './part3.css';

const MOODS = ['Good', 'Okay', 'Low', 'Anxious', 'Angry'];
type CheckIn = { mood: string; at: string };

export default function AIMoodCompanionPage() {
  const { items, loading, error, add, remove } = useRecords<CheckIn>('moodCheckins', 7);
  const [left, setLeft] = useState<number | null>(null);
  const [problem, setProblem] = useState('');
  useEffect(() => {
    if (!left) return;
    const t = setTimeout(() => setLeft(left - 1), 1000);
    return () => clearTimeout(t);
  }, [left]);
  const save = (mood: string) => add({ mood, at: new Date().toISOString() }).then(() => setProblem('')).catch(() => setProblem('Could not save. Try again.'));

  return (
    <Page title="Mood companion">
      <Link to="/dashboard" className="p3-back">Back to dashboard</Link>
      <Card className="mb-4 text-center">
        <div className="p3-breathe" aria-hidden="true" />
        <p className="text-sm mb-3">Breathe in as the circle grows, out as it shrinks.</p>
        {left === null || left === 0
          ? <Button variant="quiet" onClick={() => setLeft(240)}>Start a 4 minute quiet session</Button>
          : <Button variant="quiet" onClick={() => setLeft(null)}>{Math.floor(left / 60)}:{String(left % 60).padStart(2, '0')} left. Stop</Button>}
        {left === 0 && <p className="mt-2" role="status">Your 4 minutes are done.</p>}
      </Card>
      <Card className="mb-4">
        <h2 className="font-semibold mb-2">How do you feel now?</h2>
        <div className="flex flex-wrap gap-2 mb-3">{MOODS.map((m) => <Button key={m} variant="quiet" onClick={() => save(m)}>{m}</Button>)}</div>
        {(error || problem) && <p role="alert" className="text-sm">{error || problem}</p>}
        {!loading && !items.length && <p className="text-sm opacity-70">No check-ins saved yet.</p>}
        <ul className="text-sm space-y-1">
          {items.map((c) => <li key={c.id} className="flex justify-between gap-2"><span>{c.mood}, {new Date(c.at).toLocaleString('en-IN')}</span><button className="underline" onClick={() => remove(c.id).catch(() => setProblem('Could not delete.'))}>Delete</button></li>)}
        </ul>
      </Card>
      <Card><ChatPanel mode="mood" intro="A listening space, not therapy." /></Card>
    </Page>
  );
}
