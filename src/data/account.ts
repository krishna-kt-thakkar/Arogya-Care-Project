// Download everything, or delete everything including the sign-in account.
import { deleteUser } from 'firebase/auth';
import { collection, doc, getDocs, writeBatch, deleteDoc } from 'firebase/firestore';
import { auth, db } from '../backend/firebase';
import { ALL_COLLECTIONS } from './collections';

// Same keys src/utils/userData.ts treats as app settings, not personal records.
const SETTINGS = /^(arogya_theme|arogya_language|arogya_public_lang|language|arogya_owner|u:|firebase)/;

const plain = (v: unknown): unknown => {
  if (Array.isArray(v)) return v.map(plain);
  if (v && typeof v === 'object') {
    const t = v as { toDate?: () => Date };
    if (typeof t.toDate === 'function') return t.toDate().toISOString();
    return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, plain(x)]));
  }
  return v;
};

/** Old pages still keep some records in this browser; include and erase those too. */
const browserKeys = (uid: string) => Object.keys(localStorage).filter(k => !SETTINGS.test(k) || k.startsWith(`u:${uid}:`));

export async function exportAllData(): Promise<Blob> {
  const u = auth.currentUser;
  if (!u) throw new Error('Not signed in');
  const records: Record<string, unknown[]> = {};
  // Any failed read throws, so a partial file is never presented as complete.
  for (const name of [...ALL_COLLECTIONS, 'consents']) {
    const s = await getDocs(collection(db, 'users', u.uid, name));
    if (!s.empty) records[name] = s.docs.map(d => ({ id: d.id, ...(plain(d.data()) as object) }));
  }
  const thisBrowser = Object.fromEntries(browserKeys(u.uid).map(k => [k, localStorage.getItem(k)]));
  const out = {
    exportedAt: new Date().toISOString(),
    account: { id: u.uid, name: u.displayName, email: u.email, phone: u.phoneNumber, createdAt: u.metadata.creationTime },
    records, thisBrowser,
  };
  return new Blob([JSON.stringify(out, null, 2)], { type: 'application/json' });
}

export class SignInAgainError extends Error {}

export async function deleteAccount(): Promise<void> {
  const u = auth.currentUser;
  if (!u) throw new Error('Not signed in');
  // Firebase refuses to delete an old session. Check first, so data is not removed and the account left behind.
  const { authTime } = await u.getIdTokenResult(true);
  if (Date.now() - Date.parse(authTime) > 4 * 60_000) throw new SignInAgainError();

  // Consent goes first: the rules then refuse new wearable data from a phone that is still syncing.
  await deleteDoc(doc(db, 'users', u.uid, 'consents', 'current'));
  for (const name of [...ALL_COLLECTIONS, 'consents']) {
    const s = await getDocs(collection(db, 'users', u.uid, name));
    for (let i = 0; i < s.docs.length; i += 400) {
      const batch = writeBatch(db);
      s.docs.slice(i, i + 400).forEach(d => batch.delete(d.ref));
      await batch.commit();
    }
  }
  const keys = browserKeys(u.uid);
  await deleteUser(u);
  [...keys, 'arogya_owner'].forEach(k => localStorage.removeItem(k));
}
