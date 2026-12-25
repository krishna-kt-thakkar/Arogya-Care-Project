// Blood network. All shared data stays behind this route; browsers never read these collections directly.
import { canDonate, GROUPS } from './compat.js';

const PHONE = /^\+?\d{10,15}$/;
const text = (v, max = 80) => String(v ?? '').trim().slice(0, max);
const cityKey = (c) => text(c).toLowerCase().replace(/\s+/g, ' ');
const today = () => new Date(Date.now() + 5.5 * 3600000).toISOString().slice(0, 10); // India date
class Refuse extends Error { constructor(message, status = 400) { super(message); this.status = status; } }
const need = (ok, message, status) => { if (!ok) throw new Refuse(message, status); };
const rows = (snap) => snap.docs.map((d) => ({ ...d.data(), id: d.id }));

export function createBloodHandler({ getUser, getDb, limited, reviewers = () => String(process.env.BLOOD_REVIEWER_UIDS || '').split(',').map((s) => s.trim()).filter(Boolean) }) {
  const actions = {
    async me({ db, uid, isReviewer }) {
      const donor = (await db.collection('bloodDonors').doc(uid).get()).data() || null;
      const mine = rows(await db.collection('bloodRequests').where('requesterUid', '==', uid).get());
      for (const r of mine) r.offers = r.status === 'approved' ? rows(await db.collection('bloodRequests').doc(r.id).collection('offers').get()) : [];
      const matches = [];
      if (donor) {
        const open = rows(await db.collection('bloodRequests').where('status', '==', 'approved').limit(200).get());
        for (const r of open) {
          if (r.requesterUid === uid || r.cityKey !== donor.cityKey || r.neededBy < today() || !canDonate(donor.group, r.group)) continue;
          const offered = (await db.collection('bloodRequests').doc(r.id).collection('offers').doc(uid).get()).exists;
          const { requesterUid, contactName, contactPhone, ...safe } = r;
          // The requester's contact is shown only after the donor agrees to share their own.
          matches.push({ ...safe, offered, ...(offered ? { contactName, contactPhone } : {}) });
        }
      }
      const pending = isReviewer
        ? rows(await db.collection('bloodRequests').where('status', '==', 'pending').limit(100).get()).filter((r) => r.requesterUid !== uid)
        : [];
      return { donor, mine, matches, pending, isReviewer };
    },
    async saveDonor({ db, uid, body }) {
      const d = { group: body.group, city: text(body.city), name: text(body.name), phone: text(body.phone, 16).replace(/[\s-]/g, '') };
      need(body.consent === true, 'Your consent is required.');
      need(GROUPS.includes(d.group), 'Choose a blood group.');
      need(d.city && d.name && PHONE.test(d.phone), 'Enter name, city and a valid phone number.');
      const ref = db.collection('bloodDonors').doc(uid);
      const old = (await ref.get()).data();
      await ref.set({ ...d, cityKey: cityKey(d.city), offeredTo: old?.offeredTo || [], consentAt: new Date().toISOString() });
    },
    async removeDonor({ db, uid }) {
      const ref = db.collection('bloodDonors').doc(uid);
      for (const id of (await ref.get()).data()?.offeredTo || []) await db.collection('bloodRequests').doc(id).collection('offers').doc(uid).delete();
      await ref.delete();
    },
    async createRequest({ db, uid, body }) {
      const r = {
        group: body.group, units: Number(body.units), hospital: text(body.hospital, 120), city: text(body.city),
        neededBy: text(body.neededBy, 10), contactName: text(body.contactName), contactPhone: text(body.contactPhone, 16).replace(/[\s-]/g, ''),
      };
      need(body.consent === true, 'Your consent is required.');
      need(GROUPS.includes(r.group), 'Choose a blood group.');
      need(Number.isInteger(r.units) && r.units >= 1 && r.units <= 10, 'Units must be 1 to 10.');
      need(r.hospital && r.city && r.contactName && PHONE.test(r.contactPhone), 'Fill hospital, city, contact name and a valid phone number.');
      need(/^\d{4}-\d{2}-\d{2}$/.test(r.neededBy) && r.neededBy >= today(), 'Choose today or a later date.');
      const mine = rows(await db.collection('bloodRequests').where('requesterUid', '==', uid).get());
      need(mine.filter((x) => x.status === 'pending' || x.status === 'approved').length < 3, 'You already have 3 open requests. Close one first.');
      await db.collection('bloodRequests').add({ ...r, cityKey: cityKey(r.city), requesterUid: uid, status: 'pending', createdAt: new Date().toISOString() });
    },
    async review({ db, uid, body, isReviewer }) {
      need(isReviewer, 'Only an approved reviewer can do this.', 403);
      need(body.decision === 'approved' || body.decision === 'rejected', 'Unknown decision.');
      const ref = db.collection('bloodRequests').doc(text(body.id, 128) || '-');
      const r = (await ref.get()).data();
      need(r && r.status === 'pending', 'This request is no longer pending.', 409);
      need(r.requesterUid !== uid, 'You cannot review your own request.', 403);
      await ref.update({ status: body.decision, reviewedBy: uid, reviewedAt: new Date().toISOString() });
    },
    async closeRequest({ db, uid, body }) {
      const ref = db.collection('bloodRequests').doc(text(body.id, 128) || '-');
      need((await ref.get()).data()?.requesterUid === uid, 'Request not found.', 404);
      await ref.update({ status: 'closed' });
    },
    async offer({ db, uid, body }) {
      need(body.consent === true, 'Your consent is required.');
      const id = text(body.id, 128) || '-';
      const ref = db.collection('bloodRequests').doc(id);
      const dref = db.collection('bloodDonors').doc(uid);
      const r = (await ref.get()).data(), d = (await dref.get()).data();
      need(d, 'Register as a donor first.');
      need(r && r.status === 'approved' && r.neededBy >= today() && r.requesterUid !== uid, 'This request is not open.', 409);
      need(r.cityKey === d.cityKey && canDonate(d.group, r.group), 'Your details do not match this request.', 403);
      await ref.collection('offers').doc(uid).set({ name: d.name, phone: d.phone, group: d.group, at: new Date().toISOString() });
      await dref.set({ ...d, offeredTo: [...new Set([...(d.offeredTo || []), id])] });
    },
    async withdrawOffer({ db, uid, body }) {
      await db.collection('bloodRequests').doc(text(body.id, 128) || '-').collection('offers').doc(uid).delete();
    },
  };

  return async function handler(req, res) {
    if (req.method !== 'POST') return res.status(405).json({ error: 'POST only' });
    const user = await getUser(req);
    if (!user) return res.status(401).json({ error: 'Please sign in again.' });
    const body = req.body || {};
    if (!Object.hasOwn(actions, body.action)) return res.status(400).json({ error: 'Unknown action.' });
    const uid = user.localId;
    if (limited('blood:' + uid, 40)) return res.status(429).json({ error: 'Please wait a minute and try again.' });
    let db;
    try { db = getDb(); } catch { return res.status(503).json({ error: 'The blood network is not configured yet. For urgent blood, contact your hospital blood bank or call 112.' }); }
    try {
      const out = await actions[body.action]({ db, uid, body, isReviewer: reviewers().includes(uid) });
      return res.json(out ?? { ok: true });
    } catch (e) {
      if (e instanceof Refuse) return res.status(e.status).json({ error: e.message });
      console.error('blood', body.action, e?.code || e?.message);
      return res.status(500).json({ error: 'Something went wrong. Please try again.' });
    }
  };
}
