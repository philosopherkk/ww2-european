import type { CampaignEventLink } from '@/ww1/lib/data/campaign-events';
import type { Front, WW1Event } from '@/ww1/lib/data/types';
import { REGION_BY_ID, type Region } from '@/ww1/lib/regions';

export type LatLng = [number, number];

interface LinePath {
  path: readonly LatLng[];
}

function inBox(bounds: [[number, number], [number, number]], lat: number, lng: number): boolean {
  const [[south, west], [north, east]] = bounds;
  return lat >= south && lat <= north && lng >= west && lng <= east;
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
    case 'italian':
    case 'balkans':
    case 'air':
    case 'home':
    case 'politics':
      out.add('europe');
      return;
    case 'middle_east':
    case 'caucasus':
      out.add('asia');
      return;
    case 'africa':
      out.add('africa');
      return;
    case 'naval':
      for (const [lat, lng] of pins) {
        if (inBox(REGION_BY_ID.asia.bounds, lat, lng)) out.add('asia');
        else out.add('europe');
      }
      return;
    default: {
      const exhaustive: never = front;
      void exhaustive;
    }
  }
}

export interface WarCoverage {
  available: ReadonlySet<Region>;
}

export function warCoverage(
  events: readonly WW1Event[],
  lineById: ReadonlyMap<string, LinePath>,
  linksByEvent: Record<string, CampaignEventLink[]>,
): WarCoverage {
  const available = new Set<Region>();
  for (const event of events) {
    const pins = pinsFor(event.id, linksByEvent, lineById);
    for (const front of event.fronts) addFront(available, front, pins);
  }
  if (events.length > 0) available.add('world');
  return { available };
}

const REGION_ORDER: readonly Region[] = ['europe', 'asia', 'africa', 'america', 'world'];

export function preferredRegion(available: ReadonlySet<Region>, prefer: Region | null): Region {
  if (prefer && available.has(prefer)) return prefer;
  return REGION_ORDER.find((id) => available.has(id)) ?? 'europe';
}
