import { eraDateValue, eraSpanMonthLabel, eraYearNumber } from '@/lib/eras/format';
import type { EraEpisode, EraEvent, EraFigure, EraLine, EraLink, EraPeriod, EraPeriodId } from '@/lib/eras/types';

export interface FlatEraContent {
  events: EraEvent[];
  lines: EraLine[];
  figures: EraFigure[];
  links: EraLink[];
}

export function flattenPeriod(period: Pick<EraPeriod, 'episodes'>): FlatEraContent {
  const events = new Map<string, EraEvent>();
  const lines = new Map<string, EraLine>();
  const figures = new Map<string, EraFigure>();
  const links: EraLink[] = [];
  const linkKeys = new Set<string>();
  for (const episode of period.episodes) {
    for (const event of episode.events) events.set(event.id, event);
    for (const line of episode.lines) lines.set(line.id, line);
    for (const figure of episode.figures) figures.set(figure.id, figure);
    for (const link of episode.links) {
      const key = `${link.lineId}\0${link.eventId}\0${link.at}`;
      if (linkKeys.has(key)) continue;
      linkKeys.add(key);
      links.push(link);
    }
  }
  return {
    events: Array.from(events.values()),
    lines: Array.from(lines.values()),
    figures: Array.from(figures.values()),
    links,
  };
}

export function mergeFlatContent(...parts: FlatEraContent[]): FlatEraContent {
  const events = new Map<string, EraEvent>();
  const lines = new Map<string, EraLine>();
  const figures = new Map<string, EraFigure>();
  const links: EraLink[] = [];
  const linkKeys = new Set<string>();
  for (const part of parts) {
    for (const event of part.events) events.set(event.id, event);
    for (const line of part.lines) lines.set(line.id, line);
    for (const figure of part.figures) figures.set(figure.id, figure);
    for (const link of part.links) {
      const key = `${link.lineId}\0${link.eventId}\0${link.at}`;
      if (linkKeys.has(key)) continue;
      linkKeys.add(key);
      links.push(link);
    }
  }
  return {
    events: Array.from(events.values()),
    lines: Array.from(lines.values()),
    figures: Array.from(figures.values()),
    links,
  };
}

/** Inclusive historical year span. BCE uses negative numbers. */
export function eventInYearSpan(iso: string, startYear: number, endYear: number): boolean {
  const year = eraYearNumber(iso);
  if (!Number.isFinite(year)) return false;
  return year >= startYear && year <= endYear;
}

export function sliceFlatContent(
  content: FlatEraContent,
  startYear: number,
  endYear: number
): FlatEraContent {
  const events = content.events.filter((event) => eventInYearSpan(event.date, startYear, endYear));
  const eventIds = new Set(events.map((event) => event.id));
  const links = content.links.filter((link) => eventIds.has(link.eventId));
  const lineIds = new Set(links.map((link) => link.lineId));
  const lines = content.lines.filter((line) => lineIds.has(line.id));
  const figureIds = new Set(events.flatMap((event) => event.figures));
  const figures = content.figures.filter((figure) => figureIds.has(figure.id));
  return { events, lines, figures, links };
}

export function buildChapterPeriod(
  id: EraPeriodId,
  label: string,
  startYear: number,
  endYear: number,
  content: FlatEraContent
): EraPeriod {
  const sliced = sliceFlatContent(content, startYear, endYear);
  if (sliced.events.length === 0) {
    return { id, label, episodes: [] };
  }
  const sorted = [...sliced.events].sort((a, b) => eraDateValue(a.date) - eraDateValue(b.date));
  const episode: EraEpisode = {
    id: `${id}-chapter`,
    title: label,
    monthLabel: eraSpanMonthLabel(sorted[0].date, sorted[sorted.length - 1].date),
    events: sorted,
    lines: sliced.lines,
    figures: sliced.figures,
    links: sliced.links,
  };
  return { id, label, episodes: [episode] };
}