import { eraPlainName } from '@/lib/eras/catalogue';
import type { EraKind, EraPeriodId } from '@/lib/eras/types';
import type { Kind } from '@/lib/data/events-1938-1940';
import type { SearchContinent } from '@/lib/continents';

export type EraSearchKind = 'incident' | 'person';

/** An era chapter, or the Second World War map. */
export type SearchScopeId = EraPeriodId | 'ww2';

export type SearchDomain = 'land' | 'sea' | 'air';

export type SearchEventKind = EraKind | Kind;

/** One row the search can open. Fetched when search is opened. */
export interface EraSearchRecord {
  kind: EraSearchKind;
  id: string;
  periodId: SearchScopeId;
  /** Everyday name, as the era menu prints it. */
  plain: string;
  /** Scholarly period label. */
  label: string;
  title: string;
  /** Year, kind, and place already printed on the card. */
  meta: string;
  /** Historical year. Negative is BCE. People have none. */
  year: number | null;
  /** 5 means the 5th century CE. −5 means the 5th century BCE. */
  century: number | null;
  continents: SearchContinent[];
  domains: SearchDomain[];
  /** Named people on an incident. Empty for a person row. */
  commanders: string[];
  eventKind?: SearchEventKind;
  kindLabel?: string;
  /** `YYYY-MM` for a Second World War incident, so the war map opens on that month. */
  month?: string;
}

export interface SearchFacets {
  era: SearchScopeId | '';
  century: string;
  continent: SearchContinent | '';
  domain: SearchDomain | '';
  kind: SearchEventKind | '';
  commander: string;
}

export const EMPTY_SEARCH_FACETS: SearchFacets = {
  era: '',
  century: '',
  continent: '',
  domain: '',
  kind: '',
  commander: '',
};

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

const PERIOD_RANK: SearchScopeId[] = [
  'first-cities',
  'bronze-kingdoms',
  'iron-empires',
  'persia-greece',
  'alexanders-world',
  'romes-rise',
  'roman-empire',
  'kingdoms-after-rome',
  'crusades-kingdoms',
  'oceans-empires',
  'revolutions-industry',
  'ww2',
  'world-wars-modern',
];

export const SEARCH_CONTINENTS: { id: SearchContinent; label: string }[] = [
  { id: 'europe', label: 'Europe' },
  { id: 'asia', label: 'Asia' },
  { id: 'africa', label: 'Africa' },
  { id: 'americas', label: 'Americas' },
  { id: 'oceania', label: 'Oceania' },
];

export const SEARCH_DOMAINS: { id: SearchDomain; label: string }[] = [
  { id: 'land', label: 'Land' },
  { id: 'sea', label: 'Sea' },
  { id: 'air', label: 'Air' },
];

export function searchScopeLabel(id: SearchScopeId): string {
  if (id === 'ww2') return 'Second World War';
  return eraPlainName(id);
}

export const SEARCH_SCOPE_OPTIONS: { id: SearchScopeId; label: string }[] = PERIOD_RANK.map((id) => ({
  id,
  label: searchScopeLabel(id),
}));

/** 1–100 is the 1st century. 1901–2000 is the 20th. There is no year 0. */
export function centuryOfYear(year: number): number | null {
  if (!Number.isFinite(year) || year === 0) return null;
  if (year > 0) return Math.ceil(year / 100);
  return -Math.ceil(-year / 100);
}

export function centuryLabel(century: number): string {
  const n = Math.abs(century);
  const mod100 = n % 100;
  const mod10 = n % 10;
  const suffix =
    mod10 === 1 && mod100 !== 11
      ? 'st'
      : mod10 === 2 && mod100 !== 12
        ? 'nd'
        : mod10 === 3 && mod100 !== 13
          ? 'rd'
          : 'th';
  return century < 0 ? `${n}${suffix} century BCE` : `${n}${suffix} century`;
}

export function searchKindLabel(kind: SearchEventKind): string {
  switch (kind) {
    case 'battle':
      return 'Battle';
    case 'siege':
      return 'Siege';
    case 'treaty':
      return 'Treaty';
    case 'rising':
      return 'Rising';
    case 'succession':
      return 'Succession';
    case 'invasion':
      return 'Invasion';
    case 'diplomacy':
      return 'Diplomacy';
    case 'politics':
      return 'Politics';
    case 'war_crime':
      return 'War crime';
    case 'conference':
      return 'Conference';
    case 'liberation':
      return 'Liberation';
    case 'home_front':
      return 'Home front';
    case 'resistance':
      return 'Resistance';
    case 'evacuation':
      return 'Evacuation';
    case 'alliance':
      return 'Alliance';
    default: {
      const exhaustive: never = kind;
      return exhaustive;
    }
  }
}

function periodRank(id: SearchScopeId): number {
  const rank = PERIOD_RANK.indexOf(id);
  return rank >= 0 ? rank : PERIOD_RANK.length;
}

function byPeriodThenYear(a: EraSearchRecord, b: EraSearchRecord): number {
  const rank = periodRank(a.periodId) - periodRank(b.periodId);
  if (rank !== 0) return rank;
  const yearA = a.year ?? Number.POSITIVE_INFINITY;
  const yearB = b.year ?? Number.POSITIVE_INFINITY;
  if (yearA !== yearB) return yearA - yearB;
  return a.title.localeCompare(b.title, 'en-GB');
}

export function indexEraSearch(records: EraSearchRecord[]): EraSearchEntry[] {
  return records.map((record) => ({
    record,
    hay: foldSearchText(
      [
        record.title,
        record.meta,
        record.plain,
        record.label,
        record.kindLabel ?? '',
        record.commanders.join(' '),
        record.continents.join(' '),
        record.domains.join(' '),
      ].join(' '),
    ),
  }));
}

export function facetsActive(facets: SearchFacets): boolean {
  return Boolean(
    facets.era || facets.century || facets.continent || facets.domain || facets.kind || facets.commander,
  );
}

function matchesFacets(record: EraSearchRecord, facets: SearchFacets): boolean {
  if (facets.era && record.periodId !== facets.era) return false;
  if (facets.century && String(record.century ?? '') !== facets.century) return false;
  if (facets.continent && !record.continents.includes(facets.continent)) return false;
  if (facets.domain && !record.domains.includes(facets.domain)) return false;
  if (facets.kind && record.eventKind !== facets.kind) return false;
  if (facets.commander) {
    if (record.kind === 'person') {
      if (record.title !== facets.commander) return false;
    } else if (!record.commanders.includes(facets.commander)) return false;
  }
  return true;
}

export function groupEraSearch(
  entries: EraSearchEntry[],
  query: string,
  facets: SearchFacets = EMPTY_SEARCH_FACETS,
): EraSearchGroups {
  const folded = foldSearchText(query).trim();
  const tokens = folded.split(/\s+/).filter(Boolean);
  const active = facetsActive(facets);
  if (tokens.length === 0 && !active) return { incidents: [], people: [], truncated: false };
  const matched = entries
    .filter((entry) => matchesFacets(entry.record, facets))
    .filter((entry) => tokens.every((token) => entry.hay.includes(token)))
    .map((entry) => entry.record)
    .sort(byPeriodThenYear);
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
  if (level) params.set('level', level);
  if (record.periodId === 'ww2') {
    switch (record.kind) {
      case 'incident':
        params.set('event', record.id);
        if (record.month) params.set('month', record.month);
        params.set('tab', 'map');
        break;
      case 'person':
        params.set('tab', 'people');
        break;
      default: {
        const exhaustive: never = record.kind;
        return exhaustive;
      }
    }
    return `/ww2?${params.toString()}`;
  }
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
  return `/era/${record.periodId}?${params.toString()}`;
}
