import { applyEraPatches } from '@/lib/eras/apply-patches';
import { eraLongDate } from '@/lib/eras/format';
import { TWELVE_CHAPTER_PERIODS } from '@/lib/eras/twelve-periods';
import type { EraPeriod, EraPeriodBound, EraPeriodId } from '@/lib/eras/types';

/**
 * Every period id the route can grow into. Episodes are added on the period,
 * not by copying a war into 1914–1918 or 1939–1945.
 */
export const ERA_PERIOD_CATALOGUE: Record<EraPeriodId, EraPeriodBound> = {
  'first-cities': {
    id: 'first-cities',
    label: 'First cities',
    start: '-2600-01-01',
    end: '-2000-12-31',
  },
  'bronze-kingdoms': {
    id: 'bronze-kingdoms',
    label: 'Bronze kingdoms',
    start: '-2000-01-01',
    end: '-1200-12-31',
  },
  'iron-empires': {
    id: 'iron-empires',
    label: 'Iron empires',
    start: '-1200-01-01',
    end: '-0539-12-31',
  },
  'persia-greece': {
    id: 'persia-greece',
    label: 'Persia and Greece',
    start: '-0539-01-01',
    end: '-0334-12-31',
  },
  'alexanders-world': {
    id: 'alexanders-world',
    label: "Alexander's world",
    start: '-0334-01-01',
    end: '-0201-12-31',
  },
  'romes-rise': {
    id: 'romes-rise',
    label: "Rome's rise",
    start: '-0218-01-01',
    end: '-0031-12-31',
  },
  'roman-empire': {
    id: 'roman-empire',
    label: 'The Roman Empire',
    start: '-0031-01-01',
    end: '0476-12-31',
  },
  'kingdoms-after-rome': {
    id: 'kingdoms-after-rome',
    label: 'Kingdoms after Rome',
    start: '0501-01-01',
    end: '1000-12-31',
  },
  'crusades-kingdoms': {
    id: 'crusades-kingdoms',
    label: 'Crusades and kingdoms',
    start: '1001-01-01',
    end: '1453-12-31',
  },
  'oceans-empires': {
    id: 'oceans-empires',
    label: 'Oceans and empires',
    start: '1453-01-01',
    end: '1789-12-31',
  },
  'revolutions-industry': {
    id: 'revolutions-industry',
    label: 'Revolutions and Industry',
    start: '1789-01-01',
    end: '1914-07-27',
  },
  'world-wars-modern': {
    id: 'world-wars-modern',
    label: 'World wars and the modern world',
    start: '1914-07-28',
    end: '2026-12-31',
  },
};

/** Periods a reader can open. An empty episode list means the research is not filed yet. */
export const ERA_PERIODS: EraPeriod[] = applyEraPatches(TWELVE_CHAPTER_PERIODS);

const MENU_ORDER: EraPeriodId[] = [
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
  'world-wars-modern',
];

/** Beside the scholarly label. Not a replacement, and not used for the two wars. */
const PLAIN_NAME: Record<EraPeriodId, string> = {
  'first-cities': 'First cities',
  'bronze-kingdoms': 'Bronze kingdoms',
  'iron-empires': 'Iron empires',
  'persia-greece': 'Persia and Greece',
  'alexanders-world': "Alexander's world",
  'romes-rise': "Rome's rise",
  'roman-empire': 'The Roman Empire',
  'kingdoms-after-rome': 'Kingdoms after Rome',
  'crusades-kingdoms': 'Crusades and kingdoms',
  'oceans-empires': 'Oceans and empires',
  'revolutions-industry': 'Revolutions and Industry',
  'world-wars-modern': 'Modern World',
};

/** Everyday name shown beside the scholarly period in the era menu. */
export function eraPlainName(id: EraPeriodId): string {
  return PLAIN_NAME[id];
}

export interface EraMenuLink {
  id: string;
  label: string;
  href: string;
  detail: string;
  /** Everyday name beside the period. The two war maps have none. */
  plain?: string;
}

function periodDetail(id: EraPeriodId): string {
  const bound = ERA_PERIOD_CATALOGUE[id];
  return `${eraLongDate(bound.start, 'day')} – ${eraLongDate(bound.end, 'day')}`;
}

/** One list for the eras control. The two war maps sit in the 1914–1945 gap. */
export function eraMenuLinks(ww1Base: string): EraMenuLink[] {
  const links: EraMenuLink[] = [];
  for (const id of MENU_ORDER) {
    if (id === 'world-wars-modern') {
      links.push({
        id: 'ww1',
        label: 'First World War',
        href: ww1Base,
        detail: 'The 1914–1918 map',
      });
      links.push({
        id: 'ww2',
        label: 'Second World War',
        href: '/',
        detail: 'The 1939–1945 map',
      });
    }
    const bound = ERA_PERIOD_CATALOGUE[id];
    links.push({
      id,
      label: bound.label,
      href: `/era/${id}`,
      detail: periodDetail(id),
      plain: PLAIN_NAME[id],
    });
  }
  return links;
}

export function isEraPeriodId(id: string): id is EraPeriodId {
  return Object.prototype.hasOwnProperty.call(ERA_PERIOD_CATALOGUE, id);
}

export function eraPeriodById(id: string): EraPeriod | undefined {
  if (!isEraPeriodId(id)) return undefined;
  return ERA_PERIODS.find((period) => period.id === id);
}