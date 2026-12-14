import type { MapLeg } from './mapKinds';
import { pathTitle } from './mapKinds';
export function renderMapRecordPage(legs: readonly MapLeg[]) {
  const rows = legs.map((l) => `<li>${pathTitle(l.pathName)} — ${l.label} — ${l.state}</li>`).join('');
  return `<!doctype html><html><body style="background:#5E0509;color:#F4F0ED;font-family:sans-serif;padding:16px"><h1>Map fold</h1><ul>${rows}</ul></body></html>`;
}
