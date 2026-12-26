/** Query string for an era page. Keys stay in this order so a copied link is stable. */
export interface EraShareState {
  level?: string;
  year?: number;
  eventId?: string | null;
  figureId?: string | null;
  tourId?: string | null;
  stop?: number;
  extent?: string | null;
}

export const ERA_SHARE_EXTENTS = ['america', 'asia', 'africa', 'oceania', 'world'] as const;

export type EraShareExtent = (typeof ERA_SHARE_EXTENTS)[number];

export function isEraShareExtent(value: string | null): value is EraShareExtent {
  return ERA_SHARE_EXTENTS.some((item) => item === value);
}

export function eraShareSearch(state: EraShareState): string {
  const params = new URLSearchParams();
  if (state.level) params.set('level', state.level);
  if (state.year != null && Number.isFinite(state.year)) params.set('year', String(state.year));
  if (state.eventId) params.set('event', state.eventId);
  else if (state.figureId) params.set('figure', state.figureId);
  if (state.tourId) {
    params.set('tour', state.tourId);
    const stop = state.stop ?? 0;
    if (Number.isInteger(stop) && stop >= 0) params.set('stop', String(stop));
  }
  if (state.extent && state.extent !== 'auto') params.set('extent', state.extent);
  const query = params.toString();
  return query ? `?${query}` : '';
}

/** Page title before the site suffix. Uses names already on the tour or the event. */
export function eraShareTitle(input: {
  periodLabel: string;
  tourTitle?: string;
  eventTitle?: string;
  fallback: string;
}): string {
  if (input.tourTitle && input.eventTitle) return `${input.tourTitle}: ${input.eventTitle}`;
  return input.tourTitle ?? input.eventTitle ?? (input.fallback || input.periodLabel);
}
