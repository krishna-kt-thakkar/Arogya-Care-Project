import { useEffect, useRef, useState } from 'react';
import maplibregl from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';

export type Place = { id: string; name: string; lat: number; lng: number };
const STYLE = 'https://tiles.openfreemap.org/styles/liberty'; // OpenStreetMap data, includes 3D buildings

export default function HospitalMap({ me, places, selected, onSelect }: { me: { lat: number; lng: number }; places: Place[]; selected: string; onSelect(id: string): void }) {
  const box = useRef<HTMLDivElement>(null);
  const map = useRef<maplibregl.Map | null>(null);
  const [failed, setFailed] = useState(false);
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  useEffect(() => {
    let m: maplibregl.Map;
    try {
      m = new maplibregl.Map({ container: box.current!, style: STYLE, center: [me.lng, me.lat], zoom: 14, pitch: 55, bearing: -15, cooperativeGestures: true });
    } catch { setFailed(true); return; }
    map.current = m;
    m.addControl(new maplibregl.NavigationControl({ visualizePitch: true }));
    m.on('error', () => { if (!m.isStyleLoaded()) setFailed(true); });
    m.on('load', () => setFailed(false));
    return () => { m.remove(); map.current = null; };
  }, [me.lat, me.lng]);

  useEffect(() => {
    const m = map.current;
    if (!m) return;
    const you = document.createElement('div'); you.className = 'p3-pin me'; you.title = 'Search point';
    const markers = [new maplibregl.Marker({ element: you }).setLngLat([me.lng, me.lat]).addTo(m)];
    for (const p of places) {
      const el = document.createElement('button'); el.className = 'p3-pin'; el.setAttribute('aria-label', p.name); el.onclick = () => onSelect(p.id);
      markers.push(new maplibregl.Marker({ element: el }).setLngLat([p.lng, p.lat]).addTo(m));
    }
    return () => markers.forEach((k) => k.remove());
  }, [places, me.lat, me.lng, onSelect]);

  useEffect(() => {
    const p = places.find((x) => x.id === selected);
    if (p && map.current) map.current[calm ? 'jumpTo' : 'flyTo']({ center: [p.lng, p.lat], zoom: 16 });
  }, [selected, places, calm]);

  return (
    <>
      {failed && <p role="alert" className="mb-2">The map could not load on this device. The list below still works.</p>}
      <div ref={box} className="p3-map" />
    </>
  );
}
