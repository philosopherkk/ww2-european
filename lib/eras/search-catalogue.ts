import { ERA_PERIOD_CATALOGUE, ERA_PERIODS, eraPlainName } from '@/lib/eras';
import { eraKindLabel, eraLongDate } from '@/lib/eras/format';
import type { EraSearchRecord } from '@/lib/eras/search';
import type { EraEvent, EraFigure } from '@/lib/eras/types';

function incidentMeta(event: EraEvent): string {
  const place = event.countries.join(' · ');
  return `${eraLongDate(event.date, event.precision)} · ${eraKindLabel(event.kind)} · ${place}`;
}

function personMeta(figure: EraFigure): string {
  const place =
    figure.allegiance === figure.country ? figure.country : `${figure.country} · ${figure.allegiance}`;
  return `${figure.role} · ${place}`;
}

/** Names, years, and places for every era, without the long readings. */
export function buildEraSearchCatalogue(): EraSearchRecord[] {
  const records: EraSearchRecord[] = [];
  const seenEvents = new Set<string>();
  const seenFigures = new Set<string>();
  for (const period of ERA_PERIODS) {
    const plain = eraPlainName(period.id);
    const label = ERA_PERIOD_CATALOGUE[period.id].label;
    for (const episode of period.episodes) {
      for (const event of episode.events) {
        const key = `${period.id}:${event.id}`;
        if (seenEvents.has(key)) continue;
        seenEvents.add(key);
        records.push({
          kind: 'incident',
          id: event.id,
          periodId: period.id,
          plain,
          label,
          title: event.title,
          meta: incidentMeta(event),
        });
      }
      for (const figure of episode.figures) {
        const key = `${period.id}:${figure.id}`;
        if (seenFigures.has(key)) continue;
        seenFigures.add(key);
        records.push({
          kind: 'person',
          id: figure.id,
          periodId: period.id,
          plain,
          label,
          title: figure.name,
          meta: personMeta(figure),
        });
      }
    }
  }
  return records;
}
