'use client';

import dynamic from 'next/dynamic';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ChevronDown, ChevronLeft, ChevronRight, Globe2, MapPin, Pause, Play, Users } from 'lucide-react';
import EraSearch from '@/components/EraSearch';
import ErasMenu from '@/components/ErasMenu';
import LevelUpButton from '@/components/LevelUpButton';
import ListenButton from '@/components/ListenButton';
import StorySteps from '@/components/StorySteps';
import type { EraMapExtent } from '@/components/EraMap';
import { africaCamera, asiaCamera, eraCoverage, oceaniaCamera } from '@/lib/continents';
import { ageChangeFor, ageChangeText } from '@/lib/eras/age-changes';
import { eraDateValue, eraKindEmoji, eraKindLabel, eraLongDate, eraYearLabel, eraYearNumber } from '@/lib/eras/format';
import type { EraSearchRecord } from '@/lib/eras/search';
import type { EraEvent, EraFigure, EraLevelText, EraPeriod } from '@/lib/eras/types';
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

function eventYear(iso: string): number {
  const year = eraYearNumber(iso);
  return Number.isFinite(year) ? year : 0;
}

/** Antiquity runs from 2600 BCE to 500. Each band is a stretch a reader can name, and the slider shows only the years inside the band so the labels have room. */
const ANTIQUITY_SPANS: { id: string; label: string; short: string; from: number; to: number }[] = [
  { id: 'cities', label: 'First cities', short: 'Cities', from: -2600, to: -2001 },
  { id: 'bronze', label: 'Bronze Age', short: 'Bronze', from: -2000, to: -1201 },
  { id: 'assyria', label: 'Assyria and Babylon', short: 'Assyria', from: -1200, to: -600 },
  { id: 'persia', label: 'Persia and Greece', short: 'Persia', from: -599, to: -302 },
  { id: 'republic', label: 'Roman Republic', short: 'Republic', from: -301, to: -1 },
  { id: 'empire', label: 'Early Empire', short: 'Empire', from: 1, to: 284 },
  { id: 'late', label: 'Late Empire', short: 'Late Rome', from: 285, to: 500 },
];

export default function EraView({
  period,
  catalogue,
}: {
  period: EraPeriod;
  catalogue: EraSearchRecord[];
}) {
  const events = useMemo(() => period.episodes.flatMap((item) => item.events), [period]);
  const lines = useMemo(() => period.episodes.flatMap((item) => item.lines), [period]);
  const links = useMemo(() => period.episodes.flatMap((item) => item.links), [period]);
  const figures = useMemo(() => period.episodes.flatMap((item) => item.figures), [period]);
  const years = useMemo(() => {
    const found = new Set(events.map((event) => eventYear(event.date)));
    return Array.from(found).sort((a, b) => a - b);
  }, [events]);
  const spans = useMemo(() => {
    if (period.id !== 'antiquity') return [];
    return ANTIQUITY_SPANS.map((span) => ({
      ...span,
      indices: years.flatMap((item, index) => (item >= span.from && item <= span.to ? [index] : [])),
    })).filter((span) => span.indices.length > 0);
  }, [period.id, years]);
  const coverage = useMemo(() => eraCoverage(events, lines, links), [events, lines, links]);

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
  const activeSpan = spans.find((span) => span.indices.includes(safeIdx)) ?? null;
  const change = ageChangeFor(period.id, activeSpan?.id ?? null);
  const sliderIndices = activeSpan ? activeSpan.indices : years.map((_, index) => index);
  const sliderPos = Math.max(0, sliderIndices.indexOf(safeIdx));
  const sliderLast = Math.max(sliderIndices.length - 1, 0);
  const visible = useMemo(
    () => events.filter((event) => year != null && eventYear(event.date) === year),
    [events, year]
  );
  const yearEventIds = useMemo(() => visible.map((event) => event.id), [visible]);
  const visibleIds = useMemo(() => new Set(yearEventIds), [yearEventIds]);
  const visibleLines = lines.filter((line) =>
    links.some((link) => link.lineId === line.id && visibleIds.has(link.eventId))
  );
  const marchLines = visibleLines.filter(
    (line) => line.waypoints.filter((waypoint) => waypoint.lat != null && waypoint.lng != null).length > 1
  );
  const placedNames = visibleLines.flatMap((line) =>
    line.waypoints
      .filter((waypoint) => waypoint.lat != null && waypoint.lng != null)
      .map((waypoint) => waypoint.name)
  );
  const figureIds = new Set(visible.flatMap((event) => event.figures));
  const visibleFigures = figures.filter((figure) => figureIds.has(figure.id));
  const figuresById = new Map(figures.map((figure) => [figure.id, figure]));

  const heading = (() => {
    if (visible.length === 1) return visible[0].title;
    const home = period.episodes.find((item) =>
      visible.every((event) => item.events.some((candidate) => candidate.id === event.id))
    );
    return home?.title ?? period.label;
  })();

  const go = useCallback(
    (delta: number) => {
      setYearIdx((i) => Math.min(years.length - 1, Math.max(0, i + delta)));
      setExtent('auto');
      setActiveId(null);
      setOpenIds([]);
      setFocusFigureId(null);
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
      const eventId = query.get('event');
      const figureId = query.get('figure');
      if (eventId) {
        const event = events.find((item) => item.id === eventId);
        if (event) {
          const index = years.indexOf(eventYear(event.date));
          if (index >= 0) setYearIdx(index);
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
          const index = years.indexOf(eventYear(linked.date));
          if (index >= 0) setYearIdx(index);
        }
        setFocusFigureId(figureId);
        pendingScroll.current = `era-figure-${figureId}`;
        setScrollNonce((n) => n + 1);
      }
      setLevelReady(true);
    }, 0);
    return () => window.clearTimeout(id);
  }, [events, figures, years]);

  useEffect(() => {
    if (!levelReady) return;
    const url = new URL(window.location.href);
    url.searchParams.set('level', level);
    window.history.replaceState(null, '', url.toString());
  }, [level, levelReady]);

  useEffect(() => {
    const target = pendingScroll.current;
    if (!target) return;
    const node = document.getElementById(target);
    if (!node) return;
    pendingScroll.current = null;
    node.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }, [year, activeId, focusFigureId, scrollNonce]);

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
        setPlaying((value) => !value);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [go]);

  function chooseYear(index: number) {
    setYearIdx(index);
    setExtent('auto');
    setActiveId(null);
    setOpenIds([]);
    setFocusFigureId(null);
    pendingScroll.current = null;
    setPlaying(false);
  }

  const stepStory = useCallback(
    (delta: number) => {
      const ids = visible.map((event) => event.id);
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
    [visible, activeId]
  );
  const storyIndex = activeId ? visible.findIndex((event) => event.id === activeId) : -1;

  function openEvent(id: string) {
    const event = events.find((item) => item.id === id);
    if (event) {
      const index = years.indexOf(eventYear(event.date));
      if (index >= 0) setYearIdx(index);
    }
    setExtent('auto');
    setPlaying(false);
    setFocusFigureId(null);
    setActiveId(id);
    setOpenIds((ids) => (ids.includes(id) ? ids : [...ids, id]));
    pendingScroll.current = `era-event-${id}`;
    setScrollNonce((n) => n + 1);
  }

  function openFigure(id: string) {
    const linked = events
      .filter((item) => item.figures.includes(id))
      .sort((a, b) => eraDateValue(a.date) - eraDateValue(b.date))[0];
    if (linked) {
      const index = years.indexOf(eventYear(linked.date));
      if (index >= 0) setYearIdx(index);
    }
    setExtent('auto');
    setPlaying(false);
    setActiveId(null);
    setOpenIds([]);
    setFocusFigureId(id);
    pendingScroll.current = `era-figure-${id}`;
    setScrollNonce((n) => n + 1);
  }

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
                {yearLabel || period.label}
                <span className="text-stone-500"> · </span>
                {period.label}
              </p>
              <div className="relative flex shrink-0 items-center gap-1.5 xl:hidden">
                <EraSearch
                  catalogue={catalogue}
                  periodId={period.id}
                  level={level}
                  onOpenIncident={openEvent}
                  onOpenPerson={openFigure}
                />
                <ErasMenu current={`/era/${period.id}`} />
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
              catalogue={catalogue}
              periodId={period.id}
              level={level}
              onOpenIncident={openEvent}
              onOpenPerson={openFigure}
            />
            <ErasMenu current={`/era/${period.id}`} />
          </div>
        </div>
      </header>

      {years.length > 0 && (
        <div className="sticky top-0 z-[500] border-b border-stone-300 bg-white/95 shadow-sm backdrop-blur">
          <div className="mx-auto flex max-w-[1400px] flex-wrap items-center gap-x-3 gap-y-1 px-3 pb-2 pt-2 sm:px-4">
            {spans.length > 0 && (
              <div
                className="order-first flex w-full flex-wrap gap-1.5 pb-1"
                role="group"
                aria-label="Parts of this era"
              >
                {spans.map((span) => {
                  const on = span.id === activeSpan?.id;
                  const first = years[span.indices[0]];
                  const end = years[span.indices[span.indices.length - 1]];
                  const range =
                    first != null && end != null && first !== end
                      ? `${eraYearLabel(first)} – ${eraYearLabel(end)}`
                      : first != null
                        ? eraYearLabel(first)
                        : span.label;
                  return (
                    <button
                      key={span.id}
                      type="button"
                      aria-pressed={on}
                      aria-label={`${span.label}, ${range}`}
                      onClick={() => chooseYear(span.indices[0] ?? 0)}
                      className={`rounded-full border px-2.5 py-1 text-xs font-semibold sm:px-3 sm:text-sm ${
                        on
                          ? 'border-stone-900 bg-stone-900 text-white'
                          : 'border-stone-300 bg-white text-stone-700 hover:bg-stone-100'
                      }`}
                    >
                      <span className="sm:hidden">{span.short}</span>
                      <span className="hidden sm:inline">{span.label}</span>
                    </button>
                  );
                })}
              </div>
            )}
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
                  {spans.length > 0
                    ? spans.map((span) => (
                        <optgroup key={span.id} label={span.label}>
                          {span.indices.map((index) => (
                            <option key={years[index]} value={index}>
                              {eraYearLabel(years[index] ?? 0)}
                            </option>
                          ))}
                        </optgroup>
                      ))
                    : years.map((item, index) => (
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
                onClick={() => setPlaying((value) => !value)}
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
                aria-valuetext={yearLabel || period.label}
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
          </div>
        </div>
      )}

      {years.length === 0 ? (
        <main className="mx-auto max-w-3xl px-4 py-10">
          <p className="text-stone-700">Research for this period is not done yet.</p>
        </main>
      ) : (
      <main className="mx-auto max-w-[1400px] px-3 py-3 sm:px-4 sm:py-4">
        <div className="flex flex-col gap-4 lg:grid lg:grid-cols-[minmax(0,1.15fr)_minmax(340px,0.9fr)] lg:items-start lg:gap-4">
          <section aria-label="Map" className="lg:sticky lg:top-24">
            <div className="relative h-[280px] overflow-hidden rounded-xl border border-stone-300 bg-white sm:h-[360px] lg:h-[520px]">
              <EraMap
                lines={lines}
                links={links}
                activeEventId={activeId}
                yearEventIds={yearEventIds}
                extent={extent}
                box={cameraBox}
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
            {level === 'story' && (
              <StorySteps
                index={storyIndex}
                count={visible.length}
                onBack={() => stepStory(-1)}
                onNext={() => stepStory(1)}
              />
            )}
            {visible.map((event) => (
              <EventArticle
                key={event.id}
                event={event}
                level={level}
                onLevelChange={chooseLevel}
                open={openIds.includes(event.id)}
                active={activeId === event.id}
                figuresById={figuresById}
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
            {change && (
              <section
                aria-label={change.id === 'since-1945' ? 'Why this age opened' : 'Why the age changes'}
                className="mt-2 rounded-xl border border-stone-300 bg-stone-50 p-4 shadow-sm"
              >
                <p className="text-xs font-semibold uppercase tracking-wide text-stone-500">
                  {change.id === 'since-1945' ? 'Why this age opened' : 'Why the age changes'}
                </p>
                <h2 className="mt-1 font-serif text-xl font-semibold text-stone-900">
                  {change.id === 'since-1945' ? 'The world since 1945' : `What follows: ${change.next}`}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-stone-800">{ageChangeText(change, level)}</p>
                {change.note && (
                  <p className="mt-3 rounded-lg border border-stone-200 bg-white px-3 py-2.5 text-sm leading-relaxed text-stone-700">
                    <span className="font-semibold text-stone-700">For the record: </span>
                    {change.note}
                  </p>
                )}
                <SourceList sources={change.sources} />
              </section>
            )}
          </div>
        </div>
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

function eraTier(event: EraEvent, id: ReadingLevel): EraLevelText | null {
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
  onLevelChange,
  open,
  active,
  figuresById,
  onToggle,
}: {
  event: EraEvent;
  level: ReadingLevel;
  onLevelChange: (level: ReadingLevel) => void;
  open: boolean;
  active: boolean;
  figuresById: Map<string, EraFigure>;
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
      {open && (
        <div className="space-y-4 border-t border-stone-200 px-3.5 py-3.5">
          {storyShell && <ListenButton text={speechText(text)} />}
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
  figure: EraFigure;
  level: ReadingLevel;
  active: boolean;
}) {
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

function SourceList({ sources }: { sources: EraEvent['sources'] }) {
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
