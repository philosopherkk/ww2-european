'use client';

import { useEffect, useId, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Search } from 'lucide-react';
import type { EraPeriodId } from '@/lib/eras/types';
import {
  eraSearchHref,
  groupEraSearch,
  indexEraSearch,
  type EraSearchKind,
  type EraSearchRecord,
} from '@/lib/eras/search';

type LoadState =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'ready'; records: EraSearchRecord[] }
  | { status: 'error' };

const IDLE: LoadState = { status: 'idle' };
const EMPTY: EraSearchRecord[] = [];
let shared: LoadState = IDLE;
const listeners = new Set<() => void>();

function publish(state: LoadState) {
  shared = state;
  for (const listener of listeners) listener();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getSnapshot() {
  return shared;
}

function getServerSnapshot() {
  return IDLE;
}

function isCatalogue(value: unknown): value is EraSearchRecord[] {
  if (!Array.isArray(value) || value.length === 0) return false;
  const row = value[0] as Partial<EraSearchRecord> | null;
  return Boolean(
    row &&
      (row.kind === 'incident' || row.kind === 'person') &&
      typeof row.id === 'string' &&
      typeof row.periodId === 'string' &&
      typeof row.title === 'string'
  );
}

function requestEraSearchCatalogue(force = false) {
  if (shared.status === 'loading') return;
  if (!force && shared.status === 'ready') return;
  publish({ status: 'loading' });
  void fetch('/api/era-search', { headers: { Accept: 'application/json' } })
    .then(async (response) => {
      if (!response.ok) throw new Error(String(response.status));
      const payload: unknown = await response.json();
      if (!isCatalogue(payload)) throw new Error('bad catalogue');
      publish({ status: 'ready', records: payload });
    })
    .catch(() => {
      publish({ status: 'error' });
    });
}

function useEraSearchCatalogue(): LoadState {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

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
  periodId,
  level,
  onOpenIncident,
  onOpenPerson,
}: {
  periodId: EraPeriodId;
  level: string;
  onOpenIncident: (id: string) => void;
  onOpenPerson: (id: string) => void;
}) {
  const router = useRouter();
  const catalogue = useEraSearchCatalogue();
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
  const records = catalogue.status === 'ready' ? catalogue.records : EMPTY;
  const ready = catalogue.status === 'ready';
  const failed = catalogue.status === 'error';
  const waiting = !ready && !failed;

  const index = useMemo(() => indexEraSearch(records), [records]);
  const groups = useMemo(() => groupEraSearch(index, query), [index, query]);
  const flat = useMemo(
    () => [...groups.incidents, ...groups.people],
    [groups.incidents, groups.people],
  );
  const safeHighlight = flat.length === 0 ? -1 : Math.min(highlight, flat.length - 1);
  const activeId = safeHighlight >= 0 ? optionId(listId, flat[safeHighlight]) : undefined;
  const trimmed = query.trim();

  useEffect(() => {
    if (open) requestEraSearchCatalogue();
  }, [open]);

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
    router.push(eraSearchHref(record, level));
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
    if (!open) {
      setQuery('');
      setHighlight(0);
      requestEraSearchCatalogue();
    }
    setOpen((value) => !value);
  }

  function warm() {
    requestEraSearchCatalogue();
  }

  return (
    <div ref={rootRef} onKeyDown={onKeyDown}>
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={onToggle}
        onMouseEnter={warm}
        onFocus={warm}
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
            {waiting && <p className="px-3 py-2 text-sm text-stone-400">Loading search index…</p>}
            {failed && (
              <p className="px-3 py-2 text-sm text-stone-400">
                The search index did not load.{' '}
                <button
                  type="button"
                  onClick={() => requestEraSearchCatalogue(true)}
                  className="font-medium text-stone-200 underline"
                >
                  Try again
                </button>
              </p>
            )}
            {ready && trimmed === '' && (
              <p className="px-3 py-2 text-sm text-stone-400">Type a name, a place, or a year.</p>
            )}
            {ready && trimmed !== '' && flat.length === 0 && (
              <p className="px-3 py-2 text-sm text-stone-400">No matches.</p>
            )}
            {ready && groups.incidents.length > 0 && (
              <ResultGroup
                heading="Incidents"
                records={groups.incidents}
                startIndex={0}
                activeIndex={safeHighlight}
                listId={listId}
                periodId={periodId}
                level={level}
                onActivate={activate}
                onClose={close}
                onHighlight={setHighlight}
              />
            )}
            {ready && groups.people.length > 0 && (
              <ResultGroup
                heading="People"
                records={groups.people}
                startIndex={groups.incidents.length}
                activeIndex={safeHighlight}
                listId={listId}
                periodId={periodId}
                level={level}
                onActivate={activate}
                onClose={close}
                onHighlight={setHighlight}
              />
            )}
            {ready && groups.truncated && (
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
  onClose,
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
  onClose: () => void;
  onHighlight: (index: number) => void;
}) {
  return (
    <div>
      <p className="px-3 pb-1 pt-2 text-[10px] font-medium uppercase tracking-wider text-stone-500">{heading}</p>
      {records.map((record, offset) => {
        const index = startIndex + offset;
        const active = index === activeIndex;
        return (
          <Link
            key={`${record.kind}-${record.periodId}-${record.id}`}
            id={optionId(listId, record)}
            role="option"
            aria-selected={active}
            data-active={active ? 'true' : undefined}
            href={eraSearchHref(record, level)}
            prefetch={false}
            onMouseEnter={() => onHighlight(index)}
            onClick={(event) => {
              if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
              if (record.periodId !== periodId) {
                onClose();
                return;
              }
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
          </Link>
        );
      })}
    </div>
  );
}
