// Red cell ABO/Rh compatibility only. The blood bank must always cross-match.
export const GROUPS = ['O-', 'O+', 'A-', 'A+', 'B-', 'B+', 'AB-', 'AB+'];
export function canDonate(donor, recipient) {
  if (!GROUPS.includes(donor) || !GROUPS.includes(recipient)) return false;
  const d = donor.slice(0, -1), r = recipient.slice(0, -1);
  const abo = d === 'O' || [...d].every((x) => r.includes(x));
  return abo && (donor.endsWith('-') || recipient.endsWith('+'));
}
export const donorsFor = (recipient) => GROUPS.filter((d) => canDonate(d, recipient));
