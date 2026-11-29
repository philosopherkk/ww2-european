'use client';

import { Globe2 } from 'lucide-react';
import { REGIONS, type Region } from '@/lib/regions';

/**
 * Continent buttons for the month map. A button is shown only when the selected
 * month has an incident on that continent. Full names stay visible on a phone.
 */
export default function RegionToggle({
  region,
  available,
  onChange,
}: {
  region: Region;
  available: ReadonlySet<Region>;
  onChange: (region: Region) => void;
}) {
  const shown = REGIONS.filter((item) => available.has(item.id));
  if (shown.length === 0) return null;
  return (
    <div
      role="group"
      aria-label="Map extent"
      className="absolute bottom-7 right-2 z-[450] flex max-w-[calc(100%-6rem)] flex-wrap justify-end gap-px overflow-hidden rounded-xl border border-stone-300 bg-white/95 text-[11px] font-semibold text-stone-800 shadow-md backdrop-blur sm:bottom-8 sm:text-xs"
    >
      {shown.map((item) => (
        <button
          key={item.id}
          type="button"
          onClick={() => onChange(item.id)}
          aria-pressed={region === item.id}
          aria-label={item.label}
          className={`inline-flex min-h-11 items-center gap-1 px-2 sm:h-9 sm:min-h-9 sm:px-2.5 ${
            region === item.id ? 'bg-stone-800 text-white' : 'hover:bg-stone-100'
          }`}
        >
          {item.id === 'world' && <Globe2 size={13} aria-hidden />}
          {item.label}
        </button>
      ))}
    </div>
  );
}
