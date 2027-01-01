import { describe, expect, it } from 'vitest';
import { parseHospitals } from '../src/pages/hospitalData';

const me = { lat: 23.25, lng: 77.41 };
const node = (id: number, lat: number, tags: Record<string, string>) => ({ type: 'node', id, lat, lon: 77.41, tags });

describe('parseHospitals', () => {
  it('returns nothing for missing data', () => {
    expect(parseHospitals(null, me)).toEqual([]);
  });
  it('skips unnamed places and sorts by distance', () => {
    const result = parseHospitals({ elements: [node(1, 23.35, { name: 'Far' }), node(2, 23.26, { name: 'Near', phone: '123;456' }), node(3, 23.25, {})] }, me);
    expect(result.map((h) => h.name)).toEqual(['Near', 'Far']);
    expect(result[0].phone).toBe('123');
  });
});
