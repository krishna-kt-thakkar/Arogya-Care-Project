import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Button, Card, Field, Page, Scene } from '../ui';
import { auth } from '../backend/firebase';
import { useAuth } from '../contexts/AuthContext';
import { donorsFor, GROUPS } from '../../api/_lib/compat.js';
import './part3.css';

type Person = { id: string; name: string; phone: string; group: string };
type Request = { id: string; group: string; units: number; hospital: string; city: string; neededBy: string; status: string; contactName?: string; contactPhone?: string; offered?: boolean; offers?: Person[] };
type Data = { donor: { group: string; city: string; name: string; phone: string } | null; mine: Request[]; matches: Request[]; pending: Request[]; isReviewer: boolean };

const Group = ({ value, onChange }: { value: string; onChange(v: string): void }) => (
  <label className="block text-sm">Blood group<select className="p3-select" value={value} onChange={(e) => onChange(e.target.value)}><option value="">Choose</option>{GROUPS.map((g) => <option key={g}>{g}</option>)}</select></label>
);
const Info = ({ r }: { r: Request }) => (
  <div className="flex gap-4 items-center mb-2"><span className="p3-drop"><b>{r.group}</b></span><div><p className="font-semibold break-words">{r.units} unit(s) at {r.hospital}, {r.city}</p><p className="text-sm">Needed by {r.neededBy}. Status: {r.status}</p></div></div>
);
const emptyDonor = { group: '', city: '', name: '', phone: '' };
const emptyRequest = { group: '', units: '1', hospital: '', city: '', neededBy: '', contactName: '', contactPhone: '' };

export default function BloodPage() {
  const { user } = useAuth();
  const [data, setData] = useState<Data | null>(null);
  const [problem, setProblem] = useState('');
  const [busy, setBusy] = useState(false);
  const [donor, setDonor] = useState(emptyDonor);
  const [request, setRequest] = useState(emptyRequest);
  const [agreeD, setAgreeD] = useState(false);
  const [agreeR, setAgreeR] = useState(false);

  const call = useCallback(async (body: object) => {
    const r = await fetch('/api/blood', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${await auth.currentUser?.getIdToken()}` }, body: JSON.stringify(body) });
    const j = await r.json().catch(() => null);
    if (!r.ok || !j) throw new Error(j?.error || 'The blood network is not reachable. Contact your hospital blood bank.');
    return j;
  }, []);
  const refresh = useCallback(async () => {
    const d: Data = await call({ action: 'me' });
    setData(d);
    if (d.donor) setDonor({ group: d.donor.group, city: d.donor.city, name: d.donor.name, phone: d.donor.phone });
  }, [call]);
  useEffect(() => { if (user) refresh().catch((e) => setProblem(e.message)); }, [user, refresh]);

  const run = async (body: object, after?: () => void) => {
    setBusy(true); setProblem('');
    try { await call(body); after?.(); await refresh(); } catch (e) { setProblem((e as Error).message); }
    finally { setBusy(false); }
  };
  const input = <T extends object>(state: T, set: (s: T) => void, key: keyof T, label: string, type = 'text') =>
    <Field label={label} type={type} maxLength={120} value={String(state[key])} onChange={(e) => set({ ...state, [key]: e.target.value })} />;

  return (
    <Page title="Blood network">
      <Link to="/dashboard" className="p3-back">Back to dashboard</Link>
      <Scene kind="blood" />
      <p className="mb-4">In an emergency, contact the hospital blood bank and call <a className="underline" href="tel:112">112</a> or <a className="underline" href="tel:108">108</a> first. This network does not guarantee a donor. The blood bank decides who can donate and cross-matches all blood.</p>
      {problem && <p role="alert" className="mb-3">{problem}</p>}
      {!data && !problem && <p>Loading…</p>}
      {data && (
        <>
          <Card className="mb-4">
            <h2 className="font-semibold mb-2">Request blood</h2>
            <Group value={request.group} onChange={(group) => setRequest({ ...request, group })} />
            {request.group && <p className="text-sm mb-3">Red cell donors who can match: {donorsFor(request.group).join(', ')}</p>}
            {input(request, setRequest, 'units', 'Units needed (1 to 10)', 'number')}
            {input(request, setRequest, 'hospital', 'Hospital')}
            {input(request, setRequest, 'city', 'City')}
            {input(request, setRequest, 'neededBy', 'Needed by', 'date')}
            {input(request, setRequest, 'contactName', 'Contact name')}
            {input(request, setRequest, 'contactPhone', 'Contact phone', 'tel')}
            <label className="block text-sm mb-3"><input type="checkbox" checked={agreeR} onChange={(e) => setAgreeR(e.target.checked)} /> A reviewer may see these details, and a donor who offers to help may see them too</label>
            <Button variant="danger" disabled={busy || !agreeR} onClick={() => run({ action: 'createRequest', consent: true, ...request }, () => { setRequest(emptyRequest); setAgreeR(false); })}>Send for review</Button>
          </Card>

          <Card className="mb-4">
            <h2 className="font-semibold mb-2">Your requests</h2>
            {!data.mine.length && <p className="opacity-70">You have not made a request.</p>}
            {data.mine.map((r) => (
              <div key={r.id} className="border-t border-slate-400/30 py-3">
                <Info r={r} />
                {r.status === 'approved' && !r.offers?.length && <p className="text-sm">No donor has offered yet.</p>}
                {r.offers?.map((o) => <p key={o.id} className="text-sm">{o.name} ({o.group}): <a className="underline" href={`tel:${o.phone}`}>{o.phone}</a></p>)}
                {(r.status === 'pending' || r.status === 'approved') && <Button variant="quiet" disabled={busy} onClick={() => run({ action: 'closeRequest', id: r.id })}>Close request</Button>}
              </div>
            ))}
          </Card>

          <Card className="mb-4">
            <h2 className="font-semibold mb-2">{data.donor ? 'Your donor details' : 'Become a donor'}</h2>
            <Group value={donor.group} onChange={(group) => setDonor({ ...donor, group })} />
            {input(donor, setDonor, 'name', 'Name')}
            {input(donor, setDonor, 'city', 'City')}
            {input(donor, setDonor, 'phone', 'Phone', 'tel')}
            <label className="block text-sm mb-3"><input type="checkbox" checked={agreeD} onChange={(e) => setAgreeD(e.target.checked)} /> I agree to be shown matching requests. My name and phone are shared only for a request I accept.</label>
            <div className="flex flex-wrap gap-2">
              <Button disabled={busy || !agreeD} onClick={() => run({ action: 'saveDonor', consent: true, ...donor })}>Save donor details</Button>
              {data.donor && <Button variant="quiet" disabled={busy} onClick={() => run({ action: 'removeDonor' }, () => { setDonor(emptyDonor); setAgreeD(false); })}>Withdraw and delete my details</Button>}
            </div>
          </Card>

          {data.donor && (
            <Card className="mb-4">
              <h2 className="font-semibold mb-2">Requests you may be able to help</h2>
              {!data.matches.length && <p className="opacity-70">No matching approved requests in your city now.</p>}
              {data.matches.map((r) => (
                <div key={r.id} className="border-t border-slate-400/30 py-3">
                  <Info r={r} />
                  {r.offered ? (
                    <><p className="text-sm mb-2">Contact {r.contactName}: <a className="underline" href={`tel:${r.contactPhone}`}>{r.contactPhone}</a></p><Button variant="quiet" disabled={busy} onClick={() => run({ action: 'withdrawOffer', id: r.id })}>Withdraw my offer</Button></>
                  ) : (
                    <Button variant="danger" disabled={busy} onClick={() => { if (window.confirm('Share your name, phone and blood group with this requester?')) void run({ action: 'offer', consent: true, id: r.id }); }}>I can help, share my contact</Button>
                  )}
                </div>
              ))}
            </Card>
          )}

          {data.isReviewer && (
            <Card>
              <h2 className="font-semibold mb-2">Waiting for your review</h2>
              <p className="text-sm mb-2">Phone the contact and the hospital before you approve.</p>
              {!data.pending.length && <p className="opacity-70">Nothing is waiting.</p>}
              {data.pending.map((r) => (
                <div key={r.id} className="border-t border-slate-400/30 py-3">
                  <Info r={r} />
                  <p className="text-sm mb-2">{r.contactName}: <a className="underline" href={`tel:${r.contactPhone}`}>{r.contactPhone}</a></p>
                  <div className="flex gap-2"><Button disabled={busy} onClick={() => run({ action: 'review', id: r.id, decision: 'approved' })}>Approve</Button><Button variant="quiet" disabled={busy} onClick={() => run({ action: 'review', id: r.id, decision: 'rejected' })}>Reject</Button></div>
                </div>
              ))}
            </Card>
          )}
        </>
      )}
    </Page>
  );
}
