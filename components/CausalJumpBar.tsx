'use client';

import Link from 'next/link';
import { causalJumps, chainById, type ChainScope, type ChainStop } from '@/lib/eras/chains';
import { chainStopHref, chainStopTitle } from '@/lib/eras/chain-labels';

/**
 * Compact Before → After jump for one card.
 * A stop in the same atlas opens in place. Any other stop follows its link.
 */
export default function CausalJumpBar({
  eventId,
  scope,
  level,
  onJumpSame,
}: {
  eventId: string;
  scope: ChainScope;
  level: string;
  onJumpSame?: (eventId: string) => void;
}) {
  const jumps = causalJumps(eventId).filter((jump) => jump.before || jump.after);
  if (jumps.length === 0) return null;

  return (
    <nav aria-label="Before and after" className="border-t border-stone-200 px-3.5 py-2.5">
      <div className="flex flex-col gap-2">
        {jumps.map((jump) => {
          const chain = chainById(jump.chainId);
          return (
            <div key={jump.chainId}>
              {chain && (
                <p className="text-[10px] font-bold uppercase tracking-wider text-stone-500">{chain.title}</p>
              )}
              <div className="mt-1 grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-stretch gap-1.5">
                <JumpEnd
                  side="Before"
                  stop={jump.before}
                  scope={scope}
                  level={level}
                  onJumpSame={onJumpSame}
                />
                <span className="self-center text-sm text-stone-400" aria-hidden>
                  →
                </span>
                <JumpEnd
                  side="After"
                  stop={jump.after}
                  scope={scope}
                  level={level}
                  onJumpSame={onJumpSame}
                />
              </div>
            </div>
          );
        })}
      </div>
    </nav>
  );
}

function JumpEnd({
  side,
  stop,
  scope,
  level,
  onJumpSame,
}: {
  side: 'Before' | 'After';
  stop: ChainStop | undefined;
  scope: ChainScope;
  level: string;
  onJumpSame?: (eventId: string) => void;
}) {
  if (!stop) {
    const empty = side === 'Before' ? 'Start of this chain' : 'End of this chain';
    return (
      <span className="flex min-h-11 items-center rounded-md border border-dashed border-stone-200 px-2 py-1.5 text-xs text-stone-400">
        {empty}
      </span>
    );
  }

  const title = chainStopTitle(stop);
  if (!title) return null;
  const href = chainStopHref(stop, level);
  const same = stop.scope === scope && onJumpSame;

  return (
    <Link
      href={href}
      prefetch={false}
      onClick={(event) => {
        if (!same) return;
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
        event.preventDefault();
        onJumpSame(stop.eventId);
      }}
      className="flex min-h-11 min-w-0 flex-col justify-center rounded-md border border-stone-300 bg-stone-50 px-2 py-1.5 text-left hover:border-stone-500 hover:bg-white"
    >
      <span className="text-[10px] font-bold uppercase tracking-wider text-stone-500">{side}</span>
      <span className="line-clamp-2 text-sm font-medium leading-snug text-stone-900">{title}</span>
    </Link>
  );
}
