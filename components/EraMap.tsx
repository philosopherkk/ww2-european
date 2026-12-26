'use client';

import { Fragment, memo, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  CircleMarker,
  GeoJSON,
  MapContainer,
  Marker,
  Pane,
  Polyline,
  Popup,
  TileLayer,
  Tooltip,
  useMap,
} from 'react-leaflet';
import L from 'leaflet';
import { ChevronDown, Layers, ListTree } from 'lucide-react';
import { REGION_BY_ID } from '@/lib/regions';
import {
  ERA_BORDER_MANIFEST_URL,
  ERA_BORDER_NOTE,
  eraRealmFill,
  nearestEraBorderSnapshot,
  type EraBorderCollection,
  type EraBorderManifest,
} from '@/lib/eras/era-borders';
import type { EraEventSummary } from '@/lib/eras/period-summary';
import type { EraLine, EraLink, EraRouteKind } from '@/lib/eras/types';

/** Colourblind-safe cartographic palette for distinguishing opposing movers in the same view. */
const MOVER_PALETTE = [
  '#1e3a5f', // deep navy
  '#991b1b', // crimson
  '#0f766e', // teal
  '#b45309', // burnt ochre
  '#6d28d9', // indigo
  '#3f6212', // olive
  '#9a3412', // rust
  '#0369a1', // cerulean
];

const AMERICA_BOUNDS = REGION_BY_ID.america.bounds;
const EUROPE_DEFAULT: [number, number] = [50, 10];
const HOVER_WEIGHT = 22;

export type EraMapExtent = 'auto' | 'america' | 'asia' | 'africa' | 'oceania' | 'world';

interface Placed {
  name: string;
  at: number;
  lat: number;
  lng: number;
  eventId?: string;
}

/** Cache DivIcons by HTML string so Leaflet never replaces the DOM node mid-click (same fix as MapBrowser). */
const DIV_ICONS = new Map<string, L.DivIcon>();
function cachedDivIcon(html: string): L.DivIcon {
  let icon = DIV_ICONS.get(html);
  if (!icon) {
    if (DIV_ICONS.size > 500) DIV_ICONS.clear();
    icon = L.divIcon({ className: '', html, iconSize: [0, 0] });
    DIV_ICONS.set(html, icon);
  }
  return icon;
}

function hashMover(mover: string): number {
  let h = 2166136261;
  for (let i = 0; i < mover.length; i += 1) {
    h ^= mover.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

function effectiveRouteKind(line: EraLine, pointCount: number): EraRouteKind {
  if (line.routeKind) return line.routeKind;
  return pointCount >= 2 ? 'march' : 'site';
}

function linkAtIndex(links: EraLink[]): Map<string, string> {
  const map = new Map<string, string>();
  for (const link of links) {
    const key = `${link.lineId}:${link.at}`;
    if (!map.has(key)) map.set(key, link.eventId);
  }
  return map;
}

function placedOn(line: EraLine, linkAt: Map<string, string>): Placed[] {
  const out: Placed[] = [];
  line.waypoints.forEach((waypoint, at) => {
    if (typeof waypoint.lat !== 'number' || typeof waypoint.lng !== 'number') return;
    out.push({
      name: waypoint.name,
      at,
      lat: waypoint.lat,
      lng: waypoint.lng,
      eventId: linkAt.get(`${line.id}:${at}`),
    });
  });
  return out;
}

/**
 * Purely visual gentle curve for sea routes between two waypoints so voyages
 * visually distinguish themselves from straight land marches without inventing
 * historical waypoints. Endpoints remain exact.
 */
function seaCurvePath(points: [number, number][]): [number, number][] {
  if (points.length < 2) return points;
  const out: [number, number][] = [points[0]];
  const steps = 14;
  for (let i = 0; i < points.length - 1; i += 1) {
    const [lat1, lng1] = points[i];
    const [lat2, lng2] = points[i + 1];
    const dLat = lat2 - lat1;
    const dLng = lng2 - lng1;
    const dist = Math.hypot(dLat, dLng);
    if (dist < 0.35) {
      out.push(points[i + 1]);
      continue;
    }
    const midLat = (lat1 + lat2) / 2;
    const midLng = (lng1 + lng2) / 2;
    const offset = Math.min(dist * 0.14, 3.2);
    const ctrlLat = midLat + (-dLng / dist) * offset;
    const ctrlLng = midLng + (dLat / dist) * offset;
    for (let s = 1; s <= steps; s += 1) {
      const t = s / steps;
      const mt = 1 - t;
      out.push([
        mt * mt * lat1 + 2 * mt * t * ctrlLat + t * t * lat2,
        mt * mt * lng1 + 2 * mt * t * ctrlLng + t * t * lng2,
      ]);
    }
  }
  return out;
}

/** Screen-space bearing (degrees clockwise from north) from a -> b for rotating an SVG arrowhead. */
function bearingDeg(a: [number, number], b: [number, number]): number {
  const cosLat = Math.cos((((a[0] + b[0]) / 2) * Math.PI) / 180);
  const dx = (b[1] - a[1]) * cosLat;
  const dy = b[0] - a[0];
  return (Math.atan2(dx, dy) * 180) / Math.PI;
}

function arrowIcon(color: string, deg: number, opacity: number): L.DivIcon {
  const rounded = Math.round(deg / 3) * 3;
  const op = opacity < 0.5 ? '0.35' : '1';
  const html = `<span class="era-map-chevron" style="position:absolute;transform:translate(-50%,-50%) rotate(${rounded}deg);opacity:${op};pointer-events:none;display:block;width:18px;height:18px"><svg width="18" height="18" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 1 L14 13 L8 10 L2 13 Z" fill="${color}" stroke="#ffffff" stroke-width="1.4" stroke-linejoin="round"/></svg></span>`;
  return cachedDivIcon(html);
}

/** Places evenly spaced chevrons along a march so direction stays readable after pan and zoom. */
function marchChevrons(path: [number, number][]): { pos: [number, number]; deg: number }[] {
  if (path.length < 2) return [];
  const segs: { a: [number, number]; b: [number, number]; len: number }[] = [];
  let total = 0;
  for (let i = 0; i < path.length - 1; i += 1) {
    const a = path[i];
    const b = path[i + 1];
    const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
    if (len <= 0) continue;
    segs.push({ a, b, len });
    total += len;
  }
  if (total <= 0 || segs.length === 0) return [];
  const count = path.length === 2 ? 2 : Math.min(4, Math.max(2, path.length - 1));
  const out: { pos: [number, number]; deg: number }[] = [];
  for (let n = 1; n <= count; n += 1) {
    const target = (total * n) / (count + 1);
    let walked = 0;
    for (const seg of segs) {
      if (walked + seg.len < target && seg !== segs[segs.length - 1]) {
        walked += seg.len;
        continue;
      }
      const t = Math.min(1, Math.max(0, (target - walked) / seg.len));
      out.push({
        pos: [seg.a[0] + (seg.b[0] - seg.a[0]) * t, seg.a[1] + (seg.b[1] - seg.a[1]) * t],
        deg: bearingDeg(seg.a, seg.b),
      });
      break;
    }
  }
  return out;
}

function stepPinIcon(label: string, color: string, active: boolean): L.DivIcon {
  const ring = active ? '0 0 0 3px #fbbf24, 0 1px 4px rgba(0,0,0,.45)' : '0 1px 4px rgba(0,0,0,.45)';
  const html = `<span style="position:absolute;transform:translate(-50%,-50%);display:grid;place-items:center;min-width:20px;height:20px;padding:0 4px;box-sizing:border-box;border:2px solid #ffffff;border-radius:999px;background:${color};color:#ffffff;font:700 10px/1 system-ui,sans-serif;white-space:nowrap;box-shadow:${ring}">${label}</span>`;
  return cachedDivIcon(html);
}

function Frame({
  extent,
  box,
  yearPoints,
  activePoints,
  allPoints,
  tourPoints,
}: {
  extent: EraMapExtent;
  box: [[number, number], [number, number]] | null;
  yearPoints: [number, number][];
  activePoints: [number, number][];
  allPoints: [number, number][];
  tourPoints: [number, number][];
}) {
  const map = useMap();
  const flown = useRef('');
  useEffect(() => {
    const frame = () => {
      map.invalidateSize();
      switch (extent) {
        case 'america':
          map.fitBounds(AMERICA_BOUNDS, { padding: [12, 12], animate: false });
          return;
        case 'asia':
        case 'africa':
        case 'oceania':
          if (box) map.fitBounds(box, { padding: [12, 12], animate: false });
          return;
        case 'world':
          if (allPoints.length > 0) map.fitBounds(allPoints, { padding: [28, 28], maxZoom: 4, animate: false });
          else map.setView([20, 10], 2, { animate: false });
          return;
        case 'auto': {
          if (tourPoints.length > 0) {
            const key = tourPoints.map((point) => point.join(',')).join('|');
            const padding: [number, number] = [36, 36];
            const maxZoom = tourPoints.length === 1 ? 6 : 8;
            if (flown.current !== key) {
              flown.current = key;
              map.flyToBounds(tourPoints, { padding, maxZoom, duration: 1.05 });
            } else {
              map.fitBounds(tourPoints, { padding, maxZoom, animate: false });
            }
            return;
          }
          flown.current = '';
          const pts = activePoints.length > 0 ? activePoints : yearPoints;
          if (pts.length === 0) {
            map.setView(EUROPE_DEFAULT, 4, { animate: false });
            return;
          }
          map.fitBounds(pts, { padding: [28, 28], maxZoom: pts.length === 1 ? 6 : 8, animate: false });
          return;
        }
        default: {
          const exhaustive: never = extent;
          void exhaustive;
        }
      }
    };
    frame();
    window.addEventListener('resize', frame);
    return () => window.removeEventListener('resize', frame);
  }, [map, extent, box, yearPoints, activePoints, allPoints, tourPoints]);
  return null;
}

function EraMap({
  lines,
  links,
  events = [],
  activeEventId,
  yearEventIds,
  extent,
  box = null,
  tourLineIds = [],
  year = null,
  onPickEvent,
}: {
  lines: EraLine[];
  links: EraLink[];
  events?: EraEventSummary[];
  activeEventId: string | null;
  yearEventIds: string[];
  extent: EraMapExtent;
  box?: [[number, number], [number, number]] | null;
  /** Lines of the guided tour up to the current stop. The last id is the one in view. */
  tourLineIds?: readonly string[];
  /** Year on the era slider, used to pick the nearest historical-realm snapshot. */
  year?: number | null;
  onPickEvent: (id: string) => void;
}) {
  const [hoverLineId, setHoverLineId] = useState<string | null>(null);
  const [openLineId, setOpenLineId] = useState<string | null>(null);
  const [keyOpen, setKeyOpen] = useState(false);
  const [realmsOn, setRealmsOn] = useState(false);
  const [realmManifest, setRealmManifest] = useState<EraBorderManifest | null>(null);
  const [realmData, setRealmData] = useState<EraBorderCollection | null>(null);
  const [realmError, setRealmError] = useState<string | null>(null);

  const eventById = useMemo(() => new Map(events.map((e) => [e.id, e])), [events]);
  const linkAt = useMemo(() => linkAtIndex(links), [links]);

  const drawn = useMemo(
    () =>
      lines.map((line) => {
        const points = placedOn(line, linkAt);
        const routeKind = effectiveRouteKind(line, points.length);
        const rawPath = points.map((p) => [p.lat, p.lng] as [number, number]);
        const renderPath =
          routeKind === 'march' && line.domain === 'sea' && rawPath.length >= 2
            ? seaCurvePath(rawPath)
            : rawPath;
        const linkedEventIds = Array.from(
          new Set(points.map((p) => p.eventId).filter((id): id is string => Boolean(id)))
        );
        const linkedEvents = linkedEventIds
          .map((id) => eventById.get(id))
          .filter((ev): ev is EraEventSummary => Boolean(ev));
        const chevrons = routeKind === 'march' ? marchChevrons(renderPath) : [];
        const routeLabel =
          routeKind === 'corridor'
            ? 'Disputed field corridor'
            : line.domain === 'sea'
              ? 'Sea route'
              : 'Land march';
        const dateSpan = line.from === line.to ? line.from : `${line.from} to ${line.to}`;
        return {
          line,
          points,
          routeKind,
          rawPath,
          renderPath,
          linkedEventIds,
          linkedEvents,
          chevrons,
          routeLabel,
          dateSpan,
        };
      }),
    [lines, linkAt, eventById]
  );

  const yearIds = useMemo(() => new Set(yearEventIds), [yearEventIds]);

  // Assign distinct deterministic colours to movers visible in the active year (and fall back cleanly for others)
  const moverColors = useMemo(() => {
    const map = new Map<string, string>();
    const yearMovers: string[] = [];
    for (const item of drawn) {
      const inYear = item.linkedEventIds.some((id) => yearIds.has(id));
      if (inYear && item.line.mover && !yearMovers.includes(item.line.mover)) {
        yearMovers.push(item.line.mover);
      }
    }
    yearMovers.forEach((mover, idx) => {
      map.set(mover, MOVER_PALETTE[idx % MOVER_PALETTE.length]);
    });
    for (const item of drawn) {
      const m = item.line.mover || 'Movement';
      if (!map.has(m)) {
        map.set(m, MOVER_PALETTE[hashMover(m) % MOVER_PALETTE.length]);
      }
    }
    return map;
  }, [drawn, yearIds]);

  const allPoints = useMemo<[number, number][]>(
    () => drawn.flatMap((item) => item.points.map((point) => [point.lat, point.lng] as [number, number])),
    [drawn]
  );
  const yearPoints = useMemo<[number, number][]>(
    () =>
      drawn.flatMap((item) =>
        item.points
          .filter((point) => point.eventId != null && yearIds.has(point.eventId))
          .map((point) => [point.lat, point.lng] as [number, number])
      ),
    [drawn, yearIds]
  );
  const activePoints = useMemo<[number, number][]>(
    () =>
      activeEventId == null
        ? []
        : drawn.flatMap((item) =>
            item.points
              .filter((point) => point.eventId === activeEventId)
              .map((point) => [point.lat, point.lng] as [number, number])
          ),
    [drawn, activeEventId]
  );
  const revealedLineIds = useMemo(() => new Set(tourLineIds), [tourLineIds]);
  const tourCurrentId = tourLineIds.length > 0 ? tourLineIds[tourLineIds.length - 1] : null;
  const tourPoints = useMemo<[number, number][]>(() => {
    if (!tourCurrentId) return [];
    const item = drawn.find((entry) => entry.line.id === tourCurrentId);
    if (!item) return [];
    return item.points.map((point) => [point.lat, point.lng] as [number, number]);
  }, [drawn, tourCurrentId]);

  // Visible-year summary for the floating map key
  const keyItems = useMemo(() => {
    const inYear = drawn.filter((item) => item.linkedEventIds.some((id) => yearIds.has(id)));
    const movers = Array.from(new Set(inYear.map((item) => item.line.mover).filter(Boolean)));
    const hasLandMarch = inYear.some((i) => i.routeKind === 'march' && i.line.domain === 'land');
    const hasSeaRoute = inYear.some((i) => i.routeKind === 'march' && i.line.domain === 'sea');
    const hasCorridor = inYear.some((i) => i.routeKind === 'corridor');
    const hasSite = inYear.some((i) => i.routeKind === 'site' || i.points.length === 1);
    return { movers, hasLandMarch, hasSeaRoute, hasCorridor, hasSite };
  }, [drawn, yearIds]);

  const focusedLineId = hoverLineId ?? openLineId;
  const activeLineIds = useMemo(() => {
    const ids = new Set<string>();
    if (focusedLineId) ids.add(focusedLineId);
    if (activeEventId) {
      for (const item of drawn) {
        if (item.linkedEventIds.includes(activeEventId)) ids.add(item.line.id);
      }
    }
    return ids;
  }, [focusedLineId, activeEventId, drawn]);

  const handleMouseOver = useCallback((id: string) => setHoverLineId(id), []);
  const handleMouseOut = useCallback(() => setHoverLineId(null), []);

  useEffect(() => {
    let cancelled = false;
    fetch(ERA_BORDER_MANIFEST_URL)
      .then((r) => {
        if (!r.ok) throw new Error(`${r.status} ${r.statusText}`);
        return r.json();
      })
      .then((json: EraBorderManifest) => {
        if (!cancelled) setRealmManifest(json);
      })
      .catch((e: unknown) => {
        if (!cancelled) setRealmError(e instanceof Error ? e.message : String(e));
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const realmSnapshot = useMemo(() => {
    if (year == null || !realmManifest) return null;
    return nearestEraBorderSnapshot(year, realmManifest.snapshots);
  }, [year, realmManifest]);

  useEffect(() => {
    if (!realmsOn || !realmSnapshot) return;
    let cancelled = false;
    fetch(realmSnapshot.file)
      .then((r) => {
        if (!r.ok) throw new Error(`${r.status} ${r.statusText}`);
        return r.json();
      })
      .then((json: EraBorderCollection) => {
        if (!cancelled) {
          setRealmData(json);
          setRealmError(null);
        }
      })
      .catch((e: unknown) => {
        if (!cancelled) setRealmError(e instanceof Error ? e.message : String(e));
      });
    return () => {
      cancelled = true;
    };
  }, [realmsOn, realmSnapshot]);

  const visibleRealms =
    realmsOn && realmSnapshot && realmData && realmData.year === realmSnapshot.year ? realmData : null;

  const center: [number, number] = yearPoints[0] ?? EUROPE_DEFAULT;
  const zoom = yearPoints.length > 0 ? 6 : 4;
  const showKey =
    keyItems.movers.length > 0 ||
    keyItems.hasLandMarch ||
    keyItems.hasSeaRoute ||
    keyItems.hasCorridor ||
    keyItems.hasSite;

  return (
    <div className="relative h-full w-full">
      <MapContainer
        center={center}
        zoom={zoom}
        scrollWheelZoom
        className="h-full w-full rounded-xl"
        aria-label="Map of the campaign"
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        />
        {visibleRealms && realmSnapshot && (
          <Pane name="era-realms" style={{ zIndex: 350 }}>
            <GeoJSON
              key={realmSnapshot.file}
              data={visibleRealms as unknown as GeoJSON.GeoJsonObject}
              style={(feature) => {
                const subject = String(feature?.properties?.subject ?? feature?.properties?.name ?? 'Realm');
                const fill = eraRealmFill(subject);
                return {
                  color: fill,
                  weight: 1,
                  opacity: 0.7,
                  fillColor: fill,
                  fillOpacity: 0.18,
                };
              }}
              onEachFeature={(feature, layer) => {
                const name = String(feature.properties?.name ?? 'Realm');
                const subject = String(feature.properties?.subject ?? name);
                const label = subject !== name ? `${name} · ${subject}` : name;
                layer.bindTooltip(label, { sticky: true });
              }}
            />
          </Pane>
        )}
        <Frame
          extent={extent}
          box={box}
          yearPoints={yearPoints}
          activePoints={activePoints}
          allPoints={allPoints}
          tourPoints={tourPoints}
        />
        {drawn.map(({ line, points, routeKind, rawPath, renderPath, linkedEventIds, linkedEvents, chevrons, routeLabel, dateSpan }) => {
          const color = moverColors.get(line.mover || 'Movement') ?? MOVER_PALETTE[0];
          const inYear = linkedEventIds.some((id) => yearIds.has(id));
          const onTour = revealedLineIds.has(line.id);
          const isCurrent = line.id === tourCurrentId;
          const active = activeLineIds.has(line.id) || isCurrent;
          const dimmed =
            revealedLineIds.size > 0 ? !onTour && !active : activeLineIds.size > 0 ? !active : yearIds.size > 0 && !inYear;
          const opacity = isCurrent || active ? 1 : onTour ? 0.8 : dimmed ? 0.22 : 0.9;
          const dashArray =
            routeKind === 'corridor'
              ? '3 7'
              : line.domain === 'sea'
                ? '8 6'
                : undefined;

          return (
            <Fragment key={line.id}>
              {renderPath.length > 1 && (
                <>
                  <Polyline
                    positions={renderPath}
                    interactive={false}
                    pathOptions={{
                      color,
                      weight: isCurrent ? 6 : onTour ? 4.5 : active ? 5.5 : 3.5,
                      opacity,
                      dashArray,
                      lineCap: 'round',
                    }}
                  />
                  {/* Wide invisible hit target matching MapBrowser so lines are easy to hover/tap */}
                  <Polyline
                    positions={renderPath}
                    pathOptions={{ color, weight: HOVER_WEIGHT, opacity: 0, lineCap: 'round' }}
                    eventHandlers={{
                      mouseover: () => handleMouseOver(line.id),
                      mouseout: handleMouseOut,
                      popupopen: () => setOpenLineId(line.id),
                      popupclose: () => setOpenLineId((cur) => (cur === line.id ? null : cur)),
                    }}
                  >
                    <Tooltip sticky>
                      <span className="block text-xs font-semibold">{line.name}</span>
                      <span className="block text-[10px] font-medium text-stone-700">
                        {line.mover} · {routeLabel} · {dateSpan}
                      </span>
                    </Tooltip>
                    <Popup className="map-popup">
                      <div className="space-y-1.5 text-sm [&_p]:!my-0">
                        <p className="text-base font-semibold leading-snug">{line.name}</p>
                        <p className="text-xs font-medium uppercase tracking-wide" style={{ color }}>
                          {line.mover} · {routeLabel}
                        </p>
                        <p className="text-xs text-stone-600">{dateSpan}</p>
                        <p className="pt-0.5 text-xs leading-relaxed text-stone-800">{line.summary}</p>
                        {linkedEvents.length > 0 && (
                          <div className="pt-1">
                            {linkedEvents.map((ev) => (
                              <div key={ev.id} className="space-y-0.5">
                                <button
                                  type="button"
                                  onClick={() => onPickEvent(ev.id)}
                                  className="inline-block py-0.5 text-left text-xs font-medium text-sky-800 underline decoration-sky-800/40 underline-offset-2 hover:decoration-sky-800"
                                >
                                  {ev.title}
                                </button>
                                {ev.mapNote && (
                                  <p className="text-[11px] leading-snug text-stone-600">{ev.mapNote}</p>
                                )}
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </Popup>
                  </Polyline>
                </>
              )}

              {chevrons.map((chevron, chevronIdx) => (
                <Marker
                  key={`${line.id}-chevron-${chevronIdx}`}
                  position={chevron.pos}
                  interactive={false}
                  zIndexOffset={active ? 600 : 200}
                  icon={arrowIcon(color, chevron.deg, opacity)}
                />
              ))}

              {points.map((point, idx) => {
                const isPointActive =
                  active || (point.eventId != null && point.eventId === activeEventId);
                const isMulti = rawPath.length > 1;
                const isOrigin = isMulti && idx === 0 && routeKind === 'march';

                // On active multi-waypoint marches, render numbered sequence badges (1, 2, 3…)
                if (isMulti && active) {
                  return (
                    <Marker
                      key={`${line.id}-step-${point.at}`}
                      position={[point.lat, point.lng]}
                      zIndexOffset={1000 + idx}
                      icon={stepPinIcon(String(idx + 1), color, point.eventId === activeEventId)}
                      eventHandlers={{
                        click: () => {
                          if (point.eventId) onPickEvent(point.eventId);
                        },
                      }}
                    >
                      <Tooltip direction="top" offset={[0, -10]} opacity={1}>
                        <span className="text-xs font-semibold">
                          {idx + 1}. {point.name}
                        </span>
                      </Tooltip>
                      <Popup>
                        <strong>
                          {idx + 1}. {point.name}
                        </strong>
                        <p className="mt-1 text-xs text-stone-600">{line.name}</p>
                      </Popup>
                    </Marker>
                  );
                }

                return (
                  <CircleMarker
                    key={`${line.id}-${point.at}`}
                    center={[point.lat, point.lng]}
                    radius={isPointActive ? 11 : isOrigin ? 7 : 8}
                    pathOptions={{
                      color,
                      weight: isOrigin ? 2.5 : 2,
                      opacity,
                      fillColor: isPointActive ? '#fbbf24' : isOrigin ? '#ffffff' : '#ffffff',
                      fillOpacity: dimmed ? 0.45 : 1,
                    }}
                    eventHandlers={{
                      click: () => {
                        if (point.eventId) onPickEvent(point.eventId);
                      },
                    }}
                  >
                    <Tooltip direction="top" offset={[0, -6]} opacity={1}>
                      <span className="text-xs font-semibold">{point.name}</span>
                      {line.mover && (
                        <span className="block text-[10px] text-stone-600">{line.mover}</span>
                      )}
                    </Tooltip>
                    <Popup>
                      <strong>{point.name}</strong>
                      <p className="mt-1 text-xs text-stone-700">{line.summary}</p>
                    </Popup>
                  </CircleMarker>
                );
              })}
            </Fragment>
          );
        })}
      </MapContainer>

      <div className="absolute right-2 top-2 z-[450] flex max-w-[min(70%,14rem)] flex-col items-end gap-1">
        <button
          type="button"
          onClick={() => setRealmsOn((v) => !v)}
          aria-pressed={realmsOn}
          className={`inline-flex min-h-11 items-center gap-1.5 rounded-full border px-3 text-xs font-medium shadow-sm backdrop-blur ${
            realmsOn
              ? 'border-stone-800 bg-stone-800 text-white'
              : 'border-stone-300 bg-white/95 text-stone-800 hover:bg-stone-100'
          }`}
        >
          <Layers size={14} aria-hidden />
          <span>Realms</span>
        </button>
        {realmsOn && (
          <p className="rounded-lg border border-stone-300 bg-white/95 px-2 py-1.5 text-[11px] leading-snug text-stone-700 shadow-sm backdrop-blur">
            {realmSnapshot
              ? `${realmSnapshot.label}. ${ERA_BORDER_NOTE}`
              : realmError
                ? 'Historical realms could not be loaded.'
                : 'Loading historical realms…'}
          </p>
        )}
      </div>

      {showKey && (
        <div className="absolute bottom-2 left-2 z-[450] max-w-[min(80%,16rem)]">
          {keyOpen && (
            <div className="mb-1.5 rounded-lg border border-stone-300 bg-white/95 p-2.5 text-xs shadow-md backdrop-blur">
              <p className="mb-1.5 font-semibold text-stone-800">Movements and routes</p>
              <ul className="space-y-1">
                {keyItems.movers.map((mover) => (
                  <li key={mover} className="flex items-center gap-2 leading-tight text-stone-700">
                    <span
                      className="inline-block h-2.5 w-2.5 shrink-0 rounded-full"
                      style={{ background: moverColors.get(mover) ?? MOVER_PALETTE[0] }}
                    />
                    <span className="truncate">{mover}</span>
                  </li>
                ))}
                {keyItems.hasLandMarch && (
                  <li className="flex items-center gap-2 pt-1 leading-tight text-stone-700">
                    <svg width="20" height="8" aria-hidden className="shrink-0">
                      <line x1="0" y1="4" x2="15" y2="4" stroke="#44403c" strokeWidth="2.5" />
                      <path d="M13 1 L19 4 L13 7 Z" fill="#44403c" />
                    </svg>
                    Land march (direction)
                  </li>
                )}
                {keyItems.hasSeaRoute && (
                  <li className="flex items-center gap-2 leading-tight text-stone-700">
                    <svg width="20" height="8" aria-hidden className="shrink-0">
                      <line x1="0" y1="4" x2="15" y2="4" stroke="#44403c" strokeWidth="2.5" strokeDasharray="4 3" />
                      <path d="M13 1 L19 4 L13 7 Z" fill="#44403c" />
                    </svg>
                    Sea route (direction)
                  </li>
                )}
                {keyItems.hasCorridor && (
                  <li className="flex items-center gap-2 leading-tight text-stone-700">
                    <svg width="20" height="8" aria-hidden className="shrink-0">
                      <line x1="0" y1="4" x2="20" y2="4" stroke="#44403c" strokeWidth="2.5" strokeDasharray="2 4" />
                    </svg>
                    Disputed field corridor
                  </li>
                )}
                {keyItems.hasSite && (
                  <li className="flex items-center gap-2 leading-tight text-stone-700">
                    <span className="inline-block h-2.5 w-2.5 shrink-0 rounded-full border-2 border-stone-700 bg-white" />
                    Battlefield or town
                  </li>
                )}
                {(keyItems.hasLandMarch || keyItems.hasSeaRoute) && (
                  <li className="flex items-center gap-2 leading-tight text-stone-700">
                    <span className="inline-grid h-4 w-4 shrink-0 place-items-center rounded-full bg-stone-700 text-[9px] font-bold text-white">
                      1
                    </span>
                    Numbered halt on a march
                  </li>
                )}
              </ul>
            </div>
          )}
          <button
            type="button"
            onClick={() => setKeyOpen((v) => !v)}
            aria-expanded={keyOpen}
            className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-stone-300 bg-white/95 px-3 text-xs font-medium text-stone-800 shadow-sm backdrop-blur hover:bg-stone-100"
          >
            <ListTree size={14} aria-hidden />
            <span>Key</span>
            <ChevronDown
              size={13}
              aria-hidden
              className={`transition-transform ${keyOpen ? 'rotate-180' : ''}`}
            />
          </button>
        </div>
      )}
    </div>
  );
}

export default memo(EraMap);
