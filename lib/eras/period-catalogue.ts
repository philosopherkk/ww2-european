import { ERA_PERIODS, eraPeriodById, isEraPeriodId } from '@/lib/eras';
import {
  ERA_CHUNK_EVENT_CAP,
  eraEventYear,
  type EraChunkPayload,
  type EraEventDetail,
  type EraEventSummary,
  type EraFigureDetail,
  type EraFigureSummary,
  type EraPeriodSummary,
} from '@/lib/eras/period-summary';
import type { EraEvent, EraFigure, EraPeriod } from '@/lib/eras/types';

interface PeriodPlan {
  summary: EraPeriodSummary;
  chunks: EraChunkPayload[];
}

const plans = new Map<string, PeriodPlan>();

function eventSummary(event: EraEvent): EraEventSummary {
  const summary: EraEventSummary = {
    id: event.id,
    date: event.date,
    precision: event.precision,
    title: event.title,
    kind: event.kind,
    fronts: event.fronts,
    countries: event.countries,
    figures: event.figures,
  };
  if (event.mapNote) summary.mapNote = event.mapNote;
  return summary;
}

function figureSummary(figure: EraFigure): EraFigureSummary {
  return {
    id: figure.id,
    name: figure.name,
    role: figure.role,
    country: figure.country,
    allegiance: figure.allegiance,
  };
}

function eventDetail(event: EraEvent): EraEventDetail {
  const detail: EraEventDetail = { levels: event.levels, sources: event.sources };
  if (event.story) detail.story = event.story;
  if (event.note) detail.note = event.note;
  return detail;
}

function figureDetail(figure: EraFigure): EraFigureDetail {
  const detail: EraFigureDetail = { bio: figure.bio, sources: figure.sources };
  if (figure.story) detail.story = figure.story;
  if (figure.note) detail.note = figure.note;
  return detail;
}

/**
 * Years in ascending order, each year kept whole. A new chunk starts when adding
 * the next year would pass the cap and the current chunk already has events.
 */
function yearGroups(events: readonly EraEvent[]): number[][] {
  const byYear = new Map<number, number>();
  for (const event of events) {
    const year = eraEventYear(event.date);
    byYear.set(year, (byYear.get(year) ?? 0) + 1);
  }
  const years = Array.from(byYear.keys()).sort((a, b) => a - b);
  const groups: number[][] = [];
  let current: number[] = [];
  let count = 0;
  for (const year of years) {
    const size = byYear.get(year) ?? 0;
    if (current.length > 0 && count + size > ERA_CHUNK_EVENT_CAP) {
      groups.push(current);
      current = [];
      count = 0;
    }
    current.push(year);
    count += size;
  }
  if (current.length > 0) groups.push(current);
  return groups;
}

function buildPlan(period: EraPeriod): PeriodPlan {
  const events = period.episodes.flatMap((episode) => episode.events);
  const figures = period.episodes.flatMap((episode) => episode.figures);
  const figureById = new Map<string, EraFigure>();
  for (const figure of figures) figureById.set(figure.id, figure);

  const referenced = new Set<string>();
  for (const event of events) {
    for (const id of event.figures) referenced.add(id);
  }

  const groups = yearGroups(events);
  if (groups.length === 0) groups.push([]);

  const yearToChunk: Record<number, number> = {};
  const chunks: EraChunkPayload[] = groups.map((years, index) => {
    const yearSet = new Set(years);
    for (const year of years) yearToChunk[year] = index;
    const chunkEvents = events.filter((event) => yearSet.has(eraEventYear(event.date)));
    const figureIds = new Set<string>();
    for (const event of chunkEvents) {
      for (const id of event.figures) figureIds.add(id);
    }
    if (index === 0) {
      for (const figure of figureById.values()) {
        if (!referenced.has(figure.id)) figureIds.add(figure.id);
      }
    }
    const eventDetails: Record<string, EraEventDetail> = {};
    for (const event of chunkEvents) eventDetails[event.id] = eventDetail(event);
    const figureDetails: Record<string, EraFigureDetail> = {};
    for (const id of figureIds) {
      const figure = figureById.get(id);
      if (figure) figureDetails[id] = figureDetail(figure);
    }
    return { events: eventDetails, figures: figureDetails };
  });

  const summary: EraPeriodSummary = {
    id: period.id,
    label: period.label,
    chunkCount: chunks.length,
    yearToChunk,
    episodes: period.episodes.map((episode) => ({
      id: episode.id,
      title: episode.title,
      monthLabel: episode.monthLabel,
      events: episode.events.map(eventSummary),
      lines: episode.lines,
      figures: episode.figures.map(figureSummary),
      links: episode.links,
    })),
  };

  return { summary, chunks };
}

function planFor(period: EraPeriod): PeriodPlan {
  const existing = plans.get(period.id);
  if (existing) return existing;
  const plan = buildPlan(period);
  plans.set(period.id, plan);
  return plan;
}

export function summarizePeriod(period: EraPeriod): EraPeriodSummary {
  return planFor(period).summary;
}

export function chunkForPeriod(period: EraPeriod, chunk: number): EraChunkPayload | null {
  const payload = planFor(period).chunks[chunk];
  return payload ?? null;
}

export function readEraChunk(periodId: string, chunk: string): EraChunkPayload | null {
  if (!isEraPeriodId(periodId)) return null;
  if (!/^\d+$/.test(chunk)) return null;
  const index = Number(chunk);
  if (!Number.isSafeInteger(index)) return null;
  const period = eraPeriodById(periodId);
  if (!period) return null;
  return chunkForPeriod(period, index);
}

export function eraChunkStaticParams(): { period: string; chunk: string }[] {
  const params: { period: string; chunk: string }[] = [];
  for (const period of ERA_PERIODS) {
    const plan = planFor(period);
    for (let index = 0; index < plan.chunks.length; index += 1) {
      params.push({ period: period.id, chunk: String(index) });
    }
  }
  return params;
}
