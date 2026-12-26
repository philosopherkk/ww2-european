import { eraYearNumber } from '@/lib/eras/format';
import type {
  EraFront,
  EraKind,
  EraLevel,
  EraLevelText,
  EraLine,
  EraLink,
  EraPeriodId,
  EraPrecision,
  EraSource,
} from '@/lib/eras/types';

/**
 * How many events a chunk may hold before the next year starts a new chunk.
 * Events from one year always stay together, so a single busy year can exceed this.
 */
export const ERA_CHUNK_EVENT_CAP = 18;

/** Map, timeline, and closed-card chrome. Reading-level prose stays in the chunk. */
export interface EraEventSummary {
  id: string;
  date: string;
  precision: EraPrecision;
  title: string;
  kind: EraKind;
  /** Continent cameras read these before any chunk arrives. */
  fronts: EraFront[];
  countries: string[];
  figures: string[];
  mapNote?: string;
}

/** Name row for the people list. The life itself stays in the chunk. */
export interface EraFigureSummary {
  id: string;
  name: string;
  role: string;
  country: string;
  allegiance: string;
}

export interface EraEpisodeSummary {
  id: string;
  title: string;
  monthLabel: string;
  events: EraEventSummary[];
  lines: EraLine[];
  figures: EraFigureSummary[];
  links: EraLink[];
}

export interface EraPeriodSummary {
  id: EraPeriodId;
  label: string;
  chunkCount: number;
  yearToChunk: Record<number, number>;
  episodes: EraEpisodeSummary[];
}

export interface EraEventDetail {
  levels: Record<EraLevel, EraLevelText>;
  story?: EraLevelText;
  note?: string;
  sources: EraSource[];
}

export interface EraFigureDetail {
  bio: Record<EraLevel, string>;
  /** Shorter life. The story reading level uses it. */
  story?: string;
  note?: string;
  sources: EraSource[];
}

export interface EraChunkPayload {
  events: Record<string, EraEventDetail>;
  figures: Record<string, EraFigureDetail>;
}

export type EraEventAccount = EraEventSummary & EraEventDetail;
export type EraFigureAccount = EraFigureSummary & EraFigureDetail;

/** Same year key the era page uses, including a leading minus for BCE. */
export function eraEventYear(iso: string): number {
  const year = eraYearNumber(iso);
  return Number.isFinite(year) ? year : 0;
}

export function eraChunkKey(periodId: string, chunk: number): string {
  return `${periodId}:${chunk}`;
}

export function chunkIndexForYear(yearToChunk: Record<number, number>, year: number): number {
  const index = yearToChunk[year];
  return typeof index === 'number' ? index : 0;
}

function isSource(value: unknown): value is EraSource {
  if (typeof value !== 'object' || value === null) return false;
  const source = value as Partial<EraSource>;
  return typeof source.url === 'string' && typeof source.publisher === 'string';
}

function isLevelText(value: unknown): value is EraLevelText {
  if (typeof value !== 'object' || value === null) return false;
  const text = value as Partial<EraLevelText>;
  return typeof text.cause === 'string' && typeof text.what === 'string' && typeof text.consequence === 'string';
}

function isEventDetail(value: unknown): value is EraEventDetail {
  if (typeof value !== 'object' || value === null) return false;
  const detail = value as Partial<EraEventDetail>;
  if (typeof detail.levels !== 'object' || detail.levels === null) return false;
  const levels = detail.levels;
  if (!isLevelText(levels.primary) || !isLevelText(levels.secondary) || !isLevelText(levels.university)) return false;
  if (detail.story != null && !isLevelText(detail.story)) return false;
  if (detail.note != null && typeof detail.note !== 'string') return false;
  return Array.isArray(detail.sources) && detail.sources.every(isSource);
}

function isFigureDetail(value: unknown): value is EraFigureDetail {
  if (typeof value !== 'object' || value === null) return false;
  const detail = value as Partial<EraFigureDetail>;
  if (typeof detail.bio !== 'object' || detail.bio === null) return false;
  const bio = detail.bio;
  if (typeof bio.primary !== 'string' || typeof bio.secondary !== 'string' || typeof bio.university !== 'string') {
    return false;
  }
  if (detail.story != null && typeof detail.story !== 'string') return false;
  if (detail.note != null && typeof detail.note !== 'string') return false;
  return Array.isArray(detail.sources) && detail.sources.every(isSource);
}

function isDetailRecord<T>(value: unknown, accept: (entry: unknown) => entry is T): value is Record<string, T> {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) return false;
  return Object.values(value).every(accept);
}

export function isEraChunkPayload(value: unknown): value is EraChunkPayload {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) return false;
  const payload = value as Partial<EraChunkPayload>;
  return isDetailRecord(payload.events, isEventDetail) && isDetailRecord(payload.figures, isFigureDetail);
}
