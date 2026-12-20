/**
 * Rebuilds public/data/era-borders from André Ourednik’s historical-basemaps
 * GeoJSON snapshots (GPL-3.0). Coarse world-scale polygons only.
 *
 *   node scripts/build-era-borders.mjs [--refresh]
 *
 * Raw downloads are cached in scripts/.cache/era-border-src.
 */
import * as turf from '@turf/turf';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const CACHE = path.join(ROOT, 'scripts/.cache/era-border-src');
const OUT = path.join(ROOT, 'public/data/era-borders');
const REFRESH = process.argv.includes('--refresh');
const RAW =
  'https://raw.githubusercontent.com/aourednik/historical-basemaps/master/geojson';

/** Snapshots chosen so each of the twelve era chapters has a nearby dated state. */
const SNAPSHOTS = [
  { year: -2000, file: 'world_bc2000.geojson' },
  { year: -1500, file: 'world_bc1500.geojson' },
  { year: -1000, file: 'world_bc1000.geojson' },
  { year: -500, file: 'world_bc500.geojson' },
  { year: -323, file: 'world_bc323.geojson' },
  { year: -100, file: 'world_bc100.geojson' },
  { year: 100, file: 'world_100.geojson' },
  { year: 400, file: 'world_400.geojson' },
  { year: 600, file: 'world_600.geojson' },
  { year: 800, file: 'world_800.geojson' },
  { year: 1000, file: 'world_1000.geojson' },
  { year: 1200, file: 'world_1200.geojson' },
  { year: 1400, file: 'world_1400.geojson' },
  { year: 1492, file: 'world_1492.geojson' },
  { year: 1600, file: 'world_1600.geojson' },
  { year: 1700, file: 'world_1700.geojson' },
  { year: 1800, file: 'world_1800.geojson' },
  { year: 1880, file: 'world_1880.geojson' },
  { year: 1900, file: 'world_1900.geojson' },
  { year: 1960, file: 'world_1960.geojson' },
  { year: 1994, file: 'world_1994.geojson' },
  { year: 2010, file: 'world_2010.geojson' },
];

const SOURCE =
  'Historical boundaries of world countries and cultural regions: André Ourednik and contributors, historical-basemaps (GPL-3.0), https://github.com/aourednik/historical-basemaps';

fs.mkdirSync(CACHE, { recursive: true });
fs.mkdirSync(OUT, { recursive: true });

function yearLabel(year) {
  if (year < 0) return `${Math.abs(year)} BCE`;
  return `${year} CE`;
}

function outName(year) {
  return year < 0 ? `bc${Math.abs(year)}.json` : `${year}.json`;
}

async function download(file) {
  const dest = path.join(CACHE, file);
  if (!REFRESH && fs.existsSync(dest) && fs.statSync(dest).size > 1000) return dest;
  const url = `${RAW}/${file}`;
  const res = await fetch(url, { headers: { 'User-Agent': 'WorldwarpediaAtlas/1.0 (research; contact: local)' } });
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  const buf = Buffer.from(await res.arrayBuffer());
  fs.writeFileSync(dest, buf);
  return dest;
}

function roundCoord(n) {
  return Math.round(n * 1000) / 1000;
}

function roundRing(ring) {
  const out = [];
  for (const pt of ring) {
    if (!Array.isArray(pt) || pt.length < 2) continue;
    const next = [roundCoord(pt[0]), roundCoord(pt[1])];
    const prev = out[out.length - 1];
    if (prev && prev[0] === next[0] && prev[1] === next[1]) continue;
    out.push(next);
  }
  if (out.length >= 4) {
    const first = out[0];
    const last = out[out.length - 1];
    if (first[0] !== last[0] || first[1] !== last[1]) out.push([first[0], first[1]]);
  }
  return out;
}

function roundGeometry(geom) {
  if (!geom) return null;
  if (geom.type === 'Polygon') {
    const rings = geom.coordinates.map(roundRing).filter((r) => r.length >= 4);
    return rings.length ? { type: 'Polygon', coordinates: rings } : null;
  }
  if (geom.type === 'MultiPolygon') {
    const polys = geom.coordinates
      .map((poly) => poly.map(roundRing).filter((r) => r.length >= 4))
      .filter((poly) => poly.length > 0);
    return polys.length ? { type: 'MultiPolygon', coordinates: polys } : null;
  }
  return null;
}

function simplifyFeature(feature) {
  const name = feature?.properties?.NAME || feature?.properties?.SUBJECTO;
  if (!name || !feature.geometry) return null;
  let simplified;
  try {
    simplified = turf.simplify(feature, { tolerance: 0.08, highQuality: false, mutate: false });
  } catch {
    simplified = feature;
  }
  const geometry = roundGeometry(simplified.geometry);
  if (!geometry) return null;
  try {
    const area = turf.area({ type: 'Feature', properties: {}, geometry });
    if (area < 800_000_000) return null; // drop specks under 800 km²
  } catch {
    return null;
  }
  const precision = feature.properties?.BORDERPRECISION;
  return {
    type: 'Feature',
    properties: {
      name: String(name),
      subject: feature.properties?.SUBJECTO ? String(feature.properties.SUBJECTO) : String(name),
      precision: typeof precision === 'number' ? precision : 1,
    },
    geometry,
  };
}

function buildSnapshot(year, raw) {
  const features = [];
  for (const feature of raw.features || []) {
    const next = simplifyFeature(feature);
    if (next) features.push(next);
  }
  return {
    type: 'FeatureCollection',
    year,
    label: yearLabel(year),
    source: SOURCE,
    note: 'Schematic historical realms, approximate at world scale. Frontiers are reconstructions, not a survey of every march.',
    features,
  };
}

const manifest = {
  source: SOURCE,
  licence: 'GPL-3.0',
  note: 'Schematic historical realms, approximate at world scale. The map uses the dated snapshot closest to the year on the slider.',
  snapshots: [],
};

for (const snap of SNAPSHOTS) {
  const cached = await download(snap.file);
  const raw = JSON.parse(fs.readFileSync(cached, 'utf8'));
  const built = buildSnapshot(snap.year, raw);
  const file = outName(snap.year);
  fs.writeFileSync(path.join(OUT, file), JSON.stringify(built));
  manifest.snapshots.push({
    year: snap.year,
    label: yearLabel(snap.year),
    file: `/data/era-borders/${file}`,
    realms: built.features.length,
  });
  console.log(`${yearLabel(snap.year).padEnd(10)} ${built.features.length} realms  ${(fs.statSync(path.join(OUT, file)).size / 1024).toFixed(0)} KB`);
}

fs.writeFileSync(path.join(OUT, 'manifest.json'), JSON.stringify(manifest, null, 2) + '\n');
fs.writeFileSync(
  path.join(OUT, 'SOURCE.txt'),
  [
    SOURCE,
    'Licence: GNU General Public License v3.0',
    'https://github.com/aourednik/historical-basemaps/blob/master/LICENSE',
    'Polygons simplified for world-scale display. Boundaries remain approximate.',
    '',
  ].join('\n')
);
console.log(`wrote ${manifest.snapshots.length} snapshots to ${OUT}`);
