import type { Front, Kind, Level, LevelText, WW2Event } from './events-1938-1940';

export type { Front, Kind, Level, LevelText };

/** Years the atlas indexes. Each year’s prose is loaded on its own. */
export const WW2_EVENT_YEARS = [1937, 1938, 1939, 1940, 1941, 1942, 1943, 1944, 1945] as const;

export type WW2EventYear = (typeof WW2_EVENT_YEARS)[number];

const WW2_EVENT_YEAR_SET = new Set<number>(WW2_EVENT_YEARS);

export function isWW2EventYear(year: number): year is WW2EventYear {
  return WW2_EVENT_YEAR_SET.has(year);
}

/**
 * What the map, the closed card, the timeline and the people list need
 * before that year’s prose has arrived.
 */
export interface WW2EventSummary {
  id: string;
  date: string;
  precision: 'day' | 'month';
  title: string;
  kind: Kind;
  fronts: Front[];
  figures?: string[];
}

/** Reading-level prose for one event, shipped with its year. */
export interface WW2EventDetail {
  levels: Record<Level, LevelText>;
  story?: LevelText;
  note?: string;
  mapNote?: string;
}

export function summarizeEvent(event: WW2Event): WW2EventSummary {
  const summary: WW2EventSummary = {
    id: event.id,
    date: event.date,
    precision: event.precision,
    title: event.title,
    kind: event.kind,
    fronts: event.fronts,
  };
  if (event.figures && event.figures.length > 0) summary.figures = event.figures;
  return summary;
}

export function detailOf(event: WW2Event): WW2EventDetail {
  const detail: WW2EventDetail = { levels: event.levels };
  if (event.story) detail.story = event.story;
  if (event.note) detail.note = event.note;
  if (event.mapNote) detail.mapNote = event.mapNote;
  return detail;
}
