'use client';

import { useEffect, useMemo, useRef } from 'react';
import Link from 'next/link';
import { ChevronDown } from 'lucide-react';
import { eraMenuLinks } from '@/lib/eras/catalogue';

const WW1_BASE = process.env.NEXT_PUBLIC_WW1_URL ?? 'https://ww1-european.vercel.app';

export default function ErasMenu({
  current,
  grouped = false,
  className = '',
}: {
  current?: string;
  /** Sit in a shared control group, without a border of its own. */
  grouped?: boolean;
  className?: string;
}) {
  const detailsRef = useRef<HTMLDetailsElement>(null);
  const links = useMemo(() => eraMenuLinks(WW1_BASE), []);
  const onEra = Boolean(current?.startsWith('/era/'));
  const summaryClass = grouped
    ? `flex h-full cursor-pointer list-none items-center gap-1 rounded-l-lg px-2 py-1.5 text-sm font-medium sm:px-2.5 [&::-webkit-details-marker]:hidden ${
        onEra ? 'bg-stone-50 text-stone-900' : 'text-stone-200 hover:bg-stone-800 hover:text-white'
      }`
    : 'flex cursor-pointer list-none items-center gap-1 rounded-lg border border-stone-600 px-2 py-1.5 text-sm font-medium text-stone-200 hover:bg-stone-800 hover:text-white sm:px-2.5 [&::-webkit-details-marker]:hidden';

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape' || !detailsRef.current?.open) return;
      detailsRef.current.open = false;
      const summary = detailsRef.current.querySelector('summary');
      if (summary instanceof HTMLElement) summary.focus();
    };
    const onPointer = (event: MouseEvent) => {
      const details = detailsRef.current;
      if (!details?.open) return;
      if (details.contains(event.target as Node)) return;
      details.open = false;
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onPointer);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onPointer);
    };
  }, []);

  function closeMenu() {
    if (detailsRef.current) detailsRef.current.open = false;
  }

  return (
    <details ref={detailsRef} className={`${grouped ? 'relative flex' : 'relative'} ${className}`}>
      <summary className={summaryClass}>
        Era
        <ChevronDown size={14} aria-hidden />
      </summary>
      <div className="absolute right-0 z-[800] mt-1 max-h-[70vh] w-[min(24rem,calc(100vw-1.5rem))] overflow-auto rounded-lg border border-stone-600 bg-stone-900 py-1 text-left shadow-lg">
        {links.map((item) => {
          const selected = current === item.href;
          const itemClass = `block px-3 py-1.5 hover:bg-stone-800 ${
            selected ? 'bg-stone-800 text-white' : 'text-stone-200'
          }`;
          const body = (
            <>
              <span className="block text-sm font-medium leading-snug">
                {item.label}
                {item.plain ? <span className="font-normal text-stone-400"> — {item.plain}</span> : null}
              </span>
              <span className="block text-[11px] text-stone-500">{item.detail}</span>
            </>
          );
          return (
            <span key={item.id}>
              {item.id === 'ww1' && (
                <p className="px-3 pb-1 pt-2 text-[10px] font-medium uppercase tracking-wider text-stone-500">
                  28 July 1914 – 2 September 1945
                </p>
              )}
              {item.id === 'ww1' ? (
                <a href={item.href} aria-current={selected ? 'page' : undefined} onClick={closeMenu} className={itemClass}>
                  {body}
                </a>
              ) : (
                <Link
                  href={item.href}
                  prefetch={false}
                  aria-current={selected ? 'page' : undefined}
                  onClick={closeMenu}
                  className={itemClass}
                >
                  {body}
                </Link>
              )}
            </span>
          );
        })}
      </div>
    </details>
  );
}
