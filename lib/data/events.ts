import type { WW2Event } from './events-1938-1940';
import { EVENTS as EVENTS_1938_1940 } from './events-1938-1940';
import { EVENTS_1941_1942 } from './events-1941-1942';
import { EVENTS_1943_1945 } from './events-1943-1945';
import { EVENTS_END_OF_WAR } from './events-end-of-war';
import { EVENTS_1937 } from './events-1937';
import { EVENTS_PACIFIC_1942_1945 } from './events-1942-1945-asia-pacific';
import { EVENTS_CITIES_1941_1945 } from './events-1941-1945-cities';

export const EVENTS: WW2Event[] = [
  ...EVENTS_1937,
  ...EVENTS_1938_1940,
  ...EVENTS_1941_1942,
  ...EVENTS_1943_1945,
  ...EVENTS_END_OF_WAR,
  ...EVENTS_PACIFIC_1942_1945,
  ...EVENTS_CITIES_1941_1945,
].sort((a, b) => a.date.localeCompare(b.date));

export const EVENT_BY_ID: Record<string, WW2Event> = Object.fromEntries(
  EVENTS.map((event) => [event.id, event])
);

/** Every country name that appears in an event, for the filter dropdowns. */
export const EVENT_COUNTRIES = Array.from(new Set(EVENTS.flatMap((event) => event.countries))).sort();
