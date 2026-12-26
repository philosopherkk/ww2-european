import { EVENTS } from './events';
import {
  detailOf,
  isWW2EventYear,
  summarizeEvent,
  type WW2EventDetail,
  type WW2EventSummary,
} from './event-summary';

export function homeSummaries(): WW2EventSummary[] {
  return EVENTS.map(summarizeEvent);
}

export function detailsForMonth(monthKey: string): Record<string, WW2EventDetail> {
  const details: Record<string, WW2EventDetail> = {};
  for (const event of EVENTS) {
    if (event.date.slice(0, 7) === monthKey) details[event.id] = detailOf(event);
  }
  return details;
}

export function detailsForYear(year: number): Record<string, WW2EventDetail> | null {
  if (!isWW2EventYear(year)) return null;
  const prefix = `${year}-`;
  const details: Record<string, WW2EventDetail> = {};
  for (const event of EVENTS) {
    if (event.date.startsWith(prefix)) details[event.id] = detailOf(event);
  }
  return details;
}
