import rawPatches from '@/lib/eras/grok-patches.json';
import type {
  EraDomain,
  EraEvent,
  EraFigure,
  EraLevel,
  EraLevelText,
  EraLine,
  EraLink,
  EraPeriod,
  EraRouteKind,
  EraSource,
  EraWaypoint,
} from '@/lib/eras/types';

interface EventRewrite {
  levels?: Record<EraLevel, EraLevelText>;
  story?: EraLevelText;
  note?: string;
  mapNote?: string;
  sources?: EraSource[];
}

interface LineUpgrade {
  name?: string;
  from?: string;
  to?: string;
  domain?: EraDomain;
  routeKind?: EraRouteKind;
  mover?: string;
  summary?: string;
  waypoints?: EraWaypoint[];
  eventId?: string;
  sources?: EraSource[];
}

interface PeriodAddition {
  events?: EraEvent[];
  lines?: EraLine[];
  links?: EraLink[];
  figures?: EraFigure[];
}

interface PatchStore {
  stories: Record<string, EraLevelText>;
  eventRewrites: Record<string, EventRewrite>;
  lineUpgrades: Record<string, LineUpgrade>;
  additions: Record<string, PeriodAddition>;
}

const PATCHES = rawPatches as unknown as PatchStore;

/**
 * Deterministically overlays gate-validated JSON patches (from Grok 4.7 batches)
 * onto the compiled 12-chapter era periods without requiring agents to hand-edit
 * monolithic 100–368 KB TypeScript fill files.
 */
export function applyEraPatches(periods: EraPeriod[]): EraPeriod[] {
  const stories = PATCHES.stories ?? {};
  const rewrites = PATCHES.eventRewrites ?? {};
  const lineUpgrades = PATCHES.lineUpgrades ?? {};
  const additions = PATCHES.additions ?? {};

  const hasAny =
    Object.keys(stories).length > 0 ||
    Object.keys(rewrites).length > 0 ||
    Object.keys(lineUpgrades).length > 0 ||
    Object.keys(additions).length > 0;

  if (!hasAny) return periods;

  return periods.map((period) => {
    const add = additions[period.id];
    const episodes = period.episodes.map((ep, epIdx) => {
      const events = ep.events.map((ev) => {
        const story = stories[ev.id];
        const rw = rewrites[ev.id];
        if (!story && !rw) return ev;
        return {
          ...ev,
          ...(rw?.levels ? { levels: rw.levels } : {}),
          ...(rw?.note !== undefined ? { note: rw.note } : {}),
          ...(rw?.mapNote !== undefined ? { mapNote: rw.mapNote } : {}),
          ...(rw?.sources ? { sources: rw.sources } : {}),
          ...(story ? { story } : rw?.story ? { story: rw.story } : {}),
        };
      });

      let links = ep.links;
      const lines = ep.lines.map((line) => {
        const up = lineUpgrades[line.id];
        if (!up) return line;
        const merged: EraLine = {
          ...line,
          ...(up.name ? { name: up.name } : {}),
          ...(up.from ? { from: up.from } : {}),
          ...(up.to ? { to: up.to } : {}),
          ...(up.domain ? { domain: up.domain } : {}),
          ...(up.routeKind ? { routeKind: up.routeKind } : {}),
          ...(up.mover ? { mover: up.mover } : {}),
          ...(up.summary ? { summary: up.summary } : {}),
          ...(up.waypoints ? { waypoints: up.waypoints } : {}),
          ...(up.sources ? { sources: up.sources } : {}),
        };
        if (up.waypoints && up.waypoints.length > 0) {
          const existingLink = links.find((l) => l.lineId === line.id);
          const targetEventId = up.eventId ?? existingLink?.eventId;
          if (targetEventId) {
            links = [
              ...links.filter((l) => l.lineId !== line.id),
              ...up.waypoints.map((_, at) => ({
                lineId: line.id,
                eventId: targetEventId,
                at,
              })),
            ];
          }
        }
        return merged;
      });

      if (epIdx === 0 && add) {
        return {
          ...ep,
          events: add.events?.length ? [...events, ...add.events] : events,
          lines: add.lines?.length ? [...lines, ...add.lines] : lines,
          links: add.links?.length ? [...links, ...add.links] : links,
          figures: add.figures?.length ? [...ep.figures, ...add.figures] : ep.figures,
        };
      }

      return { ...ep, events, lines, links };
    });

    return { ...period, episodes };
  });
}
