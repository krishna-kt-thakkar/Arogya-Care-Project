// Keeps each account's browser data separate on a shared device (separation, not encryption).
const KEEP = /^(arogya_theme|arogya_language|arogya_public_lang|language|arogya_owner|u:|firebase)/;
export function switchUserData(uid: string|null) {
  const owner = localStorage.getItem('arogya_owner');
  if (owner === uid) return;
  const live = Object.keys(localStorage).filter(k => !KEEP.test(k));
  if (owner) live.forEach(k => localStorage.setItem(`u:${owner}:${k}`, localStorage.getItem(k)!));
  live.forEach(k => localStorage.removeItem(k));
  if (!uid) { localStorage.removeItem('arogya_owner'); return; }
  const p = `u:${uid}:`;
  Object.keys(localStorage).filter(k => k.startsWith(p)).forEach(k => localStorage.setItem(k.slice(p.length), localStorage.getItem(k)!));
  localStorage.setItem('arogya_owner', uid);
}
