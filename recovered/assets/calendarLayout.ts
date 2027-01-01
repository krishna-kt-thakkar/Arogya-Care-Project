// Page measurements of the desk calendar, shared by the model and the camera.
import * as THREE from 'three';

export const LEAN = 0.34;
export const PW = 2.06, PH = 1.46, S0 = 0.1;
export const TW = 1236, TH = 876;
export const GRID = { x: 70, y: 300, w: 156.5, h: 104 };

export function layout(month?: string) {
  if (!month) return { first: 0, days: 31, title: '', year: '' };
  const [y, m] = month.split('-').map(Number);
  return { first: new Date(y, m - 1, 1).getDay(), days: new Date(y, m, 0).getDate(), title: new Date(y, m - 1, 1).toLocaleDateString('en-IN', { month: 'long' }), year: String(y) };
}

/** Texture position of a day's cell centre. A sixth week shares the first row, as printed pads do. */
export function cell(month: string, d: number): [number, number] {
  const i = layout(month).first + d - 1;
  return [GRID.x + (i % 7) * GRID.w + GRID.w / 2 + (i >= 35 ? 30 : 0), GRID.y + (Math.floor(i / 7) % 5) * GRID.h + GRID.h / 2 + (i >= 35 ? 24 : 0)];
}

/** Where the camera looks when focused: the month page, pulled towards the chosen date. */
export function pageFocus(month?: string, selected?: string): [number, number, number] {
  const at = new THREE.Vector3(0, -(S0 + PH / 2), 0.066).applyAxisAngle(new THREE.Vector3(1, 0, 0), -LEAN).add(new THREE.Vector3(0, 0.78, -0.15));
  at.multiplyScalar(0.86).add(new THREE.Vector3(-0.12, -0.3, 0));
  if (month && selected?.startsWith(month)) {
    const [x, y] = cell(month, Number(selected.slice(8)));
    at.x += (x / TW - 0.5) * PW * 0.25;
    at.y -= (y / TH - 0.5) * PH * 0.25;
  }
  return [at.x, at.y, at.z];
}
