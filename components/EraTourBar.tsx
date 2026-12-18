'use client';

import { ChevronLeft, ChevronRight, Link2, Pause, Play } from 'lucide-react';
import type { EraTour } from '@/lib/eras/tours';

export default function EraTourBar({
  tours,
  tourId,
  stopIndex,
  stopCount,
  stopTitle,
  blurb,
  playing,
  narrate,
  copied,
  onSelect,
  onPrev,
  onNext,
  onTogglePlay,
  onNarrate,
  onCopy,
}: {
  tours: readonly EraTour[];
  tourId: string | null;
  stopIndex: number;
  stopCount: number;
  stopTitle: string;
  blurb: string;
  playing: boolean;
  narrate: boolean;
  copied: boolean;
  onSelect: (id: string) => void;
  onPrev: () => void;
  onNext: () => void;
  onTogglePlay: () => void;
  onNarrate: (value: boolean) => void;
  onCopy: () => void;
}) {
  const chosen = tourId != null;
  return (
    <div className="mt-1 flex w-full flex-col gap-1">
      <div className="flex w-full flex-wrap items-center gap-1.5">
        <label className="relative min-w-[10rem] flex-1 sm:max-w-xs sm:flex-none">
          <span className="sr-only">Guided tour</span>
          <select
            aria-label="Guided tour"
            value={tourId ?? ''}
            onChange={(event) => onSelect(event.target.value)}
            className="h-10 w-full cursor-pointer appearance-none rounded-lg border border-stone-300 bg-white pl-3 pr-8 text-sm font-semibold text-stone-900 hover:bg-stone-50"
          >
            <option value="">Guided tour</option>
            {tours.map((tour) => (
              <option key={tour.id} value={tour.id}>
                {tour.title}
              </option>
            ))}
          </select>
        </label>
        <button
          type="button"
          onClick={onPrev}
          disabled={!chosen || stopIndex <= 0}
          aria-label="Previous stop"
          className="grid h-10 w-10 place-items-center rounded-lg border border-stone-300 bg-white hover:bg-stone-100 disabled:opacity-35"
        >
          <ChevronLeft size={18} />
        </button>
        <button
          type="button"
          onClick={onTogglePlay}
          disabled={!chosen}
          aria-label={playing ? 'Pause the guided tour' : 'Play the guided tour'}
          className={`inline-flex h-10 items-center gap-1.5 rounded-lg px-3 text-sm font-semibold disabled:opacity-35 ${
            playing ? 'bg-red-900 text-white hover:bg-red-950' : 'bg-amber-800 text-white hover:bg-amber-900'
          }`}
        >
          {playing ? <Pause size={17} /> : <Play size={17} />}
          <span className="hidden sm:inline">{playing ? 'Pause' : 'Tour'}</span>
        </button>
        <button
          type="button"
          onClick={onNext}
          disabled={!chosen || stopIndex >= stopCount - 1}
          aria-label="Next stop"
          className="grid h-10 w-10 place-items-center rounded-lg border border-stone-300 bg-white hover:bg-stone-100 disabled:opacity-35"
        >
          <ChevronRight size={18} />
        </button>
        <label className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-stone-300 bg-white px-2.5 text-sm text-stone-800">
          <input
            type="checkbox"
            checked={narrate}
            onChange={(event) => onNarrate(event.target.checked)}
            className="h-4 w-4"
          />
          Read aloud
        </label>
        <button
          type="button"
          onClick={onCopy}
          className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-stone-300 bg-white px-3 text-sm font-semibold text-stone-900 hover:bg-stone-100"
        >
          <Link2 size={16} aria-hidden />
          {copied ? 'Copied' : 'Copy link'}
        </button>
      </div>
      {chosen && (
        <p className="text-sm leading-snug text-stone-700">
          <span className="font-semibold text-stone-900">
            {stopIndex + 1} of {stopCount}
            {stopTitle ? ` · ${stopTitle}` : ''}
          </span>
          {blurb ? <span className="text-stone-600"> — {blurb}</span> : null}
        </p>
      )}
    </div>
  );
}
