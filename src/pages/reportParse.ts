export type Test = { name: string; value: string; unit: string; low: string; high: string };

const SKIP = /\b(age|date|phone|mobile|patient|sample|reg|registration|page|bill|invoice|address|collected|reported|received|ref(erred)? by|dr|uhid|pin)\b/i;
const NUM = String.raw`\d+(?:\.\d+)?`;

/** Reads "name value unit range" lines. Ranges come only from the report; none are built in. */
export function parseReport(text: string): Test[] {
  const out: Test[] = [];
  for (const raw of text.split(/\n/)) {
    const line = raw.replace(/(\d),(?=\d{2,3}\b)/g, '$1').replace(/[|]/g, ' ').replace(/\s+/g, ' ').trim();
    const m = line.match(new RegExp(String.raw`^((?:25[- ]?)?[A-Za-z][A-Za-z0-9 ()\/.,%+-]*?)\s*[:=]?\s+([<>]?${NUM})(?:\s+|$)(.*)$`));
    if (!m) continue;
    const name = m[1].replace(/\s+(H|L|HIGH|LOW|\*)$/, '').replace(/[\s.:-]+$/, '');
    if (name.length < 2 || SKIP.test(name)) continue;
    let rest = m[3].replace(/^(H|L|HIGH|LOW|\*)(\s+|$)/i, '');
    let low = '', high = '';
    const both = rest.match(new RegExp(String.raw`[([]?\s*(${NUM})\s*(?:-|–|—|to)\s*(${NUM})\s*[)\]]?`, 'i'));
    const one = rest.match(new RegExp(String.raw`[([]?\s*(<=?|>=?|up ?to)\s*(${NUM})\s*[)\]]?`, 'i'));
    if (both) { low = both[1]; high = both[2]; rest = rest.replace(both[0], ' '); }
    else if (one) { if (one[1].startsWith('>')) low = one[2]; else high = one[2]; rest = rest.replace(one[0], ' '); }
    const unit = rest.trim().split(' ')[0] || '';
    if (!unit && !low && !high) continue; // a bare number is too often not a test
    out.push({ name, value: m[2], unit: unit.slice(0, 20), low, high });
  }
  return out.slice(0, 60);
}

export type Position = 'below' | 'above' | 'within' | 'unknown';
export function position(t: Test): Position {
  const n = (s: string) => (s.trim() === '' ? NaN : Number(s));
  const v = n(t.value), lo = n(t.low), hi = n(t.high);
  if (Number.isNaN(v) || (Number.isNaN(lo) && Number.isNaN(hi))) return 'unknown';
  if (v < lo) return 'below';
  if (v > hi) return 'above';
  return 'within';
}

// General descriptions only. A doctor must review this list before real patients use it.
const ABOUT: [RegExp, string][] = [
  [/h(a)?emoglobin|\bhb\b/i, 'the protein in red blood cells that carries oxygen'],
  [/hba1c|glycated/i, 'average blood sugar over roughly the last two to three months'],
  [/glucose|sugar|\bfbs\b|\bppbs\b/i, 'the amount of sugar in the blood at the time of the test'],
  [/\bwbc\b|leu[ck]ocyte/i, 'white blood cells, which are part of the immune system'],
  [/\brbc\b|erythrocyte count/i, 'the number of red blood cells'],
  [/platelet/i, 'cells that help blood clot'],
  [/creatinine/i, 'a waste product that the kidneys remove, used to check kidney function'],
  [/\burea\b|\bbun\b/i, 'a waste product from protein, removed by the kidneys'],
  [/\btsh\b/i, 'a hormone that tells the thyroid how hard to work'],
  [/\bldl\b/i, 'a type of cholesterol that can build up in blood vessels'],
  [/\bhdl\b/i, 'a type of cholesterol that helps carry cholesterol away'],
  [/triglyceride/i, 'a type of fat in the blood'],
  [/cholesterol/i, 'a fat-like substance in the blood'],
  [/bilirubin/i, 'a pigment from old red cells, processed by the liver'],
  [/\b(sgpt|alt|sgot|ast)\b/i, 'an enzyme used to check the liver'],
  [/vitamin ?d/i, 'a vitamin involved in bone health'],
  [/b ?12/i, 'a vitamin needed for nerves and blood cells'],
];
export const about = (name: string) => ABOUT.find(([r]) => r.test(name))?.[1] || '';

export function explain(t: Test) {
  const what = about(t.name);
  const range = t.low && t.high ? `${t.low} to ${t.high}` : t.high ? `up to ${t.high}` : `from ${t.low}`;
  const where = { below: `is below the range printed on your report (${range})`, above: `is above the range printed on your report (${range})`, within: `is inside the range printed on your report (${range})`, unknown: 'cannot be compared, because no usable range was confirmed' }[position(t)];
  return `${what ? `This measures ${what}. ` : ''}Your value ${t.value} ${t.unit} ${where}.`;
}
