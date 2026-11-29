import type { EraPeriodId } from '@/lib/eras/types';

export type EraSearchKind = 'incident' | 'person';

/** One row the era search can open. Built on the server and passed into the page. */
export interface EraSearchRecord {
  kind: EraSearchKind;
  id: string;
  periodId: EraPeriodId;
  /** Everyday name, as the era menu prints it. */
  plain: string;
  /** Scholarly period label. */
  label: string;
  title: string;
  /** Year, kind, and place already printed on the card. */
  meta: string;
}

export interface EraSearchGroups {
  incidents: EraSearchRecord[];
  people: EraSearchRecord[];
  truncated: boolean;
}

const RESULT_CAP = 24;

interface EraSearchEntry {
  record: EraSearchRecord;
  hay: string;
}

/** Lower case, with Latin accents folded off. Built in. No extra library. */
export function foldSearchText(value: string): string {
  return value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
}

function periodRank(id: EraPeriodId): number {
  switch (id) {
    case 'antiquity':
      return 0;
    case 'early-medieval':
      return 1;
    case 'high-medieval':
      return 2;
    case 'late-medieval':
      return 3;
    case 'early-modern':
      return 4;
    case 'long-nineteenth':
      return 5;
    case 'since-1945':
      return 6;
    default: {
      const exhaustive: never = id;
      return exhaustive;
    }
  }
}

function byPeriodThenTitle(a: EraSearchRecord, b: EraSearchRecord): number {
  const rank = periodRank(a.periodId) - periodRank(b.periodId);
  if (rank !== 0) return rank;
  return a.title.localeCompare(b.title, 'en-GB');
}

export function indexEraSearch(records: EraSearchRecord[]): EraSearchEntry[] {
  return records.map((record) => ({
    record,
    hay: foldSearchText(`${record.title} ${record.meta} ${record.plain} ${record.label}`),
  }));
}

export function groupEraSearch(entries: EraSearchEntry[], query: string): EraSearchGroups {
  const folded = foldSearchText(query).trim();
  if (!folded) return { incidents: [], people: [], truncated: false };
  const tokens = folded.split(/\s+/).filter(Boolean);
  const matched = entries
    .filter((entry) => tokens.every((token) => entry.hay.includes(token)))
    .map((entry) => entry.record)
    .sort(byPeriodThenTitle);
  const incidents: EraSearchRecord[] = [];
  const people: EraSearchRecord[] = [];
  let truncated = false;
  for (const record of matched) {
    switch (record.kind) {
      case 'incident':
        if (incidents.length >= RESULT_CAP) truncated = true;
        else incidents.push(record);
        break;
      case 'person':
        if (people.length >= RESULT_CAP) truncated = true;
        else people.push(record);
        break;
      default: {
        const exhaustive: never = record.kind;
        return exhaustive;
      }
    }
  }
  return { incidents, people, truncated };
}

export function eraSearchHref(record: EraSearchRecord, level: string): string {
  const params = new URLSearchParams();
  switch (record.kind) {
    case 'incident':
      params.set('event', record.id);
      break;
    case 'person':
      params.set('figure', record.id);
      break;
    default: {
      const exhaustive: never = record.kind;
      return exhaustive;
    }
  }
  if (level) params.set('level', level);
  return `/era/${record.periodId}?${params.toString()}`;
}
