export type Hospital = { id: string; name: string; type: string; lat: number; lng: number; distance: number; address: string; phone: string; hours: string; emergency: boolean };

export const overpassQuery = (lat: number, lng: number, metres: number) =>
  `[out:json][timeout:25];(nwr["amenity"="hospital"](around:${metres},${lat},${lng});nwr["amenity"="clinic"](around:${metres},${lat},${lng}););out center tags 200;`;

export function distanceKm(a: { lat: number; lng: number }, b: { lat: number; lng: number }) {
  const rad = Math.PI / 180;
  const h = Math.sin(((b.lat - a.lat) * rad) / 2) ** 2 + Math.cos(a.lat * rad) * Math.cos(b.lat * rad) * Math.sin(((b.lng - a.lng) * rad) / 2) ** 2;
  return 12742 * Math.asin(Math.sqrt(h));
}

/** Only what OpenStreetMap really says. Unnamed or unplaced entries are dropped; nothing is filled in. */
type OsmElement = { type?: string; id?: number; lat?: number; lon?: number; center?: { lat?: number; lon?: number }; tags?: Record<string, string> };

export function parseHospitals(data: { elements?: OsmElement[] } | null | undefined, me: { lat: number; lng: number }): Hospital[] {
  return (data?.elements || []).flatMap((e: OsmElement) => {
    const tags = e.tags || ({} as Record<string, string>), lat = e.lat ?? e.center?.lat, lng = e.lon ?? e.center?.lon;
    if (!tags.name || typeof lat !== 'number' || typeof lng !== 'number') return [];
    return [{
      id: `${e.type}/${e.id}`, name: tags.name, type: tags.amenity, lat, lng, distance: distanceKm(me, { lat, lng }),
      address: tags['addr:full'] || [tags['addr:housenumber'], tags['addr:street'], tags['addr:suburb'], tags['addr:city'], tags['addr:postcode']].filter(Boolean).join(', '),
      phone: String(tags.phone || tags['contact:phone'] || '').split(';')[0].trim(), hours: tags.opening_hours || '', emergency: tags.emergency === 'yes',
    }];
  }).sort((a: Hospital, b: Hospital) => a.distance - b.distance);
}
