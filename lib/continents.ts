import type { CampaignEventLink } from '@/lib/data/campaign-events';
import type { Front } from '@/lib/data/events-1938-1940';
import type { EraFront, EraLine, EraLink } from '@/lib/eras/types';
import { REGION_BY_ID, type Region } from '@/lib/regions';

export type LatLng = [number, number];
export type MapBounds = [[number, number], [number, number]];

const EUROPE_FRONTS = new Set<EraFront>([
  'british_isles',
  'iberia',
  'france_and_low_countries',
  'italy',
  'german_lands',
  'danube',
  'balkans',
  'greece_and_aegean',
  'scandinavia',
  'baltic',
  'eastern_europe',
  'pontic_steppe',
  'mediterranean',
  'north_sea',
  'black_sea',
]);

const ASIA_FRONTS = new Set<EraFront>(['asia', 'anatolia_and_levant']);
const AFRICA_FRONTS = new Set<EraFront>(['africa', 'maghreb']);

/** Continent chips on global search. Oceania is added from stored coordinates, not from a front name. */
export type SearchContinent = 'europe' | 'asia' | 'africa' | 'americas' | 'oceania';

const WW2_EUROPE_FRONTS = new Set<Front>([
  'western',
  'eastern',
  'balkans',
  'mediterranean',
  'home',
  'arctic',
  'atlantic',
]);
const WW2_ASIA_FRONTS = new Set<Front>(['middle_east', 'china', 'china_burma_india', 'pacific']);
const WW2_AFRICA_FRONTS = new Set<Front>(['east_africa']);

function pushContinent(out: SearchContinent[], seen: Set<SearchContinent>, id: SearchContinent) {
  if (seen.has(id)) return;
  seen.add(id);
  out.push(id);
}

/** Continents named by an era card’s fronts. Politics adds none. */
export function continentsForEraFronts(fronts: readonly EraFront[]): SearchContinent[] {
  const out: SearchContinent[] = [];
  const seen = new Set<SearchContinent>();
  for (const front of fronts) {
    if (EUROPE_FRONTS.has(front)) pushContinent(out, seen, 'europe');
    else if (ASIA_FRONTS.has(front)) pushContinent(out, seen, 'asia');
    else if (AFRICA_FRONTS.has(front)) pushContinent(out, seen, 'africa');
    else if (front === 'americas') pushContinent(out, seen, 'americas');
  }
  return out;
}

/** Continents named by a Second World War card’s fronts. The Pacific front also counts as Oceania. */
export function continentsForWw2Fronts(fronts: readonly Front[]): SearchContinent[] {
  const out: SearchContinent[] = [];
  const seen = new Set<SearchContinent>();
  for (const front of fronts) {
    if (WW2_EUROPE_FRONTS.has(front)) pushContinent(out, seen, 'europe');
    if (WW2_ASIA_FRONTS.has(front)) pushContinent(out, seen, 'asia');
    if (front === 'pacific') pushContinent(out, seen, 'oceania');
    if (WW2_AFRICA_FRONTS.has(front)) pushContinent(out, seen, 'africa');
    if (front === 'americas') pushContinent(out, seen, 'americas');
  }
  return out;
}

/**
 * Australasia, Melanesia and Micronesia, read off stored coordinates.
 * Java and the Philippines sit west of 130°E. Japan, including Iwo Jima, sits west of 155°E.
 * The Gilberts and Marshalls sit east of 155°E.
 */
export function isOceaniaPoint(lat: number, lng: number): boolean {
  if (lat <= 0 && lng >= 130 && lng <= 180) return true;
  if (lat > 0 && lat < 25 && lng >= 155 && lng <= 180) return true;
  if (lat < 25 && lat > -50 && lng <= -130 && lng >= -180) return true;
  return false;
}

/** North Africa on the stored Mediterranean lines: the Maghreb, Libya and Egypt, not Sicily or Crete. */
function isNorthAfrica(lat: number, lng: number): boolean {
  if (lat < 33 && lat > -36 && lng > -20 && lng < 40) return true;
  if (lat <= 37.5 && lat >= 30 && lng >= -20 && lng <= 11.5) return true;
  return false;
}

export function pointsInside(bounds: MapBounds, points: readonly LatLng[]): boolean {
  if (points.length === 0) return true;
  const [[south, west], [north, east]] = bounds;
  return points.every(([lat, lng]) => lat >= south && lat <= north && lng >= west && lng <= east);
}

/** Bounding box of stored points, with a few degrees of padding. Not a country outline. */
export function boundsAround(points: readonly LatLng[], pad = 6): MapBounds {
  let south = 90;
  let north = -90;
  let west = 180;
  let east = -180;
  for (const [lat, lng] of points) {
    south = Math.min(south, lat);
    north = Math.max(north, lat);
    west = Math.min(west, lng);
    east = Math.max(east, lng);
  }
  return [
    [Math.max(-85, south - pad), Math.max(-180, west - pad)],
    [Math.min(85, north + pad), Math.min(180, east + pad)],
  ];
}

/** Use the existing camera box when every incident point sits inside it. */
export function cameraBounds(preset: MapBounds | null, points: readonly LatLng[]): MapBounds | null {
  if (points.length === 0) return preset;
  if (preset && pointsInside(preset, points)) return preset;
  return boundsAround(points);
}

export interface EraCoverage {
  europe: boolean;
  asia: boolean;
  africa: boolean;
  americas: boolean;
  oceania: boolean;
  world: boolean;
  asiaPoints: LatLng[];
  africaPoints: LatLng[];
  oceaniaPoints: LatLng[];
}

function waypointAt(lines: readonly EraLine[], lineId: string, at: number): LatLng | null {
  const line = lines.find((item) => item.id === lineId);
  const waypoint = line?.waypoints[at];
  if (!waypoint || typeof waypoint.lat !== 'number' || typeof waypoint.lng !== 'number') return null;
  return [waypoint.lat, waypoint.lng];
}

export function eraCoverage(
  events: readonly { id: string; fronts: readonly EraFront[] }[],
  lines: readonly EraLine[],
  links: readonly EraLink[],
): EraCoverage {
  const byEvent = new Map(events.map((event) => [event.id, event]));
  const asiaPoints: LatLng[] = [];
  const africaPoints: LatLng[] = [];
  const oceaniaPoints: LatLng[] = [];
  let europe = false;
  let asia = false;
  let africa = false;
  let americas = false;
  let oceania = false;

  for (const event of events) {
    for (const front of event.fronts) {
      if (EUROPE_FRONTS.has(front)) europe = true;
      if (ASIA_FRONTS.has(front)) asia = true;
      if (AFRICA_FRONTS.has(front)) africa = true;
      if (front === 'americas') americas = true;
    }
  }

  for (const link of links) {
    const event = byEvent.get(link.eventId);
    const point = waypointAt(lines, link.lineId, link.at);
    if (!event || !point) continue;
    if (isOceaniaPoint(point[0], point[1])) {
      oceania = true;
      oceaniaPoints.push(point);
    }
    if (event.fronts.some((front) => ASIA_FRONTS.has(front))) asiaPoints.push(point);
    if (event.fronts.some((front) => AFRICA_FRONTS.has(front))) africaPoints.push(point);
  }

  return {
    europe,
    asia,
    africa,
    americas,
    oceania,
    world: events.length > 0,
    asiaPoints,
    africaPoints,
    oceaniaPoints,
  };
}

interface LinePath {
  path: readonly LatLng[];
}

function pinsFor(
  eventId: string,
  linksByEvent: Record<string, CampaignEventLink[]>,
  lineById: ReadonlyMap<string, LinePath>,
): LatLng[] {
  const pins: LatLng[] = [];
  for (const link of linksByEvent[eventId] ?? []) {
    const point = lineById.get(link.line)?.path[link.at];
    if (point) pins.push(point);
  }
  return pins;
}

function addFront(out: Set<Region>, front: Front, pins: readonly LatLng[]): void {
  switch (front) {
    case 'western':
    case 'eastern':
    case 'balkans':
    case 'arctic':
    case 'home':
    case 'air_war':
      out.add('europe');
      return;
    case 'china':
    case 'china_burma_india':
    case 'middle_east':
      out.add('asia');
      return;
    case 'east_africa':
      out.add('africa');
      return;
    case 'americas':
      out.add('america');
      return;
    case 'pacific':
      if (pins.length === 0) return;
      for (const [lat, lng] of pins) {
        if (isOceaniaPoint(lat, lng)) out.add('oceania');
        else out.add('asia');
      }
      return;
    case 'mediterranean':
      if (pins.length === 0) {
        out.add('europe');
        return;
      }
      for (const [lat, lng] of pins) {
        if (isNorthAfrica(lat, lng)) out.add('africa');
        else out.add('europe');
      }
      return;
    case 'politics':
      return;
    case 'atlantic':
      return;
    default: {
      const exhaustive: never = front;
      void exhaustive;
    }
  }
}

function politicsContinents(title: string, out: Set<Region>): void {
  if (title.includes('Tehran')) {
    out.add('asia');
    return;
  }
  if (title.includes('Casablanca')) {
    out.add('africa');
    return;
  }
  out.add('europe');
}

export interface WarCoverage {
  available: ReadonlySet<Region>;
  oceaniaPoints: LatLng[];
}

export function warCoverage(
  events: readonly { id: string; title: string; fronts: readonly Front[] }[],
  lineById: ReadonlyMap<string, LinePath>,
  linksByEvent: Record<string, CampaignEventLink[]>,
): WarCoverage {
  const available = new Set<Region>();
  const oceaniaPoints: LatLng[] = [];
  const seen = new Set<string>();

  for (const event of events) {
    const pins = pinsFor(event.id, linksByEvent, lineById);
    if (event.fronts.includes('politics')) politicsContinents(event.title, available);
    for (const front of event.fronts) addFront(available, front, pins);
    for (const link of linksByEvent[event.id] ?? []) {
      const line = lineById.get(link.line);
      const pin = line?.path[link.at];
      if (!line || !pin || !isOceaniaPoint(pin[0], pin[1])) continue;
      for (const point of line.path) {
        if (!isOceaniaPoint(point[0], point[1])) continue;
        const key = `${point[0]},${point[1]}`;
        if (seen.has(key)) continue;
        seen.add(key);
        oceaniaPoints.push(point);
      }
    }
  }

  if (oceaniaPoints.length > 0) available.add('oceania');
  if (events.length > 0) available.add('world');
  return { available, oceaniaPoints };
}

const REGION_ORDER: readonly Region[] = ['europe', 'asia', 'africa', 'america', 'oceania', 'world'];

export function preferredRegion(available: ReadonlySet<Region>, prefer: Region | null): Region {
  if (prefer && available.has(prefer)) return prefer;
  return REGION_ORDER.find((id) => available.has(id)) ?? 'europe';
}

export function asiaCamera(points: readonly LatLng[]): MapBounds {
  return cameraBounds(REGION_BY_ID.asia.bounds, points) ?? REGION_BY_ID.asia.bounds;
}

export function africaCamera(points: readonly LatLng[]): MapBounds {
  return cameraBounds(REGION_BY_ID.africa.bounds, points) ?? REGION_BY_ID.africa.bounds;
}

export function oceaniaCamera(points: readonly LatLng[]): MapBounds | null {
  if (points.length === 0) return null;
  return boundsAround(points);
}
