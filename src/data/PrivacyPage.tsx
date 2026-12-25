import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button, Card, Field, Modal, Page } from '../ui';
import { deleteAccount, exportAllData, SignInAgainError } from './account';
import { EmergencyLine, useConsent } from './consent';
import { useAuth } from '../contexts/AuthContext';

export default function PrivacyPage() {
  const { logout } = useAuth();
  const { consent, loading, give, withdraw } = useConsent();
  const [note, setNote] = useState('');
  const [busy, setBusy] = useState(false);
  const [open, setOpen] = useState(false);
  const [word, setWord] = useState('');

  const run = async (f: () => Promise<unknown>, done: string, failed: string) => {
    setBusy(true); setNote('');
    try { await f(); setNote(done); }
    catch (e) {
      setNote(e instanceof SignInAgainError ? 'For your safety, sign out, sign in again, then delete within a few minutes. Nothing was deleted.' : failed);
    }
    setBusy(false);
  };
  const download = async () => {
    const url = URL.createObjectURL(await exportAllData());
    const a = document.createElement('a');
    a.href = url; a.download = `aarogyacare-data-${new Date().toLocaleDateString('en-CA')}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 10_000);
  };
  const remove = async () => {
    setOpen(false); setWord('');
    await run(async () => { await deleteAccount(); window.location.assign('/'); }, 'Account deleted.',
      'Deletion did not finish. Some records may remain. Try again.');
  };

  return (
    <Page title="Privacy and your data">
      <p className="mb-4"><Link className="underline" to="/dashboard">Back to dashboard</Link></p>
      <Card className="mb-5">
        <h2 className="font-semibold mb-2">Permission</h2>
        {loading ? <p>Checking…</p> : consent ? <>
          <p className="mb-3 text-sm">You allow AarogyaCare to store your health data. AI coach sharing is <b>{consent.aiSharing ? 'on' : 'off'}</b>.</p>
          <div className="flex flex-wrap gap-3">
            <Button disabled={busy} onClick={() => run(() => give(!consent.aiSharing), 'Saved.', 'Not saved. Try again.')}>{consent.aiSharing ? 'Turn AI sharing off' : 'Turn AI sharing on'}</Button>
            <Button variant="quiet" disabled={busy} onClick={() => run(withdraw, 'Permission withdrawn. New device data will be refused. Saved records stay until you delete them.', 'Not saved. Try again.')}>Withdraw permission</Button>
          </div>
        </> : <p className="text-sm">You have not given permission, or you withdrew it. <Link className="underline" to="/dashboard">Review and agree</Link></p>}
      </Card>
      <Card className="mb-5">
        <h2 className="font-semibold mb-2">Download</h2>
        <p className="text-sm mb-3">A JSON file with your account details and records.</p>
        <Button disabled={busy} onClick={() => run(download, 'Download started.', 'Could not read all your data, so no file was made. Try again.')}>Download my data</Button>
      </Card>
      <Card>
        <h2 className="font-semibold mb-2">Delete account</h2>
        <p className="text-sm mb-3">Removes your records and sign-in account. This cannot be undone. Download first if you want a copy.</p>
        <div className="flex flex-wrap gap-3">
          <Button variant="quiet" disabled={busy} onClick={() => setOpen(true)}>Delete my account</Button>
          <Button variant="quiet" disabled={busy} onClick={() => logout()}>Sign out</Button>
        </div>
      </Card>
      <p role="status" className="my-4">{busy ? 'Working…' : note}</p>
      <EmergencyLine />
      <Modal open={open} title="Delete everything?" onClose={() => { setOpen(false); setWord(''); }}>
        <Field label="Type DELETE to confirm" value={word} onChange={e => setWord(e.target.value)} autoComplete="off" />
        <Button disabled={word !== 'DELETE'} onClick={remove}>Delete permanently</Button>
      </Modal>
    </Page>
  );
}
