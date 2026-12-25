import { cert, getApps, initializeApp } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';
import { getUser, limited } from './_lib/auth.js';
import { createBloodHandler } from './_lib/bloodHandler.js';

function getDb() {
  if (!getApps().length) initializeApp({ credential: cert(JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT)) });
  return getFirestore();
}
export default createBloodHandler({ getUser, getDb, limited });
