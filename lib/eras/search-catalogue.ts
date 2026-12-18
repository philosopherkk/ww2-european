import { CAMPAIGN_LINES, type CampaignLine } from '@/lib/data/campaigns';
import { LINKS_BY_EVENT } from '@/lib/data/campaign-events';
import { EVENTS } from '@/lib/data/events';
import { FIGURE_NAME_BY_ID } from '@/lib/data/figure-names';
import { FIGURES } from '@/lib/data/figures';
import { continentsForEraFronts, continentsForWw2Fronts, isOceaniaPoint, type SearchContinent } from '@/lib/continents';
import { ERA_PERIOD_CATALOGUE, ERA_PERIODS, eraPlainName } from '@/lib/eras';
import { eraKindLabel, eraLongDate, eraYearNumber } from '@/lib/eras/format';
import {
  centuryOfYear,
  searchKindLabel,
  type EraSearchRecord,
  type SearchDomain,
} from '@/lib/eras/search';
import type { EraLine, EraLink } from '@/lib/eras/types';
import { lineDomainOf, longDate } from '@/lib/site';

function incidentMeta(date: string, precision: 'day' | 'month' | 'year', kindLabel: string, places: string[]): string {
  const place = places.join(' · ');
  return `${eraLongDate(date, precision)} · ${kindLabel} · ${place}`;
}

function pushDomain(list: SearchDomain[], domain: SearchDomain) {
  if (!list.includes(domain)) list.push(domain);
}

function eraDomains(eventId: string, lineById: Map<string, EraLine>, links: readonly EraLink[]): SearchDomain[] {
  const domains: SearchDomain[] = [];
  for (const link of links) {
    if (link.eventId !== eventId) continue;
    const line = lineById.get(link.lineId);
    if (!line) continue;
    pushDomain(domains, line.domain);
  }
  return domains;
}

function eraContinents(
  fronts: Parameters<typeof continentsForEraFronts>[0],
  eventId: string,
  lineById: Map<string, EraLine>,
  links: readonly EraLink[],
): SearchContinent[] {
  const continents = continentsForEraFronts(fronts);
  for (const link of links) {
    if (link.eventId !== eventId) continue;
    const waypoint = lineById.get(link.lineId)?.waypoints[link.at];
    if (!waypoint || typeof waypoint.lat !== 'number' || typeof waypoint.lng !== 'number') continue;
    if (isOceaniaPoint(waypoint.lat, waypoint.lng) && !continents.includes('oceania')) continents.push('oceania');
  }
  return continents;
}

function ww2Domains(eventId: string, lineById: Map<string, CampaignLine>): SearchDomain[] {
  const domains: SearchDomain[] = [];
  for (const link of LINKS_BY_EVENT[eventId] ?? []) {
    const line = lineById.get(link.line);
    if (!line) continue;
    pushDomain(domains, lineDomainOf(line));
  }
  return domains;
}

/** Names, years, places, and filters for every era and for the Second World War. */
export function buildEraSearchCatalogue(): EraSearchRecord[] {
  const records: EraSearchRecord[] = [];
  const seenEvents = new Set<string>();
  const seenFigures = new Set<string>();
  for (const period of ERA_PERIODS) {
    const plain = eraPlainName(period.id);
    const label = ERA_PERIOD_CATALOGUE[period.id].label;
    const figureNames = new Map<string, string>();
    for (const episode of period.episodes) {
      for (const figure of episode.figures) figureNames.set(figure.id, figure.name);
    }
    for (const episode of period.episodes) {
      const lineById = new Map(episode.lines.map((line) => [line.id, line]));
      for (const event of episode.events) {
        const key = `${period.id}:${event.id}`;
        if (seenEvents.has(key)) continue;
        seenEvents.add(key);
        const year = eraYearNumber(event.date);
        const commanders = event.figures.flatMap((id) => {
          const name = figureNames.get(id);
          return name ? [name] : [];
        });
        records.push({
          kind: 'incident',
          id: event.id,
          periodId: period.id,
          plain,
          label,
          title: event.title,
          meta: incidentMeta(event.date, event.precision, eraKindLabel(event.kind), event.countries),
          year: Number.isFinite(year) ? year : null,
          century: centuryOfYear(year),
          continents: eraContinents(event.fronts, event.id, lineById, episode.links),
          domains: eraDomains(event.id, lineById, episode.links),
          commanders,
          eventKind: event.kind,
          kindLabel: searchKindLabel(event.kind),
        });
      }
      for (const figure of episode.figures) {
        const key = `${period.id}:${figure.id}`;
        if (seenFigures.has(key)) continue;
        seenFigures.add(key);
        const place =
          figure.allegiance === figure.country ? figure.country : `${figure.country} · ${figure.allegiance}`;
        records.push({
          kind: 'person',
          id: figure.id,
          periodId: period.id,
          plain,
          label,
          title: figure.name,
          meta: `${figure.role} · ${place}`,
          year: null,
          century: null,
          continents: [],
          domains: [],
          commanders: [],
        });
      }
    }
  }

  const ww2Lines = new Map(CAMPAIGN_LINES.map((line) => [line.id, line]));
  const seenWw2 = new Set<string>();
  for (const event of EVENTS) {
    if (seenWw2.has(event.id)) continue;
    seenWw2.add(event.id);
    const year = Number(event.date.slice(0, 4));
    const commanders = (event.figures ?? []).flatMap((id) => {
      const name = FIGURE_NAME_BY_ID[id];
      return name ? [name] : [];
    });
    records.push({
      kind: 'incident',
      id: event.id,
      periodId: 'ww2',
      plain: 'Second World War',
      label: '1937–1945',
      title: event.title,
      meta: `${longDate(event.date, event.precision)} · ${searchKindLabel(event.kind)} · ${event.countries.join(' · ')}`,
      year: Number.isFinite(year) ? year : null,
      century: centuryOfYear(year),
      continents: continentsForWw2Fronts(event.fronts),
      domains: ww2Domains(event.id, ww2Lines),
      commanders,
      eventKind: event.kind,
      kindLabel: searchKindLabel(event.kind),
      month: event.date.slice(0, 7),
    });
  }
  const seenWw2People = new Set<string>();
  for (const figure of FIGURES) {
    if (seenWw2People.has(figure.id)) continue;
    seenWw2People.add(figure.id);
    records.push({
      kind: 'person',
      id: figure.id,
      periodId: 'ww2',
      plain: 'Second World War',
      label: '1937–1945',
      title: figure.name,
      meta: `${figure.role} · ${figure.country}`,
      year: null,
      century: null,
      continents: [],
      domains: [],
      commanders: [],
    });
  }
  return records;
}
