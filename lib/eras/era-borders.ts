export interface EraBorderSnapshot {
  year: number;
  label: string;
  file: string;
  realms: number;
}

export interface EraBorderManifest {
  source: string;
  licence: string;
  note: string;
  snapshots: EraBorderSnapshot[];
}

export interface EraBorderFeatureProps {
  name: string;
  subject: string;
  precision: number;
}

export interface EraBorderCollection {
  type: 'FeatureCollection';
  year: number;
  label: string;
  source: string;
  note: string;
  features: Array<{
    type: 'Feature';
    properties: EraBorderFeatureProps;
    geometry: { type: 'Polygon'; coordinates: number[][][] } | { type: 'MultiPolygon'; coordinates: number[][][][] };
  }>;
}

export const ERA_BORDER_MANIFEST_URL = '/data/era-borders/manifest.json';

export const ERA_BORDER_NOTE =
  'Schematic historical realms, approximate at world scale. Frontiers are reconstructions, not a survey of every march.';

/** Closest dated snapshot to the year on the slider. Ties take the earlier year. */
export function nearestEraBorderSnapshot(
  year: number,
  snapshots: readonly EraBorderSnapshot[]
): EraBorderSnapshot | null {
  if (!Number.isFinite(year) || snapshots.length === 0) return null;
  let best = snapshots[0];
  let bestGap = Math.abs(best.year - year);
  for (let i = 1; i < snapshots.length; i += 1) {
    const snap = snapshots[i];
    const gap = Math.abs(snap.year - year);
    if (gap < bestGap || (gap === bestGap && snap.year < best.year)) {
      best = snap;
      bestGap = gap;
    }
  }
  return best;
}

const REALM_FILLS = [
  '#1e3a5f',
  '#991b1b',
  '#0f766e',
  '#b45309',
  '#6d28d9',
  '#3f6212',
  '#9a3412',
  '#0369a1',
  '#44403c',
  '#854d0e',
];

export function eraRealmFill(subject: string): string {
  let h = 2166136261;
  for (let i = 0; i < subject.length; i += 1) {
    h ^= subject.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return REALM_FILLS[Math.abs(h) % REALM_FILLS.length];
}
