import type { EraPeriod } from '@/lib/eras/types';

/**
 * Cards already include their stories and rewrites. The chapter flattener keeps
 * one link for each line and event, so a march with two towns still needs its
 * second link attached after that flatten.
 */
const WAYPOINT_LINKS: Record<string, string> = {
  rim_sin_isin_place: 'rim_sin_isin',
};

export function applyEraPatches(periods: EraPeriod[]): EraPeriod[] {
  return periods.map((period) => {
    let periodChanged = false;
    const episodes = period.episodes.map((episode) => {
      let links = episode.links;
      let changed = false;
      for (const line of episode.lines) {
        const eventId = WAYPOINT_LINKS[line.id];
        if (!eventId || line.waypoints.length === 0) continue;
        changed = true;
        links = [
          ...links.filter((link) => link.lineId !== line.id),
          ...line.waypoints.map((_, at) => ({
            lineId: line.id,
            eventId,
            at,
          })),
        ];
      }
      if (!changed) return episode;
      periodChanged = true;
      return { ...episode, links };
    });
    return periodChanged ? { ...period, episodes } : period;
  });
}
