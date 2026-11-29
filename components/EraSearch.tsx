'use client';

import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { Search } from 'lucide-react';
import type { EraPeriodId } from '@/lib/eras/types';
import {
  eraSearchHref,
  groupEraSearch,
  indexEraSearch,
  type EraSearchKind,
  type EraSearchRecord,
} from '@/lib/eras/search';

function kindWord(kind: EraSearchKind): string {
  switch (kind) {
    case 'incident':
      return 'Incident';
    case 'person':
      return 'Person';
    default: {
      const exhaustive: never = kind;
      return exhaustive;
    }
  }
}

export default function EraSearch({
  catalogue,
  periodId,
  level,
  onOpenIncident,
  onOpenPerson,
}: {
  catalogue: EraSearchRecord[];
  periodId: EraPeriodId;
  level: string;
  onOpenIncident: (id: string) => void;
  onOpenPerson: (id: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [highlight, setHighlight] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const reactId = useId();
  const panelId = `${reactId}-panel`;
  const listId = `${reactId}-list`;
  const inputId = `${reactId}-input`;

  const index = useMemo(() => indexEraSearch(catalogue), [catalogue]);
  const groups = useMemo(() => groupEraSearch(index, query), [index, query]);
  const flat = useMemo(
    () => [...groups.incidents, ...groups.people],
    [groups.incidents, groups.people],
  );
  const safeHighlight = flat.length === 0 ? -1 : Math.min(highlight, flat.length - 1);
  const activeId = safeHighlight >= 0 ? optionId(listId, flat[safeHighlight]) : undefined;
  const trimmed = query.trim();

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onPointer = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', onPointer);
    return () => document.removeEventListener('mousedown', onPointer);
  }, [open]);

  useEffect(() => {
    if (!open || safeHighlight < 0) return;
    const node = listRef.current?.querySelector('[data-active="true"]');
    if (node instanceof HTMLElement) node.scrollIntoView({ block: 'nearest' });
  }, [open, safeHighlight, trimmed]);

  function close() {
    setOpen(false);
    buttonRef.current?.focus();
  }

  function activate(record: EraSearchRecord) {
    setOpen(false);
    if (record.periodId === periodId) {
      switch (record.kind) {
        case 'incident':
          onOpenIncident(record.id);
          return;
        case 'person':
          onOpenPerson(record.id);
          return;
        default: {
          const exhaustive: never = record.kind;
          return exhaustive;
        }
      }
    }
    window.location.assign(eraSearchHref(record, level));
  }

  function onKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    if (event.key === 'Escape') {
      event.preventDefault();
      event.stopPropagation();
      close();
      return;
    }
    if (event.target !== inputRef.current) return;
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setHighlight((current) => (flat.length === 0 ? 0 : Math.min(flat.length - 1, current + 1)));
      return;
    }
    if (event.key === 'ArrowUp') {
      event.preventDefault();
      setHighlight((current) => Math.max(0, current - 1));
      return;
    }
    if (event.key === 'Enter') {
      const chosen = flat[safeHighlight];
      if (!chosen) return;
      event.preventDefault();
      activate(chosen);
    }
  }

  function onToggle() {
    setOpen((value) => {
      const next = !value;
      if (next) {
        setQuery('');
        setHighlight(0);
      }
      return next;
    });
  }

  return (
    <div ref={rootRef} onKeyDown={onKeyDown}>
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={onToggle}
        className={`flex cursor-pointer items-center gap-1 rounded-lg border border-stone-600 px-2 py-1.5 text-sm font-medium sm:px-2.5 ${
          open
            ? 'bg-stone-50 text-stone-900'
            : 'text-stone-200 hover:bg-stone-800 hover:text-white'
        }`}
      >
        <Search size={14} aria-hidden />
        Search
      </button>
      {open && (
        <div
          id={panelId}
          role="dialog"
          aria-label="Search"
          className="absolute right-0 z-[800] mt-1 flex max-h-[70vh] w-[min(22rem,calc(100vw-1.5rem))] flex-col overflow-hidden rounded-lg border border-stone-600 bg-stone-900 text-left shadow-lg"
        >
          <div className="border-b border-stone-700 p-2">
            <label htmlFor={inputId} className="sr-only">
              Search people and incidents
            </label>
            <input
              ref={inputRef}
              id={inputId}
              type="search"
              role="combobox"
              aria-expanded={open}
              aria-controls={listId}
              aria-autocomplete="list"
              aria-activedescendant={activeId}
              value={query}
              autoComplete="off"
              autoCorrect="off"
              spellCheck={false}
              placeholder="Name, place, or year"
              onChange={(event) => {
                setQuery(event.target.value);
                setHighlight(0);
              }}
              className="h-10 w-full rounded-md border border-stone-600 bg-stone-950 px-3 text-base text-stone-100 outline-none placeholder:text-stone-500 focus:border-stone-400 sm:text-sm"
            />
          </div>
          <div ref={listRef} id={listId} role="listbox" aria-label="Results" className="overflow-auto py-1">
            {trimmed === '' && (
              <p className="px-3 py-2 text-sm text-stone-400">Type a name, a place, or a year.</p>
            )}
            {trimmed !== '' && flat.length === 0 && (
              <p className="px-3 py-2 text-sm text-stone-400">No matches.</p>
            )}
            {groups.incidents.length > 0 && (
              <ResultGroup
                heading="Incidents"
                records={groups.incidents}
                startIndex={0}
                activeIndex={safeHighlight}
                listId={listId}
                periodId={periodId}
                level={level}
                onActivate={activate}
                onHighlight={setHighlight}
              />
            )}
            {groups.people.length > 0 && (
              <ResultGroup
                heading="People"
                records={groups.people}
                startIndex={groups.incidents.length}
                activeIndex={safeHighlight}
                listId={listId}
                periodId={periodId}
                level={level}
                onActivate={activate}
                onHighlight={setHighlight}
              />
            )}
            {groups.truncated && (
              <p className="px-3 py-2 text-[11px] text-stone-500">Keep typing to narrow the list.</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function optionId(listId: string, record: EraSearchRecord | undefined): string {
  if (!record) return '';
  return `${listId}-${record.kind}-${record.periodId}-${record.id}`;
}

function ResultGroup({
  heading,
  records,
  startIndex,
  activeIndex,
  listId,
  periodId,
  level,
  onActivate,
  onHighlight,
}: {
  heading: string;
  records: EraSearchRecord[];
  startIndex: number;
  activeIndex: number;
  listId: string;
  periodId: EraPeriodId;
  level: string;
  onActivate: (record: EraSearchRecord) => void;
  onHighlight: (index: number) => void;
}) {
  return (
    <div>
      <p className="px-3 pb-1 pt-2 text-[10px] font-medium uppercase tracking-wider text-stone-500">{heading}</p>
      {records.map((record, offset) => {
        const index = startIndex + offset;
        const active = index === activeIndex;
        return (
          <a
            key={`${record.kind}-${record.periodId}-${record.id}`}
            id={optionId(listId, record)}
            role="option"
            aria-selected={active}
            data-active={active ? 'true' : undefined}
            href={eraSearchHref(record, level)}
            onMouseEnter={() => onHighlight(index)}
            onClick={(event) => {
              if (record.periodId !== periodId) return;
              if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
              event.preventDefault();
              onActivate(record);
            }}
            className={`block px-3 py-1.5 ${active ? 'bg-stone-800 text-white' : 'text-stone-200 hover:bg-stone-800'}`}
          >
            <span className="block text-sm font-medium leading-snug">{record.title}</span>
            <span className={`block text-[11px] ${active ? 'text-stone-300' : 'text-stone-400'}`}>
              {kindWord(record.kind)} · {record.meta}
            </span>
            <span className={`block text-[11px] ${active ? 'text-stone-400' : 'text-stone-500'}`}>
              {record.plain} — {record.label}
            </span>
          </a>
        );
      })}
    </div>
  );
}
