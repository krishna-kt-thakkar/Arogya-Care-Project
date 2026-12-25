// Verifies the Firebase ID token. The web API key is public by design; it is not a secret.
export async function getUser(req) {
  const idToken = String(req.headers.authorization || '').replace(/^Bearer /, '');
  if (!idToken) return null;
  try {
    const r = await fetch(`https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${process.env.VITE_FIREBASE_API_KEY}`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ idToken }),
    });
    const u = r.ok && (await r.json()).users?.[0];
    return u && (u.emailVerified || u.phoneNumber) ? u : null;
  } catch { return null; }
}

const hits = new Map(); // per server instance only
export function limited(key, max, ms = 60000) {
  const recent = (hits.get(key) || []).filter((t) => Date.now() - t < ms);
  if (recent.length >= max) return true;
  hits.set(key, [...recent, Date.now()]);
  return false;
}
