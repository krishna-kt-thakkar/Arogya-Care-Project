import { lazy, Suspense, useCallback, useEffect, useRef, useState, Component, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Button, Card, Field, Page, Scene } from '../ui';
import { parseHospitals, overpassQuery, type Hospital } from './hospitalData';
import './part3.css';

const HospitalMap = lazy(() => import('./HospitalMap'));
const SERVERS = ['https://overpass-api.de/api/interpreter', 'https://overpass.private.coffee/api/interpreter'];
type Point = { lat: number; lng: number };
type Area = Point & { label: string };

class MapGuard extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() { return this.state.failed ? <p role="alert">The map could not load. The list below still works.</p> : this.props.children; }
}

export default function NearbyHospitalsPage() {
  const [me, setMe] = useState<Point | null>(null);
  const [from, setFrom] = useState('');
  const [list, setList] = useState<Hospital[]>([]);
  const [km, setKm] = useState(5);
  const [state, setState] = useState<'idle' | 'locating' | 'loading' | 'done' | 'error'>('idle');
  const [problem, setProblem] = useState('');
  const [selected, setSelected] = useState('');
  const [emergencyOnly, setEmergencyOnly] = useState(false);
  const [text, setText] = useState('');
  const [areas, setAreas] = useState<Area[] | null>(null);
  const [retry, setRetry] = useState(0);
  const job = useRef<AbortController | null>(null);
  const lastSearch = useRef(0);
  const select = useCallback((id: string) => setSelected(id), []);

  const locate = () => {
    setProblem(''); setState('locating');
    const fail = () => { setState('error'); setProblem('Your location is not available. Type your area below instead.'); };
    if (!navigator.geolocation) return fail();
    navigator.geolocation.getCurrentPosition((p) => { setFrom('your location'); setMe({ lat: p.coords.latitude, lng: p.coords.longitude }); setRetry((n) => n + 1); },
      fail, { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 });
  };

  useEffect(() => {
    if (!me) return;
    job.current?.abort();
    const ctl = new AbortController(); job.current = ctl;
    const timer = setTimeout(() => ctl.abort('timeout'), 30000);
    setState('loading'); setList([]); setSelected(''); setProblem('');
    (async () => {
      for (const url of SERVERS) {
        try {
          const r = await fetch(url, { method: 'POST', body: new URLSearchParams({ data: overpassQuery(me.lat, me.lng, km * 1000) }), signal: ctl.signal });
          if (!r.ok) continue;
          const found = parseHospitals(await r.json(), me);
          if (job.current === ctl) { setList(found); setState('done'); }
          return;
        } catch { if (ctl.signal.aborted) break; }
      }
      if (job.current === ctl) { setState('error'); setProblem('OpenStreetMap could not be reached. Try again, or call 112 or 108.'); }
    })().finally(() => clearTimeout(timer));
    return () => { job.current = null; ctl.abort(); clearTimeout(timer); };
  }, [me, km, retry]);

  // Nominatim usage policy: search only when asked, at most once a second.
  const findArea = async () => {
    if (!text.trim() || Date.now() - lastSearch.current < 1100) return;
    lastSearch.current = Date.now(); setProblem(''); setAreas(null);
    try {
      const r = await fetch(`https://nominatim.openstreetmap.org/search?format=jsonv2&countrycodes=in&limit=5&q=${encodeURIComponent(text.trim())}`);
      if (!r.ok) throw new Error();
      setAreas((await r.json()).map((a: { display_name: string; lat: string; lon: string }) => ({ label: a.display_name, lat: Number(a.lat), lng: Number(a.lon) })));
    } catch { setProblem('Area search failed. Try again.'); }
  };

  const shown = emergencyOnly ? list.filter((h) => h.emergency) : list;
  return (
    <Page title="Nearby hospitals">
      <Link to="/dashboard" className="p3-back">Back to dashboard</Link>
      <div className="flex flex-wrap gap-3 mb-4"><a className="p3-call" href="tel:108">Ambulance 108</a><a className="p3-call" href="tel:112">Emergency 112</a></div>
      {!me && <Scene kind="hospital" />}
      <Card className="mb-4">
        <p className="text-sm mb-3">Your search point is sent to OpenStreetMap services to find places and draw the map.</p>
        <Button onClick={locate} disabled={state === 'locating'}>{state === 'locating' ? 'Finding you…' : 'Use my location'}</Button>
        <div className="mt-4">
          <Field label="Or type an area, town or PIN code" value={text} onChange={(e) => setText(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && findArea()} />
          <Button variant="quiet" onClick={findArea}>Search area</Button>
        </div>
        {areas && !areas.length && <p className="mt-2 text-sm">No area found. Check the spelling.</p>}
        {areas?.map((a) => <button key={a.label} className="block text-left underline text-sm mt-2" onClick={() => { setMe({ lat: a.lat, lng: a.lng }); setFrom(a.label.split(',')[0]); setAreas(null); setRetry((n) => n + 1); }}>{a.label}</button>)}
      </Card>
      {problem && <p role="alert" className="mb-3">{problem}</p>}
      {me && (
        <>
          <div className="flex flex-wrap items-end gap-4 mb-3 text-sm">
            <label>Search radius<select className="p3-select" value={km} onChange={(e) => setKm(Number(e.target.value))}>{[2, 5, 10, 25].map((n) => <option key={n} value={n}>{n} km</option>)}</select></label>
            <label className="mb-5"><input type="checkbox" checked={emergencyOnly} onChange={(e) => setEmergencyOnly(e.target.checked)} /> Only places tagged with emergency care</label>
            <Button variant="quiet" className="mb-3" onClick={() => setRetry((n) => n + 1)} disabled={state === 'loading'}>Search again</Button>
          </div>
          <MapGuard><Suspense fallback={<div className="p3-map grid place-items-center">Loading map…</div>}><HospitalMap me={me} places={shown} selected={selected} onSelect={select} /></Suspense></MapGuard>
          <p role="status" className="my-3">{state === 'loading' ? 'Searching OpenStreetMap…' : state === 'done' ? `${shown.length} place(s) within ${km} km of ${from}. Distances are straight-line.` : ''}</p>
          {state === 'done' && !shown.length && <p className="mb-3">OpenStreetMap lists none here. That does not mean there are none. Try a larger radius, or call 108.</p>}
          <div className="space-y-3">
            {shown.map((h) => (
              <Card key={h.id} className={h.id === selected ? 'ring-2 ring-teal-700' : ''}>
                <h2 className="font-semibold break-words">{h.name}</h2>
                <p className="text-sm">{h.type === 'hospital' ? 'Hospital' : 'Clinic'}, {h.distance.toFixed(1)} km{h.emergency ? ', emergency care listed' : ''}</p>
                {h.address && <p className="text-sm">{h.address}</p>}
                {h.hours && <p className="text-sm">Hours listed: {h.hours}</p>}
                <div className="flex flex-wrap gap-4 text-sm mt-2">
                  <button className="underline" onClick={() => setSelected(h.id)}>Show on map</button>
                  {h.phone ? <a className="underline" href={`tel:${h.phone}`}>Call {h.phone}</a> : <span>No phone listed</span>}
                  <a className="underline" target="_blank" rel="noreferrer" href={`https://www.openstreetmap.org/directions?from=${me.lat},${me.lng}&to=${h.lat},${h.lng}`}>Directions</a>
                </div>
              </Card>
            ))}
          </div>
        </>
      )}
      <p className="text-sm mt-6">Hospital data © <a className="underline" href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">OpenStreetMap contributors</a> (ODbL). Map tiles by OpenFreeMap. Entries may be incomplete or out of date; phone ahead.</p>
    </Page>
  );
}
