import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Button, Card, Field, Page } from '../ui';
import { useRecords } from '../data/useRecords';
import { useAuth } from '../contexts/AuthContext';
import { donorsFor, GROUPS } from '../../api/_lib/compat.js';
import './part3.css';

const KEYS = ['Name', 'Blood group', 'Allergies', 'Medicines', 'Emergency contact'];
const OLD_KEY = 'emergency_card';
const readOld = (): Record<string, string> | null => { try { return JSON.parse(localStorage.getItem(OLD_KEY) || 'null'); } catch { return null; } };

export default function ToolsPage() {
  const { user } = useAuth();
  const { items, loading, error, add, update } = useRecords<{ fields: Record<string, string> }>('emergencyCard', 1);
  const [group, setGroup] = useState('O+');
  const [card, setCard] = useState<Record<string, string>>({});
  const [note, setNote] = useState('');
  const [old, setOld] = useState(readOld);
  const saved = items[0];
  useEffect(() => { setCard(saved?.fields || {}); }, [saved?.id]);

  const save = async (fields: Record<string, string>) => {
    try { if (saved) await update(saved.id, { fields }); else await add({ fields }); setNote('Saved to your account.'); return true; }
    catch { setNote('Could not save. Check your connection.'); return false; }
  };
  const importOld = async () => { const merged = { ...old, ...card }; setCard(merged); if (await save(merged)) { localStorage.removeItem(OLD_KEY); setOld(null); } };

  return (
    <Page title="Emergency tools">
      <Link to="/" className="p3-back">Back to AarogyaCare</Link>
      <div className="flex flex-wrap gap-3 mb-4"><a className="p3-call" href="tel:112">Call 112</a><a className="p3-call" href="tel:108">Ambulance 108</a></div>
      <Card className="mb-4">
        <h2 className="font-semibold mb-2">Red cell compatibility</h2>
        <label className="block text-sm">Patient blood group<select className="p3-select" value={group} onChange={(e) => setGroup(e.target.value)}>{GROUPS.map((g) => <option key={g}>{g}</option>)}</select></label>
        <p>Possible donors: <b>{donorsFor(group).join(', ')}</b></p>
        <p className="text-sm mt-1">For red cells only. The blood bank must cross-match before any transfusion.</p>
        {user && <p className="mt-2"><Link className="underline" to="/blood">Open the blood network</Link></p>}
      </Card>
      <Card>
        <h2 className="font-semibold mb-2">Emergency card</h2>
        {!user ? <p><Link className="underline" to="/login">Sign in</Link> to save an emergency card to your account.</p> : (
          <>
            {old && !loading && !error && <div className="mb-3"><p className="text-sm mb-2">This browser has a card from the old version.</p><Button variant="quiet" onClick={importOld}>Move it to my account</Button></div>}
            {error && <p role="alert">{error}</p>}
            {KEYS.map((k) => <Field key={k} label={k} maxLength={200} disabled={loading || !!error} value={card[k] || ''} onChange={(e) => { setCard({ ...card, [k]: e.target.value }); setNote(''); }} />)}
            <Button disabled={loading || !!error} onClick={() => save(card)}>Save card</Button>
            {note && <p role="status" className="text-sm mt-2">{note}</p>}
          </>
        )}
      </Card>
    </Page>
  );
}
