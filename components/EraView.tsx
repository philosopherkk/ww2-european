'use client';

import dynamic from 'next/dynamic';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ChevronDown, ChevronLeft, ChevronRight, Globe2, MapPin, Pause, Play, Users } from 'lucide-react';
import CausalJumpBar from '@/components/CausalJumpBar';
import EraSearch from '@/components/EraSearch';
import EraTourBar from '@/components/EraTourBar';
import ErasMenu from '@/components/ErasMenu';
import LevelUpButton from '@/components/LevelUpButton';
import ListenButton from '@/components/ListenButton';
import StorySteps from '@/components/StorySteps';
import type { EraMapExtent } from '@/components/EraMap';
import { africaCamera, asiaCamera, eraCoverage, oceaniaCamera } from '@/lib/continents';
import { ageChangeFor, ageChangeText, type AgePassage } from '@/lib/eras/age-changes';
import { eraPortraitFor } from '@/lib/eras/era-portraits';
import { eraDateValue, eraKindEmoji, eraKindLabel, eraLongDate, eraYearLabel } from '@/lib/eras/format';
import { eraShareSearch, eraShareTitle, isEraShareExtent } from '@/lib/eras/share';
import { toursForScope } from '@/lib/eras/tours';
import {
  chunkIndexForYear,
  eraChunkKey,
  eraEventYear,
  isEraChunkPayload,
  type EraChunkPayload,
  type EraEventAccount,
  type EraEventSummary,
  type EraFigureAccount,
  type EraFigureSummary,
  type EraPeriodSummary,
} from '@/lib/eras/period-summary';
import type { EraLevelText, EraLink, EraPeriodId, EraSource } from '@/lib/eras/types';
import {
  bioForLevel,
  isReadingLevel,
  LEVELS,
  readStoredReadingLevel,
  speechText,
  textForLevel,
  writeStoredReadingLevel,
  type ReadingLevel,
} from '@/lib/reading-level';

const EraMap = dynamic(() => import('@/components/EraMap'), {
  ssr: false,
  loading: () => (
    <div className="flex h-full min-h-[280px] items-center justify-center rounded-xl border border-stone-300 bg-white text-sm text-stone-600">
      Loading the map…
    </div>
  ),
});

const HEADINGS: Record<ReadingLevel, { cause: string; what: string; consequence: string }> = {
  story: {
    cause: 'Why',
    what: 'What happened',
    consequence: 'What happened next',
  },
  primary: {
    cause: 'Why it happened',
    what: 'What happened',
    consequence: 'What followed',
  },
  secondary: {
    cause: 'Causes',
    what: 'What happened',
    consequence: 'Consequences',
  },
  university: {
    cause: 'Background and causes',
    what: 'The course of events',
    consequence: 'Significance and the historical debate',
  },
};

const chunkCache = new Map<string, EraChunkPayload>();
const chunkInflight = new Map<string, Promise<EraChunkPayload>>();

function loadChunk(periodId: string, chunk: number): Promise<EraChunkPayload> {
  const key = eraChunkKey(periodId, chunk);
  const cached = chunkCache.get(key);
  if (cached) return Promise.resolve(cached);
  const pending = chunkInflight.get(key);
  if (pending) return pending;
  const promise = fetch(`/api/era-period/${periodId}/${chunk}`)
    .then(async (response) => {
      if (!response.ok) throw new Error(String(response.status));
      const body: unknown = await response.json();
      if (!isEraChunkPayload(body)) throw new Error('payload');
      chunkCache.set(key, body);
      return body;
    })
    .finally(() => {
      chunkInflight.delete(key);
    });
  chunkInflight.set(key, promise);
  return promise;
}

function seedChunks(periodId: string, chunkCount: number, initialChunk: EraChunkPayload): Record<number, EraChunkPayload> {
  const opening = eraChunkKey(periodId, 0);
  if (!chunkCache.has(opening)) chunkCache.set(opening, initialChunk);
  const known: Record<number, EraChunkPayload> = {};
  for (let index = 0; index < chunkCount; index += 1) {
    const hit = chunkCache.get(eraChunkKey(periodId, index));
    if (hit) known[index] = hit;
  }
  if (!known[0]) known[0] = initialChunk;
  return known;
}

function indexLinks(links: EraLink[], keyOf: (link: EraLink) => string): Map<string, EraLink[]> {
  const map = new Map<string, EraLink[]>();
  for (const link of links) {
    const key = keyOf(link);
    const list = map.get(key);
    if (list) list.push(link);
    else map.set(key, [link]);
  }
  return map;
}

export default function EraView({
  summary,
  initialChunk,
}: {
  summary: EraPeriodSummary;
  initialChunk: EraChunkPayload;
}) {
  const events = useMemo(() => summary.episodes.flatMap((item) => item.events), [summary]);
  const lines = useMemo(() => summary.episodes.flatMap((item) => item.lines), [summary]);
  const links = useMemo(() => summary.episodes.flatMap((item) => item.links), [summary]);
  const figures = useMemo(() => summary.episodes.flatMap((item) => item.figures), [summary]);
  const eventsByYear = useMemo(() => {
    const map = new Map<number, EraEventSummary[]>();
    for (const event of events) {
      const yearNumber = eraEventYear(event.date);
      const list = map.get(yearNumber);
      if (list) list.push(event);
      else map.set(yearNumber, [event]);
    }
    return map;
  }, [events]);
  const linksByEvent = useMemo(() => indexLinks(links, (link) => link.eventId), [links]);
  const linksByLine = useMemo(() => indexLinks(links, (link) => link.lineId), [links]);
  const figuresById = useMemo(() => new Map(figures.map((figure) => [figure.id, figure])), [figures]);
  const [chunks, setChunks] = useState<Record<number, EraChunkPayload>>(() =>
    seedChunks(summary.id, summary.chunkCount, initialChunk)
  );
  const [failedChunks, setFailedChunks] = useState<ReadonlySet<number>>(() => new Set());
  const years = useMemo(() => {
    const found = new Set(events.map((event) => eraEventYear(event.date)));
    return Array.from(found).sort((a, b) => a - b);
  }, [events]);
  const coverage = useMemo(() => eraCoverage(events, lines, links), [events, lines, links]);
  const periodTours = useMemo(() => toursForScope(summary.id), [summary.id]);

  const [yearIdx, setYearIdx] = useState(0);
  const [level, setLevel] = useState<ReadingLevel>('secondary');
  const [levelReady, setLevelReady] = useState(false);
  const chooseLevel = useCallback((next: ReadingLevel) => {
    setLevel(next);
    writeStoredReadingLevel(next);
  }, []);
  const [openIds, setOpenIds] = useState<string[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [focusFigureId, setFocusFigureId] = useState<string | null>(null);
  const [playing, setPlaying] = useState(false);
  const [tourId, setTourId] = useState<string | null>(null);
  const [tourStop, setTourStop] = useState(0);
  const [tourPlaying, setTourPlaying] = useState(false);
  const [narrate, setNarrate] = useState(false);
  const [canSpeak, setCanSpeak] = useState(false);
  const [copied, setCopied] = useState(false);
  const pendingScroll = useRef<string | null>(null);
  const [scrollNonce, setScrollNonce] = useState(0);
  const deepLinkApplied = useRef(false);
  const [extent, setExtent] = useState<EraMapExtent>('auto');
  const cameraBox = useMemo(() => {
    if (extent === 'asia') return asiaCamera(coverage.asiaPoints);
    if (extent === 'africa') return africaCamera(coverage.africaPoints);
    if (extent === 'oceania') return oceaniaCamera(coverage.oceaniaPoints);
    return null;
  }, [extent, coverage]);

  const safeIdx = years.length === 0 ? 0 : Math.min(yearIdx, years.length - 1);
  const year = years[safeIdx];
  const yearLabel = year != null ? eraYearLabel(year) : '';
  const last = Math.max(years.length - 1, 0);
  const change = ageChangeFor(summary.id);
  const activeChunk = year != null ? chunkIndexForYear(summary.yearToChunk, year) : 0;
  const activePayload = chunks[activeChunk];
  const chunkReady = activePayload != null;
  const chunkFailed = failedChunks.has(activeChunk);
  const sliderIndices = useMemo(() => years.map((_, index) => index), [years]);
  const sliderPos = safeIdx;
  const sliderLast = last;
  const visible = useMemo(() => {
    if (year == null) return [];
    return eventsByYear.get(year) ?? [];
  }, [eventsByYear, year]);
  const yearEventIds = useMemo(() => visible.map((event) => event.id), [visible]);
  const visibleLines = useMemo(() => {
    const ids = new Set<string>();
    for (const eventId of yearEventIds) {
      for (const link of linksByEvent.get(eventId) ?? []) ids.add(link.lineId);
    }
    return lines.filter((line) => ids.has(line.id) && (linksByLine.get(line.id) ?? []).length > 0);
  }, [lines, linksByEvent, linksByLine, yearEventIds]);
  const marchLines = useMemo(
    () =>
      visibleLines.filter(
        (line) => line.waypoints.filter((waypoint) => waypoint.lat != null && waypoint.lng != null).length > 1
      ),
    [visibleLines]
  );
  const placedNames = useMemo(
    () =>
      visibleLines.flatMap((line) =>
        line.waypoints
          .filter((waypoint) => waypoint.lat != null && waypoint.lng != null)
          .map((waypoint) => waypoint.name)
      ),
    [visibleLines]
  );
  const visibleLoaded = useMemo(() => {
    if (!activePayload) return [];
    return visible.flatMap((event) => {
      const detail = activePayload.events[event.id];
      return detail ? [{ ...event, ...detail }] : [];
    });
  }, [visible, activePayload]);
  const visibleFigures = useMemo(() => {
    if (!activePayload) return [];
    const ids = new Set<string>();
    for (const event of visible) {
      for (const id of event.figures) ids.add(id);
    }
    const loaded: EraFigureAccount[] = [];
    for (const figure of figures) {
      if (!ids.has(figure.id)) continue;
      const detail = activePayload.figures[figure.id];
      if (detail) loaded.push({ ...figure, ...detail });
    }
    return loaded;
  }, [visible, figures, activePayload]);
  const heading = useMemo(() => {
    if (visible.length === 1) return visible[0].title;
    const home = summary.episodes.find((item) =>
      visible.every((event) => item.events.some((candidate) => candidate.id === event.id))
    );
    return home?.title ?? summary.label;
  }, [visible, summary]);

  const go = useCallback(
    (delta: number) => {
      setYearIdx((i) => Math.min(years.length - 1, Math.max(0, i + delta)));
      setExtent('auto');
      setActiveId(null);
      setOpenIds([]);
      setFocusFigureId(null);
      setTourId(null);
      setTourPlaying(false);
      pendingScroll.current = null;
    },
    [years.length]
  );

  useEffect(() => {
    if (deepLinkApplied.current) return;
    const id = window.setTimeout(() => {
      deepLinkApplied.current = true;
      const query = new URLSearchParams(window.location.search);
      const storedLevel = query.get('level');
      if (isReadingLevel(storedLevel)) {
        setLevel(storedLevel);
        writeStoredReadingLevel(storedLevel);
      } else {
        const stored = readStoredReadingLevel();
        if (stored) setLevel(stored);
      }
      const extentId = query.get('extent');
      if (isEraShareExtent(extentId)) setExtent(extentId);
      const eventId = query.get('event');
      const figureId = query.get('figure');
      const tour = periodTours.find((item) => item.id === query.get('tour'));
      if (tour) {
        const requested = Number(query.get('stop'));
        const fromEvent = eventId ? tour.stops.findIndex((stop) => stop.eventId === eventId) : -1;
        const index =
          fromEvent >= 0
            ? fromEvent
            : Number.isInteger(requested) && requested >= 0 && requested < tour.stops.length
              ? requested
              : 0;
        setTourId(tour.id);
        setTourStop(index);
        if (!isReadingLevel(storedLevel)) {
          setLevel('story');
          writeStoredReadingLevel('story');
        }
      } else if (eventId) {
        const event = events.find((item) => item.id === eventId);
        if (event) {
          const index = years.indexOf(eraEventYear(event.date));
          if (index >= 0) setYearIdx(index);
          void loadChunk(summary.id, chunkIndexForYear(summary.yearToChunk, eraEventYear(event.date))).then(
            () => undefined,
            () => undefined
          );
          setActiveId(eventId);
          setOpenIds([eventId]);
          setFocusFigureId(null);
          pendingScroll.current = `era-event-${eventId}`;
          setScrollNonce((n) => n + 1);
        }
      } else if (figureId && figures.some((item) => item.id === figureId)) {
        const linked = events
          .filter((item) => item.figures.includes(figureId))
          .sort((a, b) => eraDateValue(a.date) - eraDateValue(b.date))[0];
        if (linked) {
          const index = years.indexOf(eraEventYear(linked.date));
          if (index >= 0) setYearIdx(index);
          void loadChunk(summary.id, chunkIndexForYear(summary.yearToChunk, eraEventYear(linked.date))).then(
            () => undefined,
            () => undefined
          );
        } else {
          void loadChunk(summary.id, 0).then(
            () => undefined,
            () => undefined
          );
        }
        setFocusFigureId(figureId);
        pendingScroll.current = `era-figure-${figureId}`;
        setScrollNonce((n) => n + 1);
      } else {
        const yearText = query.get('year');
        if (yearText) {
          const yearQuery = Number(yearText);
          if (Number.isFinite(yearQuery)) {
            const index = years.indexOf(yearQuery);
            if (index >= 0) setYearIdx(index);
          }
        }
      }
      setLevelReady(true);
    }, 0);
    return () => window.clearTimeout(id);
  }, [events, figures, years, summary.id, summary.yearToChunk, periodTours]);

  useEffect(() => {
    setCanSpeak(typeof window !== 'undefined' && 'speechSynthesis' in window && window.speechSynthesis != null);
  }, []);

  const activeTour = useMemo(
    () => periodTours.find((item) => item.id === tourId) ?? null,
    [periodTours, tourId]
  );
  const tourLineIds = useMemo(() => {
    if (!activeTour) return [];
    const last = Math.min(tourStop, activeTour.stops.length - 1);
    return activeTour.stops.slice(0, last + 1).map((stop) => stop.lineId);
  }, [activeTour, tourStop]);
  const speechAdvances = tourPlaying && narrate && canSpeak && level === 'story';

  useEffect(() => {
    if (!activeTour) return;
    const stop = activeTour.stops[tourStop];
    if (!stop) return;
    const event = events.find((item) => item.id === stop.eventId);
    if (!event) return;
    const index = years.indexOf(eraEventYear(event.date));
    if (index >= 0) setYearIdx(index);
    setExtent('auto');
    setPlaying(false);
    setFocusFigureId(null);
    setActiveId(stop.eventId);
    setOpenIds([stop.eventId]);
    pendingScroll.current = `era-event-${stop.eventId}`;
    setScrollNonce((n) => n + 1);
    void loadChunk(summary.id, chunkIndexForYear(summary.yearToChunk, eraEventYear(event.date))).then(
      () => undefined,
      () => undefined
    );
  }, [activeTour, tourStop, events, years, summary.id, summary.yearToChunk]);

  useEffect(() => {
    if (!levelReady) return;
    const eventTitle = activeId ? events.find((item) => item.id === activeId)?.title : undefined;
    document.title = `${eraShareTitle({
      periodLabel: summary.label,
      tourTitle: activeTour?.title,
      eventTitle,
      fallback: heading,
    })} · Worldwarpedia`;
    const next = `${window.location.pathname}${eraShareSearch({
      level,
      year,
      eventId: activeId,
      figureId: focusFigureId,
      tourId: activeTour?.id ?? null,
      stop: activeTour ? tourStop : undefined,
      extent,
    })}`;
    if (`${window.location.pathname}${window.location.search}` !== next) {
      window.history.replaceState(null, '', next);
    }
  }, [
    levelReady,
    level,
    year,
    activeId,
    focusFigureId,
    activeTour,
    tourStop,
    extent,
    events,
    summary.label,
    heading,
  ]);

  useEffect(() => {
    if (!tourPlaying || speechAdvances || !activeTour) return;
    const id = window.setInterval(() => {
      setTourStop((index) => {
        if (index >= activeTour.stops.length - 1) {
          setTourPlaying(false);
          return index;
        }
        return index + 1;
      });
    }, 7000);
    return () => window.clearInterval(id);
  }, [tourPlaying, speechAdvances, activeTour]);

  useEffect(() => {
    const target = pendingScroll.current;
    if (!target) return;
    const node = document.getElementById(target);
    if (!node) return;
    pendingScroll.current = null;
    node.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }, [year, activeId, focusFigureId, scrollNonce, chunkReady]);

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => {
      setYearIdx((i) => {
        if (i >= years.length - 1) {
          setPlaying(false);
          return i;
        }
        return i + 1;
      });
      setExtent('auto');
      setActiveId(null);
      setOpenIds([]);
      setFocusFigureId(null);
      pendingScroll.current = null;
    }, 1100);
    return () => window.clearInterval(id);
  }, [playing, years.length]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement | null;
      if (
        el &&
        (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.tagName === 'SELECT' || el.isContentEditable)
      ) {
        return;
      }
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        go(-1);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        go(1);
      } else if (e.key === ' ' || e.key === 'p' || e.key === 'P') {
        if (el?.closest('button, a[href], summary')) return;
        e.preventDefault();
        if (tourId) {
          setPlaying(false);
          setTourPlaying((value) => !value);
        } else {
          setPlaying((value) => !value);
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [go, tourId]);

  const retryChunk = useCallback(() => {
    setFailedChunks((prev) => {
      if (!prev.has(activeChunk)) return prev;
      const next = new Set(prev);
      next.delete(activeChunk);
      return next;
    });
  }, [activeChunk]);

  useEffect(() => {
    if (chunks[activeChunk] || failedChunks.has(activeChunk)) return;
    let live = true;
    void loadChunk(summary.id, activeChunk).then(
      (data) => {
        if (!live) return;
        setChunks((prev) => (prev[activeChunk] ? prev : { ...prev, [activeChunk]: data }));
      },
      () => {
        if (!live) return;
        setFailedChunks((prev) => {
          if (prev.has(activeChunk)) return prev;
          const next = new Set(prev);
          next.add(activeChunk);
          return next;
        });
      }
    );
    return () => {
      live = false;
    };
  }, [activeChunk, chunks, failedChunks, summary.id]);

  useEffect(() => {
    if (!chunks[activeChunk]) return;
    const nextChunk = activeChunk + 1;
    if (nextChunk >= summary.chunkCount || chunks[nextChunk]) return;
    let live = true;
    void loadChunk(summary.id, nextChunk).then(
      (data) => {
        if (!live) return;
        setChunks((prev) => (prev[nextChunk] ? prev : { ...prev, [nextChunk]: data }));
      },
      () => undefined
    );
    return () => {
      live = false;
    };
  }, [activeChunk, chunks, summary.chunkCount, summary.id]);

  const chooseYear = useCallback((index: number) => {
    setYearIdx(index);
    setExtent('auto');
    setActiveId(null);
    setOpenIds([]);
    setFocusFigureId(null);
    setTourId(null);
    setTourPlaying(false);
    pendingScroll.current = null;
    setPlaying(false);
  }, []);

  const stepStory = useCallback(
    (delta: number) => {
      const ids = visibleLoaded.map((event) => event.id);
      if (ids.length === 0) return;
      const current = activeId && ids.includes(activeId) ? ids.indexOf(activeId) : -1;
      const next = Math.min(ids.length - 1, Math.max(0, current + delta));
      const id = ids[next];
      if (!id) return;
      setExtent('auto');
      setActiveId(id);
      setOpenIds((open) => (open.includes(id) ? open : [...open, id]));
      window.setTimeout(() => {
        document.getElementById(`era-event-${id}`)?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }, 0);
    },
    [visibleLoaded, activeId]
  );
  const storyIndex = activeId ? visibleLoaded.findIndex((event) => event.id === activeId) : -1;

  const openEvent = useCallback(
    (id: string) => {
      const event = events.find((item) => item.id === id);
      if (event) {
        const index = years.indexOf(eraEventYear(event.date));
        if (index >= 0) setYearIdx(index);
      }
      setExtent('auto');
      setPlaying(false);
      setTourId(null);
      setTourPlaying(false);
      setFocusFigureId(null);
      setActiveId(id);
      setOpenIds((ids) => (ids.includes(id) ? ids : [...ids, id]));
      pendingScroll.current = `era-event-${id}`;
      setScrollNonce((n) => n + 1);
    },
    [events, years]
  );

  const openFigure = useCallback((id: string) => {
    const linked = events
      .filter((item) => item.figures.includes(id))
      .sort((a, b) => eraDateValue(a.date) - eraDateValue(b.date))[0];
    if (linked) {
      const index = years.indexOf(eraEventYear(linked.date));
      if (index >= 0) setYearIdx(index);
    }
    setExtent('auto');
    setPlaying(false);
    setTourId(null);
    setTourPlaying(false);
    setActiveId(null);
    setOpenIds([]);
    setFocusFigureId(id);
    pendingScroll.current = `era-figure-${id}`;
    setScrollNonce((n) => n + 1);
  }, [events, years]);

  const selectTour = useCallback(
    (id: string) => {
      setPlaying(false);
      if (!id) {
        setTourId(null);
        setTourPlaying(false);
        return;
      }
      if (!periodTours.some((item) => item.id === id)) return;
      setTourPlaying(false);
      setTourStop(0);
      setTourId(id);
      chooseLevel('story');
    },
    [periodTours, chooseLevel]
  );
  const stepTour = useCallback(
    (delta: number) => {
      setTourStop((index) => {
        const tour = periodTours.find((item) => item.id === tourId);
        if (!tour) return index;
        return Math.min(tour.stops.length - 1, Math.max(0, index + delta));
      });
    },
    [periodTours, tourId]
  );
  const toggleTour = useCallback(() => {
    if (!tourId) return;
    setPlaying(false);
    setTourPlaying((value) => !value);
  }, [tourId]);
  const onNarrationDone = useCallback(() => {
    if (!tourPlaying || !narrate) return;
    setTourStop((index) => {
      const tour = periodTours.find((item) => item.id === tourId);
      if (!tour || index >= tour.stops.length - 1) {
        setTourPlaying(false);
        return index;
      }
      return index + 1;
    });
  }, [tourPlaying, narrate, periodTours, tourId]);
  const copyLink = useCallback(() => {
    const path = `${window.location.pathname}${eraShareSearch({
      level,
      year,
      eventId: activeId,
      figureId: focusFigureId,
      tourId,
      stop: tourId ? tourStop : undefined,
      extent,
    })}`;
    const write = navigator.clipboard?.writeText(`${window.location.origin}${path}`);
    if (!write) return;
    void write.then(() => {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    }, () => undefined);
  }, [level, year, activeId, focusFigureId, tourId, tourStop, extent]);
  const tourStopTitle =
    activeTour && activeTour.stops[tourStop]
      ? (events.find((item) => item.id === activeTour.stops[tourStop].eventId)?.title ?? '')
      : '';

  const fill = sliderLast === 0 ? 100 : (sliderPos / sliderLast) * 100;

  return (
    <div className="min-h-screen bg-stone-100 text-stone-900">
      <header className="relative z-[600] bg-stone-900 text-stone-50">
        <div className="mx-auto flex max-w-[1400px] flex-wrap items-center gap-x-5 gap-y-2 px-3 py-2.5 sm:px-4 xl:flex-nowrap">
          <div className="w-full min-w-0 xl:w-auto xl:flex-1">
            <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-stone-500">
              Worldwarpedia
            </div>
            <h1 className="font-serif text-xl font-semibold leading-tight tracking-tight sm:text-2xl">
              {heading}
            </h1>
            <div className="mt-0.5 flex items-center justify-between gap-2">
              <p className="min-w-0 truncate text-xs leading-snug text-stone-400">
                {yearLabel || summary.label}
                <span className="text-stone-500"> · </span>
                {summary.label}
              </p>
              <div className="relative flex shrink-0 items-center gap-1.5 xl:hidden">
                <EraSearch
                  scope={summary.id}
                  level={level}
                  onOpenIncident={openEvent}
                  onOpenPerson={openFigure}
                />
                <ErasMenu current={`/era/${summary.id}`} />
              </div>
            </div>
          </div>
          {years.length > 0 && (
            <div
              className="flex items-stretch overflow-hidden rounded-lg border border-stone-600"
              role="group"
              aria-label="Reading level"
            >
              {LEVELS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => chooseLevel(item.id)}
                  aria-pressed={level === item.id}
                  className={`px-2 py-1.5 text-sm font-medium sm:px-3.5 ${
                    level === item.id
                      ? 'bg-stone-50 text-stone-900'
                      : 'text-stone-300 hover:bg-stone-800 hover:text-white'
                  }`}
                >
                  {item.short}
                </button>
              ))}
            </div>
          )}
          <div className="relative hidden shrink-0 items-center gap-1.5 xl:flex">
            <EraSearch
              scope={summary.id}
              level={level}
              onOpenIncident={openEvent}
              onOpenPerson={openFigure}
            />
            <ErasMenu current={`/era/${summary.id}`} />
          </div>
        </div>
      </header>

      {years.length > 0 && (
        <div className="sticky top-0 z-[500] border-b border-stone-300 bg-white/95 shadow-sm backdrop-blur">
          <div className="mx-auto flex max-w-[1400px] flex-wrap items-center gap-x-3 gap-y-1 px-3 pb-2 pt-2 sm:px-4">
            <div className="flex w-full items-center gap-1.5">
              <button
                type="button"
                onClick={() => go(-1)}
                disabled={safeIdx === 0}
                aria-label="Previous year"
                className="grid h-10 w-10 place-items-center rounded-lg border border-stone-300 bg-white hover:bg-stone-100 disabled:opacity-35"
              >
                <ChevronLeft size={20} />
              </button>
              <label className="relative min-w-0 flex-1 lg:w-[220px] lg:flex-none">
                <span className="sr-only">Choose year</span>
                <select
                  aria-label="Choose year"
                  value={safeIdx}
                  onChange={(e) => chooseYear(Number(e.target.value))}
                  className="h-10 w-full cursor-pointer appearance-none rounded-lg border border-stone-300 bg-white pl-3 pr-8 text-center font-serif text-lg font-semibold tabular-nums text-stone-900 hover:bg-stone-50"
                >
                  {years.map((item, index) => (
                    <option key={item} value={index}>
                      {eraYearLabel(item)}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  size={16}
                  aria-hidden
                  className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-stone-500"
                />
              </label>
              <button
                type="button"
                onClick={() => go(1)}
                disabled={safeIdx === last}
                aria-label="Next year"
                className="grid h-10 w-10 place-items-center rounded-lg border border-stone-300 bg-white hover:bg-stone-100 disabled:opacity-35"
              >
                <ChevronRight size={20} />
              </button>
              <button
                type="button"
                onClick={() => {
                  setTourId(null);
                  setTourPlaying(false);
                  setPlaying((value) => !value);
                }}
                aria-label={playing ? 'Pause' : 'Play through the era'}
                className={`inline-flex h-10 items-center gap-1.5 rounded-lg px-3 text-sm font-semibold ${
                  playing
                    ? 'bg-red-900 text-white hover:bg-red-950'
                    : 'bg-stone-900 text-white hover:bg-stone-700'
                }`}
              >
                {playing ? <Pause size={17} /> : <Play size={17} />}
                <span className="hidden sm:inline">{playing ? 'Pause' : 'Play'}</span>
              </button>
            </div>
            <div className="order-last mt-1 w-full">
              <input
                type="range"
                min={0}
                max={sliderLast}
                value={sliderPos}
                aria-label="Year on the timeline"
                aria-valuetext={yearLabel || summary.label}
                onChange={(e) => chooseYear(sliderIndices[Number(e.target.value)] ?? 0)}
                style={{ '--fill': `${fill}%` } as React.CSSProperties}
                className="month-slider block w-full"
              />
              <div className="mt-1 hidden w-full items-start justify-between gap-2 sm:flex">
                {sliderIndices.map((index) => {
                  const item = years[index];
                  if (item == null) return null;
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => chooseYear(index)}
                      className={`shrink-0 rounded px-1 text-xs tabular-nums hover:bg-stone-100 hover:text-stone-900 ${
                        item === year ? 'font-bold text-red-900' : 'text-stone-600'
                      }`}
                    >
                      {eraYearLabel(item)}
                    </button>
                  );
                })}
              </div>
            </div>
            <div className="order-last w-full">
            <EraTourBar
              tours={periodTours}
              tourId={activeTour?.id ?? null}
              stopIndex={activeTour ? Math.min(tourStop, activeTour.stops.length - 1) : 0}
              stopCount={activeTour?.stops.length ?? 0}
              stopTitle={tourStopTitle}
              blurb={activeTour?.blurb ?? ''}
              playing={tourPlaying}
              narrate={narrate}
              copied={copied}
              onSelect={selectTour}
              onPrev={() => stepTour(-1)}
              onNext={() => stepTour(1)}
              onTogglePlay={toggleTour}
              onNarrate={setNarrate}
              onCopy={copyLink}
            />
            </div>
          </div>
        </div>
      )}

      {years.length === 0 ? (
        <main className="mx-auto max-w-3xl px-4 py-10">
          {change && <AgePassageBlock passage={change.opening} level={level} />}
          <p className={`text-stone-700 ${change ? 'mt-6' : ''}`}>Research for this period is not done yet.</p>
          {change && (
            <div className="mt-6">
              <AgePassageBlock passage={change.closing} level={level} />
            </div>
          )}
        </main>
      ) : (
      <main className="mx-auto max-w-[1400px] px-3 py-3 sm:px-4 sm:py-4">
        {change && (
          <div className="mb-4 max-w-3xl">
            <AgePassageBlock passage={change.opening} level={level} />
          </div>
        )}
        <div className="flex flex-col gap-4 lg:grid lg:grid-cols-[minmax(0,1.15fr)_minmax(340px,0.9fr)] lg:items-start lg:gap-4">
          <section aria-label="Map" className="lg:sticky lg:top-24">
            <div className="relative h-[280px] overflow-hidden rounded-xl border border-stone-300 bg-white sm:h-[360px] lg:h-[520px]">
              <EraMap
                lines={lines}
                links={links}
                events={events}
                activeEventId={activeId}
                yearEventIds={yearEventIds}
                extent={extent}
                box={cameraBox}
                tourLineIds={tourLineIds}
                year={year ?? null}
                onPickEvent={openEvent}
              />
              <ContinentLabels
                extent={extent}
                europe={coverage.europe}
                asia={coverage.asia}
                africa={coverage.africa}
                americas={coverage.americas}
                oceania={coverage.oceania}
                world={coverage.world}
                onEurope={() => setExtent('auto')}
                onAsia={() => setExtent('asia')}
                onAfrica={() => setExtent('africa')}
                onAmericas={() => setExtent('america')}
                onOceania={() => setExtent('oceania')}
                onWorld={() => setExtent('world')}
              />
            </div>
            {marchLines.length === 0 ? (
              <p className="mt-2 text-sm leading-relaxed text-stone-700">No march is drawn.</p>
            ) : (
              <p className="mt-2 text-sm leading-relaxed text-stone-700">
                {yearLabel}. {marchLines.map((line) => line.name).join(' ')}
              </p>
            )}
            {placedNames.length > 0 && (
              <p className="mt-1 text-sm leading-relaxed text-stone-600">{placedNames.join(' · ')}</p>
            )}
            {visibleLines.map((line) => (
              <p key={line.id} className="mt-1 text-sm leading-relaxed text-stone-600">
                {line.summary}
              </p>
            ))}
          </section>

          <div className="flex flex-col gap-3">
            {chunkReady ? (
              <>
                {level === 'story' && (
                  <StorySteps
                    index={storyIndex}
                    count={visibleLoaded.length}
                    onBack={() => stepStory(-1)}
                    onNext={() => stepStory(1)}
                  />
                )}
                {visibleLoaded.map((event) => (
                  <EventArticle
                    key={event.id}
                    event={event}
                    level={level}
                    scope={summary.id}
                    onJumpSame={openEvent}
                    onLevelChange={chooseLevel}
                    open={openIds.includes(event.id)}
                    active={activeId === event.id}
                    figuresById={figuresById}
                    narrate={tourPlaying && narrate && level === 'story' && activeId === event.id}
                    onNarrationDone={onNarrationDone}
                    onToggle={() => {
                      setExtent('auto');
                      setActiveId(event.id);
                      setOpenIds((ids) =>
                        ids.includes(event.id) ? ids.filter((id) => id !== event.id) : [...ids, event.id]
                      );
                    }}
                  />
                ))}
                {visibleFigures.length > 0 && (
                  <section aria-label="People" className="mt-2 flex flex-col gap-3">
                    <h2 className="font-serif text-2xl font-semibold text-stone-900">People</h2>
                    {visibleFigures.map((figure) => (
                      <FigureArticle
                        key={figure.id}
                        figure={figure}
                        level={level}
                        active={focusFigureId === figure.id}
                      />
                    ))}
                  </section>
                )}
              </>
            ) : (
              <AccountFallback failed={chunkFailed} onRetry={retryChunk} />
            )}
          </div>
        </div>
        {change && (
          <div className="mt-4 max-w-3xl">
            <AgePassageBlock passage={change.closing} level={level} />
          </div>
        )}
      </main>
      )}

      <footer className="border-t border-stone-300 bg-white">
        <div className="mx-auto max-w-[1400px] px-4 py-5 text-xs leading-relaxed text-stone-600">
          <p>
            {yearLabel ? `${yearLabel}. ` : ''}Basemap: OpenStreetMap. No historical frontier is drawn.
          </p>
        </div>
      </footer>
    </div>
  );
}

function ownStory(story: EraLevelText | undefined): story is EraLevelText {
  return Boolean(story && story.cause.trim() && story.what.trim() && story.consequence.trim());
}

function eraTier(event: EraEventAccount, id: ReadingLevel): EraLevelText | null {
  switch (id) {
    case 'story':
      return ownStory(event.story) ? event.story : null;
    case 'primary':
    case 'secondary':
    case 'university':
      return event.levels[id];
    default: {
      const exhaustive: never = id;
      return exhaustive;
    }
  }
}

function EventArticle({
  event,
  level,
  scope,
  onJumpSame,
  onLevelChange,
  open,
  active,
  figuresById,
  narrate = false,
  onNarrationDone,
  onToggle,
}: {
  event: EraEventAccount;
  level: ReadingLevel;
  scope: EraPeriodId;
  onJumpSame: (eventId: string) => void;
  onLevelChange: (level: ReadingLevel) => void;
  open: boolean;
  active: boolean;
  figuresById: Map<string, EraFigureSummary>;
  narrate?: boolean;
  onNarrationDone?: () => void;
  onToggle: () => void;
}) {
  const storyShell = level === 'story';
  const shown: ReadingLevel = storyShell && !ownStory(event.story) ? 'primary' : level;
  const text = textForLevel(event.levels, event.story, level);
  const headings = HEADINGS[shown];
  const people = event.figures.flatMap((id) => {
    const figure = figuresById.get(id);
    return figure ? [figure] : [];
  });
  const compare = LEVELS.filter((item) => item.id !== 'story' || ownStory(event.story));

  return (
    <article
      id={`era-event-${event.id}`}
      data-reading-level={level}
      className={`overflow-hidden rounded-xl border border-l-4 bg-white shadow-sm ${
        active ? 'border-stone-700 ring-2 ring-amber-400' : 'border-stone-300'
      }`}
      style={{ borderLeftColor: '#1e3a5f' }}
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        className="flex w-full items-start gap-3 px-3.5 py-3 text-left hover:bg-stone-50"
      >
        <span className="min-w-0 flex-1">
          <span className="flex items-center gap-1.5 text-xs font-medium text-stone-600">
            <span aria-hidden className={storyShell ? 'text-3xl leading-none' : 'text-sm leading-none'}>
              {eraKindEmoji(event.kind)}
            </span>
            {eraLongDate(event.date, event.precision)} · {eraKindLabel(event.kind)}
          </span>
          <span className={`mt-0.5 block font-serif font-semibold leading-snug text-stone-900 ${storyShell ? 'text-2xl' : 'text-lg sm:text-xl'}`}>
            {event.title}
          </span>
          {!open && <span className="mt-1 line-clamp-2 text-sm leading-snug text-stone-600">{text.what}</span>}
          <span className="mt-2 block text-xs text-stone-600">{event.countries.join(' · ')}</span>
        </span>
        <ChevronDown
          size={20}
          aria-hidden
          className={`mt-1 shrink-0 text-stone-500 transition-transform ${open ? 'rotate-180' : ''}`}
        />
      </button>
      <CausalJumpBar eventId={event.id} scope={scope} level={level} onJumpSame={onJumpSame} />
      {open && (
        <div className="space-y-4 border-t border-stone-200 px-3.5 py-3.5">
          {storyShell && <ListenButton text={speechText(text)} autoplay={narrate} onDone={onNarrationDone} />}
          <Section label={headings.cause} text={text.cause} story={storyShell} />
          <Section label={headings.what} text={text.what} story={storyShell} />
          <Section label={headings.consequence} text={text.consequence} story={storyShell} />
          {event.note && (
            <p className="rounded-lg border border-stone-200 bg-stone-50 px-3 py-2.5 text-sm leading-relaxed text-stone-700">
              <span className="font-semibold text-stone-700">For the record: </span>
              {event.note}
            </p>
          )}
          {event.mapNote && (
            <p className="flex gap-1.5 text-sm leading-relaxed text-stone-700">
              <MapPin size={15} className="mt-1 shrink-0" aria-hidden />
              <span>{event.mapNote}</span>
            </p>
          )}
          {people.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 border-t border-stone-100 pt-3">
              <Users size={14} className="text-stone-500" aria-hidden />
              <span className="text-sm text-stone-600">People involved:</span>
              {people.map((figure) => (
                <a
                  key={figure.id}
                  href={`#era-figure-${figure.id}`}
                  className="rounded-full border border-stone-300 bg-white px-3 py-1 text-sm font-medium text-stone-700 hover:border-stone-500 hover:bg-stone-100"
                >
                  {figure.name}
                </a>
              ))}
            </div>
          )}
          <LevelUpButton level={level} onChange={onLevelChange} large={storyShell} />
          <details className="rounded-lg border border-stone-200 bg-stone-50 px-3 py-2 text-sm text-stone-700">
            <summary className="cursor-pointer font-medium text-stone-800">For a parent: compare reading levels</summary>
            <div className="mt-3 space-y-3">
              {compare.map((item) => {
                const block = eraTier(event, item.id);
                if (!block) return null;
                const labels = HEADINGS[item.id];
                return (
                  <div key={item.id} className="space-y-2">
                    <p className="text-xs font-bold uppercase tracking-wider text-stone-600">{item.label}</p>
                    <Section label={labels.cause} text={block.cause} story={false} />
                    <Section label={labels.what} text={block.what} story={false} />
                    <Section label={labels.consequence} text={block.consequence} story={false} />
                  </div>
                );
              })}
            </div>
          </details>
          <SourceList sources={event.sources} />
        </div>
      )}
    </article>
  );
}

function FigureArticle({
  figure,
  level,
  active,
}: {
  figure: EraFigureAccount;
  level: ReadingLevel;
  active: boolean;
}) {
  const portrait = eraPortraitFor(figure.id);
  return (
    <article
      id={`era-figure-${figure.id}`}
      className={`rounded-xl border bg-white px-3.5 py-3 shadow-sm ${
        active ? 'border-stone-700 ring-2 ring-amber-400' : 'border-stone-300'
      }`}
    >
      <h3 className="font-serif text-lg font-semibold text-stone-900">{figure.name}</h3>
      <p className="text-xs text-stone-600">
        {figure.role} · {figure.country} · {figure.allegiance}
      </p>
      {portrait ? (
        <figure className="mt-3 flex items-start gap-3">
          <img
            src={portrait.src}
            alt={figure.name}
            width={80}
            height={112}
            className="h-28 w-20 rounded-md border border-stone-200 object-cover object-top"
          />
          <figcaption className="text-xs leading-relaxed text-stone-600">
            {portrait.artist}. {portrait.license}.{' '}
            <a href={portrait.commonsPage} className="underline" target="_blank" rel="noreferrer">
              Wikimedia Commons
            </a>
          </figcaption>
        </figure>
      ) : null}
      <p className={`mt-2 leading-relaxed text-stone-800 ${level === 'story' ? 'text-lg' : 'text-[15px]'}`}>
        {bioForLevel(
          {
            primary: figure.bio.primary,
            secondary: figure.bio.secondary,
            university: figure.bio.university,
            story: figure.story,
          },
          level,
        )}
      </p>
      {figure.note && (
        <p className="mt-2 rounded-lg border border-stone-200 bg-stone-50 px-3 py-2.5 text-sm leading-relaxed text-stone-700">
          <span className="font-semibold text-stone-700">For the record: </span>
          {figure.note}
        </p>
      )}
    </article>
  );
}

function Section({ label, text, story = false }: { label: string; text: string; story?: boolean }) {
  return (
    <div>
      <h4 className="text-xs font-bold uppercase tracking-wider text-stone-600">{label}</h4>
      <p className={`mt-1 leading-relaxed text-stone-800 ${story ? 'text-lg' : 'text-[15px]'}`}>{text}</p>
    </div>
  );
}

function ContinentLabels({
  extent,
  europe,
  asia,
  africa,
  americas,
  oceania,
  world,
  onEurope,
  onAsia,
  onAfrica,
  onAmericas,
  onOceania,
  onWorld,
}: {
  extent: EraMapExtent;
  europe: boolean;
  asia: boolean;
  africa: boolean;
  americas: boolean;
  oceania: boolean;
  world: boolean;
  onEurope: () => void;
  onAsia: () => void;
  onAfrica: () => void;
  onAmericas: () => void;
  onOceania: () => void;
  onWorld: () => void;
}) {
  const labels = [
    { id: 'europe', label: 'Europe', show: europe },
    { id: 'asia', label: 'Asia', show: asia },
    { id: 'africa', label: 'Africa', show: africa },
    { id: 'americas', label: 'Americas', show: americas },
    { id: 'oceania', label: 'Oceania', show: oceania },
    { id: 'world', label: 'World', show: world },
  ] as const;
  const shown = labels.filter((item) => item.show);
  if (shown.length === 0) return null;
  return (
    <div
      role="group"
      aria-label="Map extent"
      className="absolute bottom-7 right-2 z-[450] flex max-w-[calc(100%-1rem)] flex-wrap justify-end gap-1 rounded-xl border border-stone-300 bg-white/95 p-1 text-[11px] font-semibold text-stone-800 shadow-md backdrop-blur sm:bottom-8 sm:text-xs"
    >
      {shown.map((item) => {
        const pressed = pressedContinent(item.id, extent);
        return (
          <button
            key={item.id}
            type="button"
            aria-pressed={pressed}
            onClick={() => pickContinent(item.id, onEurope, onAsia, onAfrica, onAmericas, onOceania, onWorld)}
            className={`inline-flex min-h-9 items-center gap-1 rounded-lg px-2 ${
              pressed ? 'bg-stone-800 text-white' : 'hover:bg-stone-100'
            }`}
          >
            {item.id === 'world' && <Globe2 size={13} aria-hidden />}
            {item.label}
          </button>
        );
      })}
    </div>
  );
}

function pressedContinent(id: 'europe' | 'asia' | 'africa' | 'americas' | 'oceania' | 'world', extent: EraMapExtent): boolean {
  switch (id) {
    case 'europe':
      return extent === 'auto';
    case 'asia':
      return extent === 'asia';
    case 'africa':
      return extent === 'africa';
    case 'americas':
      return extent === 'america';
    case 'oceania':
      return extent === 'oceania';
    case 'world':
      return extent === 'world';
    default: {
      const exhaustive: never = id;
      return exhaustive;
    }
  }
}

function pickContinent(
  id: 'europe' | 'asia' | 'africa' | 'americas' | 'oceania' | 'world',
  onEurope: () => void,
  onAsia: () => void,
  onAfrica: () => void,
  onAmericas: () => void,
  onOceania: () => void,
  onWorld: () => void,
) {
  switch (id) {
    case 'europe':
      onEurope();
      return;
    case 'asia':
      onAsia();
      return;
    case 'africa':
      onAfrica();
      return;
    case 'americas':
      onAmericas();
      return;
    case 'oceania':
      onOceania();
      return;
    case 'world':
      onWorld();
      return;
    default: {
      const exhaustive: never = id;
      return exhaustive;
    }
  }
}

function AgePassageBlock({ passage, level }: { passage: AgePassage; level: ReadingLevel }) {
  return (
    <section aria-label={passage.label} className="rounded-xl border border-stone-300 bg-stone-50 p-4 shadow-sm">
      <p className="text-xs font-semibold uppercase tracking-wide text-stone-500">{passage.label}</p>
      <h2 className="mt-1 font-serif text-xl font-semibold text-stone-900">{passage.heading}</h2>
      <p className="mt-2 text-sm leading-relaxed text-stone-800">{ageChangeText(passage, level)}</p>
      {passage.note && (
        <p className="mt-3 rounded-lg border border-stone-200 bg-white px-3 py-2.5 text-sm leading-relaxed text-stone-700">
          <span className="font-semibold text-stone-700">For the record: </span>
          {passage.note}
        </p>
      )}
      <SourceList sources={passage.sources} />
    </section>
  );
}

function AccountFallback({ failed, onRetry }: { failed: boolean; onRetry: () => void }) {
  return (
    <div
      aria-live="polite"
      className="rounded-xl border border-stone-300 bg-white px-4 py-6 text-sm leading-relaxed text-stone-700"
    >
      {failed ? (
        <>
          <p>This account did not load.</p>
          <button
            type="button"
            onClick={onRetry}
            className="mt-3 inline-flex h-10 items-center rounded-lg border border-stone-300 bg-white px-3 text-sm font-semibold text-stone-900 hover:bg-stone-100"
          >
            Try again
          </button>
        </>
      ) : (
        <p>Loading this account…</p>
      )}
    </div>
  );
}

function SourceList({ sources }: { sources: EraSource[] }) {
  if (sources.length === 0) return null;
  return (
    <details className="border-t border-stone-100 pt-3 text-sm text-stone-700">
      <summary className="cursor-pointer font-medium text-stone-800">Sources</summary>
      <ul className="mt-2 space-y-1">
        {sources.map((source) => (
          <li key={source.url}>
            <a href={source.url} className="underline decoration-stone-400 underline-offset-2 hover:text-stone-900">
              {source.publisher}
            </a>
          </li>
        ))}
      </ul>
    </details>
  );
}
