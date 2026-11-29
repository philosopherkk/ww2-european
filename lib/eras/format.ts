import type { EraKind, EraPrecision } from '@/lib/eras/types';

const MONTH_NAMES = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

export function eraKindLabel(kind: EraKind): string {
  switch (kind) {
    case 'battle':
      return 'Battle';
    case 'siege':
      return 'Siege';
    case 'treaty':
      return 'Treaty';
    case 'rising':
      return 'Rising';
    case 'succession':
      return 'Succession';
    case 'invasion':
      return 'Invasion';
    case 'diplomacy':
      return 'Diplomacy';
    default: {
      const exhaustive: never = kind;
      return exhaustive;
    }
  }
}

/** Same marks the war maps use where the kind already exists there. */
export function eraKindEmoji(kind: EraKind): string {
  switch (kind) {
    case 'battle':
      return '⚔️';
    case 'siege':
      return '🛡️';
    case 'treaty':
      return '📜';
    case 'rising':
      return '✊';
    case 'succession':
      return '👑';
    case 'invasion':
      return '🪖';
    case 'diplomacy':
      return '🤝';
    default: {
      const exhaustive: never = kind;
      return exhaustive;
    }
  }
}

/**
 * Historical year from an era date. A leading minus is BCE: `-2600` is 2600 BCE,
 * and the value is negative so it sorts before year 1. There is no year 0.
 * Dates from year 1 onward stay `0001`…`2026` and are unchanged.
 */
export function eraYearNumber(iso: string): number {
  if (iso.startsWith('-')) {
    const match = /^-(\d+)/.exec(iso);
    const year = match ? Number(match[1]) : NaN;
    if (!Number.isFinite(year) || year < 1) return NaN;
    return -year;
  }
  const year = Number(iso.slice(0, 4));
  return Number.isFinite(year) ? year : NaN;
}

/** Reader label. BCE years read “2600 BCE”. Years from 1 CE stay plain numbers. */
export function eraYearLabel(year: number): string {
  if (!Number.isFinite(year) || year === 0) return '';
  if (year < 0) return `${-year} BCE`;
  return String(year);
}

/** Sort key. BCE precedes year 1, and there is no zero year between them. */
export function eraDateValue(iso: string): number {
  const bce = iso.startsWith('-');
  const body = bce ? iso.slice(1) : iso;
  const [yearText, monthText = '0', dayText = '0'] = body.split('-');
  const year = Number(yearText);
  if (!Number.isFinite(year)) return 0;
  const signed = bce ? -year : year;
  return signed * 10000 + Number(monthText) * 100 + Number(dayText);
}

function eraDateParts(iso: string): { year: number; bce: boolean; month?: number; day?: number } {
  const bce = iso.startsWith('-');
  const body = bce ? iso.slice(1) : iso;
  const [yearText, monthText, dayText] = body.split('-');
  const year = Number(yearText);
  return {
    year,
    bce,
    month: monthText ? Number(monthText) : undefined,
    day: dayText ? Number(dayText) : undefined,
  };
}

function yearWithEra(year: number, bce: boolean): string {
  return bce ? `${year} BCE` : String(year);
}

function yearMonthKey(iso: string): string {
  const bce = iso.startsWith('-');
  const body = bce ? iso.slice(1) : iso;
  const [year, month = ''] = body.split('-');
  return `${bce ? '-' : ''}${year}-${month}`;
}

export function eraLongDate(iso: string, precision: EraPrecision): string {
  const parts = eraDateParts(iso);
  if (!Number.isFinite(parts.year) || parts.year < 1) return iso;
  const yearLabel = yearWithEra(parts.year, parts.bce);
  if (precision === 'year') return yearLabel;
  const month = parts.month ? MONTH_NAMES[parts.month - 1] : undefined;
  if (!month) return iso;
  if (precision === 'month' || !parts.day) return `${month} ${yearLabel}`;
  return `${parts.day} ${month} ${yearLabel}`;
}

/** One month when the span sits inside it, otherwise the two month names from the dates. */
export function eraSpanMonthLabel(from: string, to: string): string {
  if (yearMonthKey(from) === yearMonthKey(to)) return eraLongDate(from, 'month');
  return `${eraLongDate(from, 'month')} – ${eraLongDate(to, 'month')}`;
}
