import { cacheLife } from 'next/cache';
import { WW2_EVENT_YEARS, type WW2EventDetail } from '@/lib/data/event-summary';
import { detailsForYear } from '@/lib/data/ww2-event-catalogue';

export function generateStaticParams() {
  return WW2_EVENT_YEARS.map((year) => ({ year: String(year) }));
}

export async function GET(_request: Request, context: { params: Promise<{ year: string }> }) {
  const { year } = await context.params;
  const details = await readYearDetails(year);
  if (!details) {
    return Response.json({ error: 'Unknown year' }, { status: 404 });
  }
  return Response.json(details, {
    headers: {
      'Cache-Control': 'public, max-age=3600, stale-while-revalidate=86400',
    },
  });
}

async function readYearDetails(year: string): Promise<Record<string, WW2EventDetail> | null> {
  'use cache';
  cacheLife('max');
  if (!/^\d{4}$/.test(year)) return null;
  return detailsForYear(Number(year));
}
