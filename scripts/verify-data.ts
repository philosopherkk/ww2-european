/**
 * Fast Era + WW2 data invariants for `npm run verify:data`.
 *
 * Structural checks fail the run. A few shipped cards predate the current
 * floors or still use audit wording; those ids are listed below and any
 * *new* breach still fails. Chapter-boundary events that are filed in two
 * adjacent periods are listed too: a fresh duplicate id fails.
 * Wikipedia-fork URLs already in the corpus are frozen in
 * scripts/verify-data-forks.txt (one `label<TAB>url` per line). A new fork
 * usage fails. Rewrite that file only by running with WW2_WRITE_FORK_BASELINE=1.
 */
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { CAMPAIGN_EVENT_LINKS } from '@/lib/data/campaign-events';
import { CAMPAIGN_LINES } from '@/lib/data/campaigns';
import { EVENTS } from '@/lib/data/events';
import { SOURCES } from '@/lib/data/sources';
import { ERA_PERIODS } from '@/lib/eras';
import { ERA_CHAINS, causalJumps, relatedIds, type ChainScope } from '@/lib/eras/chains';
import { CHAIN_STOP_TITLES, WW2_CHAIN_MONTHS, chainStopKey } from '@/lib/eras/chain-labels';
import { buildEraSearchCatalogue } from '@/lib/eras/search-catalogue';
import { groupEraSearch, indexEraSearch } from '@/lib/eras/search';
import { eraDateValue, eraYearNumber } from '@/lib/eras/format';
import { eraShareSearch, eraShareTitle } from '@/lib/eras/share';
import { ERA_TOURS, toursForScope } from '@/lib/eras/tours';
import type { TourScope } from '@/lib/eras/tours';
import type { EraLevelText } from '@/lib/eras/types';

const PERIODS = [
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
] as const;

/** Same fork hosts as era_gate.py. wikipedia.org itself is one publisher family, not a fork. */
const FORK_ROOTS = [
  'newworldencyclopedia.org',
  'wikiwand.com',
  'academickids.com',
  'kiddle.co',
  'dbpedia.org',
  'wikidoc.org',
  'infogalactic.com',
  'everipedia.org',
  'handwiki.org',
  'wikimili.com',
];

const JARGON = [
  'body text',
  'this entry',
  'this card',
  'card note',
  'this atlas',
  'mapnote',
  'waypoint',
  'geocode',
  'provenance',
  'single-family',
  'two families',
  'publisher family',
  'placeholder',
  'unverified',
];

const BANDS: Record<'story' | 'primary' | 'secondary' | 'university', [number, number]> = {
  story: [8, 22],
  primary: [12, 45],
  secondary: [30, 97],
  university: [55, 143],
};

/** Secondary/university floors are short on these five legacy era cards. Ceilings still apply. */
const ERA_SHORT_LEVEL_IDS = new Set([
  'quebec_1759',
  'yorktown_1781',
  'sambre_crossing_charleroi',
  'battle_of_ligny',
  'gettysburg_1863',
]);

/** Era events that do not yet have a story. Coverage may only shrink. */
const ERA_STORY_GAPS = new Set<string>();

/**
 * The same incident is filed on both sides of a chapter boundary.
 * Any other repeated event id is a duplicate.
 */
const BOUNDARY_EVENT_IDS = new Set([
  'babylon_539',
  'granicus_334',
  'halicarnassus_334',
  'ticinus_218',
  'trebia_218',
  'trasimene_217',
  'raphia_217',
  'cannae_216',
  'capua_211',
  'tarentum_212',
  'syracuse_212',
  'carthago_nova_209',
  'baecula_208',
  'metaurus_207',
  'ilipa_206',
  'zama_202',
  'carthage_peace_201',
  'actium_31',
]);

const BOUNDARY_LINE_IDS = new Set([
  'babylon_539_place',
  'granicus_334_march',
  'halicarnassus_334_place',
  'cannae_216_place',
  'capua_211_place',
  'tarentum_212_place',
  'raphia_217_place',
  'ilipa_206_place',
  'syracuse_212_place',
  'trasimene_217_march',
  'trebia_218_place',
  'metaurus_207_place',
  'zama_202_march',
  'carthago_nova_baecula208',
  'carthage_peace_201_place',
  'actium_31_place',
]);

/** One WW2 primary slot is a single word over the 45-word ceiling. */
const WW2_WORD_OVER: Record<string, number> = {
  'little_saturn_1942:primary.cause': 46,
};

/** WW2 primary lines written short of the 12-word era floor. Ceilings still apply. */
const WW2_PRIMARY_SHORT = new Set([
  'anschluss:primary.what',
  'anschluss:primary.consequence',
  'munich:primary.cause',
  'soviet_invasion_poland:primary.cause',
  'soviet_invasion_poland:primary.consequence',
  'weserubung:primary.consequence',
  'battle_of_britain_day:primary.consequence',
  'siege_leningrad:primary.cause',
  'moscow_counteroffensive:primary.cause',
  'wintergewitter:primary.cause',
  'paris:primary.what',
]);

/**
 * Reader fields that already say "this atlas", "this card", or "waypoint".
 * Notes are omitted: they are allowed to name the page. New reader fields are not.
 */
const WW2_JARGON_KEYS = new Set([
  'marco_polo_bridge_1937:university.consequence',
  'nanjing_falls_1937:university.cause',
  'wuhan_canton_1938:university.cause',
  'wuhan_canton_1938:university.what',
  'yangon_falls_1942:university.consequence',
  'yangon_falls_1942:mapNote',
  'corregidor_falls_1942:mapNote',
  'gilberts_invaded_1943:mapNote',
  'guangxi_airfields_fall_1944:mapNote',
  'iwo_jima_landed_1945:mapNote',
  'okinawa_invaded_1945:mapNote',
  'zone_line_1945:mapNote',
  'manchuria_1945:mapNote',
  'surrender_2_september_1945:university.consequence',
  'korea_divided_1945:university.what',
]);

const SLOTS = ['cause', 'what', 'consequence'] as const;

export function wordCount(text: string): number {
  return text.split(/\s+/).filter(Boolean).length;
}

const STORY_STOP = new Set([
  'a', 'an', 'and', 'are', 'as', 'at', 'be', 'been', 'being', 'but', 'by',
  'for', 'from', 'had', 'has', 'have', 'he', 'her', 'him', 'his', 'in',
  'into', 'is', 'it', 'its', 'not', 'of', 'on', 'or', 'over', 'she', 'so',
  'that', 'the', 'their', 'them', 'then', 'there', 'these', 'they', 'this',
  'those', 'to', 'under', 'was', 'were', 'which', 'who', 'with', 'would',
]);

/** Content-word overlap used for story/primary separation. Same tokens as era_gate.py. */
export function jaccard(a: string, b: string): number {
  const left = contentTokens(a);
  const right = contentTokens(b);
  if (left.size === 0 || right.size === 0) return 0;
  let shared = 0;
  for (const tok of left) if (right.has(tok)) shared += 1;
  return shared / (left.size + right.size - shared);
}

function contentTokens(text: string): Set<string> {
  const found = text.match(/[A-Za-z0-9']+/g) ?? [];
  const out = new Set<string>();
  for (const tok of found) {
    const folded = tok.toLowerCase().replace(/\u2019/g, "'");
    if (!STORY_STOP.has(folded)) out.add(folded);
  }
  return out;
}

export function pageHost(url: string): string {
  let parsed: URL;
  try {
    parsed = new URL(url);
  } catch {
    return 'unparseable';
  }
  let host = parsed.hostname.toLowerCase().replace(/^www\./, '');
  if (host === 'web.archive.org' || host === 'archive.org') {
    const match = parsed.pathname.match(/\/web\/[^/]+\/https?:\/\/([^/]+)/i);
    if (match) host = match[1].toLowerCase().replace(/^www\./, '');
  }
  return host;
}

export function isWikipediaFork(url: string): boolean {
  const host = pageHost(url);
  return FORK_ROOTS.some((root) => host === root || host.endsWith(`.${root}`));
}

export function jargonPhrases(text: string): string[] {
  const found: string[] = [];
  for (const phrase of JARGON) {
    const pattern = new RegExp(`\\b${phrase.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i');
    if (pattern.test(text)) found.push(phrase);
  }
  return found;
}

function selfTest(): void {
  if (wordCount('one two  three') !== 3) throw new Error('wordCount');
  if (!isWikipediaFork('https://www.wikiwand.com/en/Example')) throw new Error('fork host');
  if (!isWikipediaFork('https://web.archive.org/web/20200101000000/https://www.newworldencyclopedia.org/entry/A')) {
    throw new Error('archive fork');
  }
  if (isWikipediaFork('https://en.wikipedia.org/wiki/A')) throw new Error('wikipedia is not a fork');
  if (jargonPhrases('The waypoints run north').length !== 0) throw new Error('plural waypoint');
  if (jargonPhrases('held at the Persian Gate, then the main gate').length !== 0) throw new Error('place-name gate');
  if (!jargonPhrases('For this atlas the line points north').includes('this atlas')) throw new Error('atlas phrase');
  if (!jargonPhrases('the pin for this card sits on it').includes('this card')) throw new Error('card phrase');
  const share = eraShareSearch({
    level: 'story',
    year: -334,
    eventId: 'granicus_334',
    tourId: 'alexanders-march',
    stop: 0,
    extent: 'auto',
  });
  if (share !== '?level=story&year=-334&event=granicus_334&tour=alexanders-march&stop=0') {
    throw new Error(`share query ${share}`);
  }
  if (eraShareTitle({ periodLabel: 'Era', tourTitle: 'Alexander’s march', eventTitle: 'Granicus', fallback: 'Era' }) !== 'Alexander’s march: Granicus') {
    throw new Error('share title');
  }
}

function checkSlot(
  failures: string[],
  label: string,
  text: string,
  tier: keyof typeof BANDS,
  waiveFloor: boolean,
): void {
  const [low, high] = BANDS[tier];
  const count = wordCount(text);
  if (count > high) failures.push(`${label} has ${count} words; ceiling is ${high}`);
  if (!waiveFloor && count < low) failures.push(`${label} has ${count} words; floor is ${low}`);
  if (tier === 'story') {
    for (const sentence of text.split(/[.!?]+/)) {
      if (sentence.trim() && wordCount(sentence) > 12) {
        failures.push(`${label} has a sentence over 12 words`);
      }
    }
  }
}

function checkLevels(
  failures: string[],
  id: string,
  levels: { primary?: EraLevelText; secondary?: EraLevelText; university?: EraLevelText },
  story: EraLevelText | undefined,
  waiveShort: boolean,
): void {
  for (const tier of ['primary', 'secondary', 'university'] as const) {
    const block = levels[tier];
    if (!block) {
      failures.push(`${id} levels.${tier} is missing`);
      continue;
    }
    for (const slot of SLOTS) {
      const text = block[slot];
      if (!text || !text.trim()) {
        failures.push(`${id} levels.${tier}.${slot} is empty`);
        continue;
      }
      const waive = waiveShort && (tier === 'secondary' || tier === 'university');
      checkSlot(failures, `${id} levels.${tier}.${slot}`, text, tier, waive);
    }
  }
  if (!story) return;
  for (const slot of SLOTS) {
    const text = story[slot];
    if (!text || !text.trim()) {
      failures.push(`${id} story.${slot} is empty`);
      continue;
    }
    checkSlot(failures, `${id} story.${slot}`, text, 'story', false);
  }
}

function validCoord(lat: number, lng: number): boolean {
  return Number.isFinite(lat) && Number.isFinite(lng) && lat >= -90 && lat <= 90 && lng >= -180 && lng <= 180;
}

function duplicateIds(ids: string[], allowed: Set<string>, label: string, failures: string[]): void {
  const counts = new Map<string, number>();
  for (const id of ids) counts.set(id, (counts.get(id) ?? 0) + 1);
  for (const [id, count] of counts) {
    if (count === 1) continue;
    if (allowed.has(id) && count === 2) continue;
    failures.push(`${label} id ${id} is repeated ${count} times`);
  }
  for (const id of allowed) {
    if ((counts.get(id) ?? 0) !== 2) failures.push(`${label} boundary id ${id} is not filed exactly twice`);
  }
}

function readerJargon(failures: string[], key: string, text: string, allowed: Set<string>): void {
  const hits = jargonPhrases(text);
  if (hits.length === 0) return;
  if (allowed.has(key)) return;
  failures.push(`${key} has audit jargon (${hits.join(', ')})`);
}

const forkUsages: string[] = [];

const TOUR_SCOPES: readonly TourScope[] = [...PERIODS, 'ww2'];

function checkTours(failures: string[]): void {
  const dates = new Map<string, string>();
  const eraLinks = new Map<string, Set<string>>();
  for (const period of ERA_PERIODS) {
    const links = new Set<string>();
    for (const episode of period.episodes) {
      for (const event of episode.events) dates.set(`${period.id}\0${event.id}`, event.date);
      for (const link of episode.links) links.add(`${link.eventId}\0${link.lineId}`);
    }
    eraLinks.set(period.id, links);
  }
  for (const event of EVENTS) dates.set(`ww2\0${event.id}`, event.date);
  const ww2Links = new Set(CAMPAIGN_EVENT_LINKS.map((link) => `${link.event}\0${link.line}`));

  for (const scope of TOUR_SCOPES) {
    const count = toursForScope(scope).length;
    if (count < 1 || count > 2) failures.push(`${scope} has ${count} tours; expected 1 or 2`);
  }

  const tourIds: string[] = [];
  for (const tour of ERA_TOURS) {
    tourIds.push(tour.id);
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(tour.id)) failures.push(`tour id ${tour.id} is not kebab-case`);
    if (!TOUR_SCOPES.includes(tour.scope)) failures.push(`${tour.id} has unknown scope ${tour.scope}`);
    if (!tour.title.trim() || !/^[A-Z0-9]/.test(tour.title)) {
      failures.push(`${tour.id} title does not start with a capital`);
    }
    if (/['"]/.test(tour.title) || /['"]/.test(tour.blurb)) failures.push(`${tour.id} uses straight quotes`);
    readerJargon(failures, `${tour.id}:title`, tour.title, new Set());
    readerJargon(failures, `${tour.id}:blurb`, tour.blurb, new Set());
    const words = wordCount(tour.blurb);
    if (words > 55) failures.push(`${tour.id} blurb has ${words} words; ceiling is 55`);
    if (words < 8) failures.push(`${tour.id} blurb has ${words} words; floor is 8`);
    if (tour.stops.length < 2) failures.push(`${tour.id} has fewer than 2 stops`);

    const seen = new Set<string>();
    let previousYear = Number.NEGATIVE_INFINITY;
    for (const stop of tour.stops) {
      if (seen.has(stop.eventId)) failures.push(`${tour.id} repeats ${stop.eventId}`);
      seen.add(stop.eventId);
      const date = dates.get(`${tour.scope}\0${stop.eventId}`);
      if (!date) {
        failures.push(`${tour.id} event ${stop.eventId} is not in ${tour.scope}`);
      } else {
        const year = eraYearNumber(date);
        if (!Number.isFinite(year)) failures.push(`${tour.id} stop ${stop.eventId} has no year`);
        else if (year < previousYear) failures.push(`${tour.id} stop ${stop.eventId} is out of date order`);
        else previousYear = year;
      }
      const linked =
        tour.scope === 'ww2'
          ? ww2Links.has(`${stop.eventId}\0${stop.lineId}`)
          : (eraLinks.get(tour.scope)?.has(`${stop.eventId}\0${stop.lineId}`) ?? false);
      if (!linked) failures.push(`${tour.id} line ${stop.lineId} is not linked to ${stop.eventId} in ${tour.scope}`);
    }
  }
  duplicateIds(tourIds, new Set(), 'tour', failures);
}

const CHAIN_SCOPES: readonly ChainScope[] = [...PERIODS, 'ww2'];

function checkChains(failures: string[]): void {
  const dates = new Map<string, string>();
  const titles = new Map<string, string>();
  for (const period of ERA_PERIODS) {
    for (const episode of period.episodes) {
      for (const event of episode.events) {
        const key = `${period.id}\0${event.id}`;
        dates.set(key, event.date);
        titles.set(key, event.title);
      }
    }
  }
  for (const event of EVENTS) {
    const key = `ww2\0${event.id}`;
    dates.set(key, event.date);
    titles.set(key, event.title);
  }

  const chainIds: string[] = [];
  for (const chain of ERA_CHAINS) {
    chainIds.push(chain.id);
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(chain.id)) failures.push(`chain id ${chain.id} is not kebab-case`);
    if (!chain.title.trim() || !/^[A-Z0-9]/.test(chain.title)) {
      failures.push(`${chain.id} title does not start with a capital`);
    }
    if (/['"]/.test(chain.title) || /['"]/.test(chain.blurb)) failures.push(`${chain.id} uses straight quotes`);
    readerJargon(failures, `${chain.id}:title`, chain.title, new Set());
    readerJargon(failures, `${chain.id}:blurb`, chain.blurb, new Set());
    const words = wordCount(chain.blurb);
    if (words > 55) failures.push(`${chain.id} blurb has ${words} words; ceiling is 55`);
    if (words < 8) failures.push(`${chain.id} blurb has ${words} words; floor is 8`);
    if (chain.stops.length < 2) failures.push(`${chain.id} has fewer than 2 stops`);

    const scopes = new Set(chain.stops.map((stop) => stop.scope));
    if (scopes.size < 2) failures.push(`${chain.id} stays inside one scope`);

    const seen = new Set<string>();
    let previous = Number.NEGATIVE_INFINITY;
    for (const [index, stop] of chain.stops.entries()) {
      if (!CHAIN_SCOPES.includes(stop.scope)) failures.push(`${chain.id} stop ${stop.eventId} has unknown scope ${stop.scope}`);
      if (seen.has(stop.eventId)) failures.push(`${chain.id} repeats ${stop.eventId}`);
      seen.add(stop.eventId);
      const key = chainStopKey(stop.scope, stop.eventId);
      const date = dates.get(key);
      if (!date) {
        failures.push(`${chain.id} event ${stop.eventId} is not in ${stop.scope}`);
        continue;
      }
      const filedTitle = CHAIN_STOP_TITLES[key];
      if (filedTitle !== titles.get(key)) {
        failures.push(`${chain.id} label for ${stop.eventId} does not match the card`);
      }
      if (stop.scope === 'ww2') {
        const month = WW2_CHAIN_MONTHS[stop.eventId];
        if (month !== date.slice(0, 7)) {
          failures.push(`${chain.id} month for ${stop.eventId} does not match the card`);
        }
      }
      const value = eraDateValue(date);
      if (!Number.isFinite(eraYearNumber(date))) failures.push(`${chain.id} stop ${stop.eventId} has no year`);
      else if (value <= previous) failures.push(`${chain.id} stop ${stop.eventId} is out of date order`);
      else previous = value;

      const jumps = causalJumps(stop.eventId).filter((jump) => jump.chainId === chain.id);
      if (jumps.length !== 1) failures.push(`${chain.id} causal jump for ${stop.eventId} is missing`);
      else {
        const jump = jumps[0];
        const expectedBefore = index > 0 ? chain.stops[index - 1].eventId : undefined;
        const expectedAfter = index + 1 < chain.stops.length ? chain.stops[index + 1].eventId : undefined;
        if (jump.before?.eventId !== expectedBefore) {
          failures.push(`${chain.id} before-link for ${stop.eventId} is ${jump.before?.eventId ?? 'none'}`);
        }
        if (jump.after?.eventId !== expectedAfter) {
          failures.push(`${chain.id} after-link for ${stop.eventId} is ${jump.after?.eventId ?? 'none'}`);
        }
      }
    }

    for (const stop of chain.stops) {
      const related = new Set(relatedIds(stop.eventId).map((item) => item.eventId));
      for (const other of chain.stops) {
        if (other.eventId === stop.eventId) continue;
        if (!related.has(other.eventId)) failures.push(`${chain.id} relatedIds omits ${other.eventId} from ${stop.eventId}`);
      }
    }
  }
  duplicateIds(chainIds, new Set(), 'chain', failures);

  const expected = new Set<string>();
  for (const chain of ERA_CHAINS) {
    for (const stop of chain.stops) expected.add(chainStopKey(stop.scope, stop.eventId));
  }
  for (const key of Object.keys(CHAIN_STOP_TITLES)) {
    if (!expected.has(key)) failures.push(`chain label ${key} is not a stop`);
  }
  for (const eventId of Object.keys(WW2_CHAIN_MONTHS)) {
    if (!expected.has(`ww2\0${eventId}`)) failures.push(`chain month ${eventId} is not a Second World War stop`);
  }
}

function checkSearch(failures: string[]): void {
  const records = buildEraSearchCatalogue();
  const poland = records.find((record) => record.periodId === 'ww2' && record.id === 'invasion_poland');
  if (!poland || poland.kind !== 'incident') {
    failures.push('search catalogue omits the invasion of Poland');
  } else {
    if (!poland.domains.includes('land')) failures.push('invasion of Poland is not filed as land');
    if (!poland.continents.includes('europe')) failures.push('invasion of Poland is not filed in Europe');
    if (poland.century !== 20) failures.push('invasion of Poland is not in the 20th century');
    if (!poland.commanders.includes('Adolf Hitler')) failures.push('invasion of Poland omits Adolf Hitler');
    if (poland.month !== '1939-09') failures.push('invasion of Poland has the wrong month');
  }
  const marathon = records.find((record) => record.periodId === 'persia-greece' && record.id === 'marathon_490');
  if (!marathon) failures.push('search catalogue omits Marathon');
  else if (marathon.century !== -5) failures.push(`Marathon century is ${String(marathon.century)}`);
  const faceted = groupEraSearch(indexEraSearch(records), '', {
    era: 'ww2',
    century: '20',
    continent: 'europe',
    domain: 'land',
    kind: 'invasion',
    commander: 'Adolf Hitler',
  });
  if (!faceted.incidents.some((record) => record.id === 'invasion_poland')) {
    failures.push('faceted search missed the invasion of Poland');
  }
  if (!records.some((record) => record.periodId === 'ww2' && record.kind === 'person')) {
    failures.push('search catalogue omits Second World War people');
  }
}

function checkUrl(failures: string[], label: string, url: string): void {
  if (pageHost(url) === 'unparseable') {
    failures.push(`${label} has an unparseable url`);
    return;
  }
  if (isWikipediaFork(url)) forkUsages.push(`${label}\t${url}`);
}

function checkForkFreeze(failures: string[]): void {
  const root = process.env.WW2_ROOT;
  if (!root) {
    failures.push('WW2_ROOT is unset; run via npm run verify:data');
    return;
  }
  const path = join(root, 'scripts/verify-data-forks.txt');
  const found = [...new Set(forkUsages)].sort();
  if (process.env.WW2_WRITE_FORK_BASELINE === '1') {
    writeFileSync(path, `${found.join('\n')}\n`);
    console.log(`wrote ${found.length} Wikipedia-fork usages to scripts/verify-data-forks.txt`);
    return;
  }
  let raw: string;
  try {
    raw = readFileSync(path, 'utf8');
  } catch {
    failures.push('scripts/verify-data-forks.txt is missing');
    return;
  }
  const expected = raw.split('\n').map((line) => line.trim()).filter((line) => line.length > 0 && !line.startsWith('#'));
  const expectedSet = new Set(expected);
  const foundSet = new Set(found);
  for (const row of found) {
    if (!expectedSet.has(row)) failures.push(`new Wikipedia-fork usage: ${row}`);
  }
  for (const row of expected) {
    if (!foundSet.has(row)) failures.push(`Wikipedia-fork usage gone (update the freeze if this removal is deliberate): ${row}`);
  }
}

const PROV_ONES: Record<string, number> = {
  one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9,
  ten: 10, eleven: 11, twelve: 12, thirteen: 13, fourteen: 14, fifteen: 15, sixteen: 16,
  seventeen: 17, eighteen: 18, nineteen: 19, twenty: 20, thirty: 30, forty: 40, fifty: 50,
  sixty: 60, seventy: 70, eighty: 80, ninety: 90,
};
const PROV_SCALE: Record<string, number> = { thousand: 1000, million: 1000000 };

function foldProvenanceNumbers(text: string): string {
  const words = [...Object.keys(PROV_ONES), ...Object.keys(PROV_SCALE)].join('|');
  const re = new RegExp(`\\b(?:${words})(?:[- ](?:${words}))?\\b`, 'gi');
  return text.toLowerCase().replace(/,/g, '').replace(/\s+/g, ' ').replace(re, (match) => {
    let total = 0;
    for (const part of match.toLowerCase().split(/[- ]/)) {
      if (part in PROV_SCALE) total = (total || 1) * PROV_SCALE[part];
      else total += PROV_ONES[part];
    }
    return ` ${total} `;
  });
}

function provenanceHasNumber(text: string, value: string): boolean {
  const n = Number(value.replace(/,/g, ''));
  if (!Number.isFinite(n)) return false;
  return new RegExp(`\\b${n}\\b`).test(foldProvenanceNumbers(text));
}

function provenanceFamily(url: string): string {
  let address = url;
  const marker = 'web.archive.org/web/';
  const at = address.indexOf(marker);
  if (at >= 0) {
    const rest = address.slice(at + marker.length);
    const slash = rest.indexOf('/');
    address = slash >= 0 ? rest.slice(slash + 1) : rest;
  }
  let host = address;
  try {
    host = new URL(address.startsWith('http') ? address : `https://${address}`).hostname.replace(/^www\./, '');
  } catch {
    host = address;
  }
  if (host.endsWith('wikipedia.org') || host.endsWith('wikimedia.org')) return 'wikimedia';
  return host;
}

/** Every stored line-figure row must still be the sentence on the line, and the figure must be in each quote. */
function checkLineProvenance(failures: string[]): void {
  const path = join(process.env.WW2_ROOT ?? process.cwd(), 'scripts/audit/provenance/lines-ww2.json');
  let doc: { items?: Array<Record<string, unknown>> };
  try {
    doc = JSON.parse(readFileSync(path, 'utf8')) as { items?: Array<Record<string, unknown>> };
  } catch {
    failures.push('scripts/audit/provenance/lines-ww2.json is missing or unreadable');
    return;
  }
  const lines = new Map(CAMPAIGN_LINES.map((line) => [line.id, line]));
  const items = doc.items ?? [];
  if (items.length === 0) failures.push('line provenance file has no items');
  for (const [index, item] of items.entries()) {
    const id = typeof item.id === 'string' ? item.id : `#${index}`;
    const field = item.field;
    const line = typeof item.id === 'string' ? lines.get(item.id) : undefined;
    if (!line) {
      failures.push(`line provenance ${id} does not match a campaign line`);
      continue;
    }
    const prose =
      field === 'name' ? line.name :
      field === 'summary' ? line.summary :
      field === 'strength' ? (line.strength ?? '') :
      null;
    if (prose === null) {
      failures.push(`line provenance ${id} field is not name, summary, or strength`);
      continue;
    }
    const claim = typeof item.claim === 'string' ? item.claim : '';
    if (!claim || !prose.includes(claim)) {
      failures.push(`line provenance ${id} claim is not in the line`);
      continue;
    }
    const value = typeof item.value === 'string' ? item.value : '';
    if (!provenanceHasNumber(claim, value)) {
      failures.push(`line provenance ${id} value ${value} is not in the claim`);
    }
    const sources = Array.isArray(item.sources) ? item.sources : [];
    if (sources.length === 0) failures.push(`line provenance ${id} value ${value} has no sources`);
    const families = new Set<string>();
    for (const source of sources) {
      if (!source || typeof source !== 'object') continue;
      const row = source as { url?: unknown; quote?: unknown };
      const quote = typeof row.quote === 'string' ? row.quote : '';
      if (quote.trim().length < 20) {
        failures.push(`line provenance ${id} value ${value} quote is shorter than 20 characters`);
        continue;
      }
      if (!provenanceHasNumber(quote, value)) {
        failures.push(`line provenance ${id} value ${value} is not in a quote`);
      }
      if (typeof row.url === 'string' && row.url) families.add(provenanceFamily(row.url));
    }
    const need = item.single_family === true ? 1 : 2;
    if (families.size < need) {
      failures.push(`line provenance ${id} value ${value} has ${families.size} publisher host(s)`);
    }
  }
}

function checkEraBorders(failures: string[]): void {
  const root = process.env.WW2_ROOT ?? process.cwd();
  const manifestPath = join(root, 'public/data/era-borders/manifest.json');
  if (!existsSync(manifestPath)) {
    failures.push('era-borders manifest is missing');
    return;
  }
  const manifest = JSON.parse(readFileSync(manifestPath, 'utf8')) as {
    snapshots?: Array<{ year?: number; file?: string; realms?: number }>;
  };
  const snapshots = manifest.snapshots ?? [];
  if (snapshots.length < 12) failures.push(`era-borders has ${snapshots.length} snapshots; need at least 12`);
  for (const snap of snapshots) {
    if (typeof snap.year !== 'number' || !snap.file) {
      failures.push('era-borders snapshot is missing year or file');
      continue;
    }
    const rel = snap.file.replace(/^\//, '');
    const filePath = join(root, 'public', rel.replace(/^data\//, 'data/'));
    const resolved = snap.file.startsWith('/data/')
      ? join(root, 'public', snap.file.slice(1))
      : join(root, snap.file);
    if (!existsSync(resolved) && !existsSync(filePath)) {
      failures.push(`era-borders file missing for ${snap.year}: ${snap.file}`);
      continue;
    }
    const body = JSON.parse(readFileSync(existsSync(resolved) ? resolved : filePath, 'utf8')) as {
      features?: unknown[];
    };
    if (!Array.isArray(body.features) || body.features.length === 0) {
      failures.push(`era-borders ${snap.year} has no features`);
    }
  }
}

function main(): void {
  selfTest();
  const failures: string[] = [];

  if (ERA_PERIODS.length !== PERIODS.length) {
    failures.push(`expected ${PERIODS.length} era periods, found ${ERA_PERIODS.length}`);
  }
  ERA_PERIODS.forEach((period, index) => {
    if (period.id !== PERIODS[index]) failures.push(`period ${index} is ${period.id}, expected ${PERIODS[index]}`);
    if (period.episodes.length === 0) failures.push(`${period.id} has no episodes`);
  });

  const eventIds: string[] = [];
  const lineIds: string[] = [];
  const figureIds: string[] = [];
  let eraEvents = 0;
  let eraStories = 0;
  let eraLines = 0;

  for (const period of ERA_PERIODS) {
    const eventsInPeriod: string[] = [];
    const linesInPeriod: string[] = [];
    const figuresInPeriod: string[] = [];
    for (const episode of period.episodes) {
      const eventSet = new Set(episode.events.map((event) => event.id));
      const lineById = new Map(episode.lines.map((line) => [line.id, line]));
      for (const event of episode.events) {
        eraEvents += 1;
        eventIds.push(event.id);
        eventsInPeriod.push(event.id);
        if (event.story) eraStories += 1;
        else if (!ERA_STORY_GAPS.has(event.id)) failures.push(`${event.id} is missing a story`);
        checkLevels(failures, event.id, event.levels, event.story, ERA_SHORT_LEVEL_IDS.has(event.id));
        if (event.mapNote) {
          readerJargon(failures, `${event.id}:mapNote`, event.mapNote, new Set());
          if (wordCount(event.mapNote) > 55) failures.push(`${event.id} mapNote is over 55 words`);
          if (event.mapNote.toLowerCase().startsWith('on the map,')) {
            failures.push(`${event.id} mapNote starts with “On the map,”`);
          }
        }
        for (const source of event.sources) checkUrl(failures, `${event.id} source`, source.url);
        for (const tier of ['primary', 'secondary', 'university'] as const) {
          const block = event.levels[tier];
          if (!block) continue;
          for (const slot of SLOTS) readerJargon(failures, `${event.id}:${tier}.${slot}`, block[slot] ?? '', new Set());
        }
        if (event.story) {
          for (const slot of SLOTS) readerJargon(failures, `${event.id}:story.${slot}`, event.story[slot], new Set());
        }
      }
      for (const line of episode.lines) {
        eraLines += 1;
        lineIds.push(line.id);
        linesInPeriod.push(line.id);
        readerJargon(failures, `${line.id}:summary`, line.summary, new Set());
        const kind = line.routeKind ?? (line.waypoints.length <= 1 ? 'site' : 'march');
        if ((kind === 'march' || kind === 'corridor') && line.waypoints.length < 2) {
          failures.push(`${line.id} ${kind} needs at least 2 waypoints`);
        }
        if (line.waypoints.length === 0) failures.push(`${line.id} has no waypoints`);
        line.waypoints.forEach((waypoint, index) => {
          if (typeof waypoint.lat !== 'number' || typeof waypoint.lng !== 'number') {
            failures.push(`${line.id} waypoint ${index} (${waypoint.name}) has no coordinates`);
            return;
          }
          if (!validCoord(waypoint.lat, waypoint.lng)) {
            failures.push(`${line.id} waypoint ${index} coordinates are out of range`);
          }
        });
        for (const source of line.sources) checkUrl(failures, `${line.id} source`, source.url);
      }
      for (const figure of episode.figures) {
        figureIds.push(figure.id);
        figuresInPeriod.push(figure.id);
        for (const tier of ['primary', 'secondary', 'university'] as const) {
          readerJargon(failures, `${figure.id}:bio.${tier}`, figure.bio[tier] ?? '', new Set());
        }
        if (figure.story) {
          readerJargon(failures, `${figure.id}:story`, figure.story, new Set());
          if (/['"]/.test(figure.story)) failures.push(`${figure.id} story uses straight quotes`);
          checkSlot(failures, `${figure.id} story`, figure.story, 'story', false);
          const overlap = jaccard(figure.story, figure.bio.primary);
          if (overlap >= 0.45) {
            failures.push(`${figure.id} story/primary Jaccard is ${overlap.toFixed(2)}; ceiling is under 0.45`);
          }
        }
        for (const source of figure.sources) checkUrl(failures, `${figure.id} source`, source.url);
      }
      for (const link of episode.links) {
        const line = lineById.get(link.lineId);
        if (!line) {
          failures.push(`${period.id} link ${link.lineId} does not match a line in the episode`);
          continue;
        }
        if (!eventSet.has(link.eventId)) {
          failures.push(`${period.id} link ${link.lineId}→${link.eventId} does not match an event in the episode`);
        }
        if (!Number.isInteger(link.at) || link.at < 0 || link.at >= line.waypoints.length) {
          failures.push(`${period.id} link ${link.lineId} at ${link.at} is outside its waypoints`);
        }
      }
    }
    duplicateIds(eventsInPeriod, new Set(), `${period.id} event`, failures);
    duplicateIds(linesInPeriod, new Set(), `${period.id} line`, failures);
    duplicateIds(figuresInPeriod, new Set(), `${period.id} figure`, failures);
  }

  for (const id of ERA_STORY_GAPS) {
    const found = ERA_PERIODS.some((period) =>
      period.episodes.some((episode) => episode.events.some((event) => event.id === id)),
    );
    if (!found) failures.push(`story gap ${id} is not an era event`);
  }

  duplicateIds(eventIds, BOUNDARY_EVENT_IDS, 'era event', failures);
  duplicateIds(lineIds, BOUNDARY_LINE_IDS, 'era line', failures);

  const ww2Ids = EVENTS.map((event) => event.id);
  duplicateIds(ww2Ids, new Set(), 'ww2 event', failures);
  duplicateIds(CAMPAIGN_LINES.map((line) => line.id), new Set(), 'ww2 line', failures);

  const ww2Events = new Set(ww2Ids);
  const ww2Lines = new Map(CAMPAIGN_LINES.map((line) => [line.id, line]));
  for (const event of EVENTS) {
    for (const tier of ['primary', 'secondary', 'university'] as const) {
      const block = event.levels[tier];
      if (!block) {
        failures.push(`${event.id} levels.${tier} is missing`);
        continue;
      }
      for (const slot of SLOTS) {
        const text = block[slot] ?? '';
        const key = `${event.id}:${tier}.${slot}`;
        if (!text.trim()) {
          failures.push(`${key} is empty`);
          continue;
        }
        const count = wordCount(text);
        const [low, high] = BANDS[tier];
        const legacy = WW2_WORD_OVER[key];
        if (legacy !== undefined) {
          if (count > legacy) failures.push(`${key} has ${count} words; legacy ceiling is ${legacy}`);
        } else if (count > high) {
          failures.push(`${key} has ${count} words; ceiling is ${high}`);
        }
        if (tier === 'primary' && count < low && !WW2_PRIMARY_SHORT.has(key)) {
          failures.push(`${key} has ${count} words; floor is ${low}`);
        }
        readerJargon(failures, key, text, WW2_JARGON_KEYS);
      }
    }
    if (event.story) {
      for (const slot of SLOTS) {
        const text = event.story[slot] ?? '';
        if (!text.trim()) failures.push(`${event.id} story.${slot} is empty`);
        else checkSlot(failures, `${event.id} story.${slot}`, text, 'story', false);
        readerJargon(failures, `${event.id}:story.${slot}`, text, WW2_JARGON_KEYS);
      }
    }
    if (event.mapNote) readerJargon(failures, `${event.id}:mapNote`, event.mapNote, WW2_JARGON_KEYS);
  }
  for (const line of CAMPAIGN_LINES) {
    if (line.path.length < 2) failures.push(`${line.id} path needs at least 2 points`);
    line.path.forEach(([lat, lng], index) => {
      if (!validCoord(lat, lng)) failures.push(`${line.id} path[${index}] is out of range`);
    });
    readerJargon(failures, `${line.id}:summary`, line.summary, WW2_JARGON_KEYS);
  }
  for (const link of CAMPAIGN_EVENT_LINKS) {
    const line = ww2Lines.get(link.line);
    if (!line) {
      failures.push(`ww2 link ${link.line} does not match a campaign line`);
      continue;
    }
    if (!ww2Events.has(link.event)) failures.push(`ww2 link ${link.line}→${link.event} does not match an event`);
    if (!Number.isInteger(link.at) || link.at < 0 || link.at >= line.path.length) {
      failures.push(`ww2 link ${link.line} at ${link.at} is outside its path`);
    }
  }
  for (const source of SOURCES) checkUrl(failures, `ww2 source “${source.publisher}”`, source.url);
  checkLineProvenance(failures);
  checkTours(failures);
  checkChains(failures);
  checkSearch(failures);
  checkForkFreeze(failures);
  checkEraBorders(failures);

  if (failures.length > 0) {
    const shown = failures.slice(0, 40);
    console.error(`verify:data failed (${failures.length})`);
    for (const line of shown) console.error(`  ${line}`);
    if (failures.length > shown.length) console.error(`  … ${failures.length - shown.length} more`);
    process.exit(1);
  }

  console.log(
    `verify:data ok — ${PERIODS.length} eras, ${eraEvents} events (${eraStories} stories), ${eraLines} lines, ${EVENTS.length} ww2 events, ${CAMPAIGN_LINES.length} ww2 lines, ${ERA_TOURS.length} tours, ${ERA_CHAINS.length} chains`,
  );
}

main();
