import { Suspense } from 'react';
import type { Metadata } from 'next';
import { connection } from 'next/server';
import { notFound } from 'next/navigation';
import EraView from '@/components/EraView';
import { ERA_PERIODS, eraPeriodById, isEraPeriodId } from '@/lib/eras';
import { eraYearLabel } from '@/lib/eras/format';
import { chunkForPeriod, summarizePeriod } from '@/lib/eras/period-catalogue';
import { eraShareTitle } from '@/lib/eras/share';
import { toursForScope } from '@/lib/eras/tours';

interface PageProps {
  params: Promise<{ period: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

function firstQuery(value: string | string[] | undefined): string | undefined {
  if (Array.isArray(value)) return value[0];
  return value;
}

export function generateStaticParams() {
  return ERA_PERIODS.map((period) => ({ period: period.id }));
}

export async function generateMetadata({ params, searchParams }: PageProps): Promise<Metadata> {
  const { period } = await params;
  const query = await searchParams;
  const found = eraPeriodById(period);
  if (!found) return { title: 'Era' };
  const events = found.episodes.flatMap((episode) => episode.events);
  const tour = toursForScope(found.id).find((item) => item.id === firstQuery(query.tour));
  const event = events.find((item) => item.id === firstQuery(query.event));
  const episode = found.episodes[0];
  const title = eraShareTitle({
    periodLabel: found.label,
    tourTitle: tour?.title,
    eventTitle: event?.title,
    fallback: episode?.title ?? found.label,
  });
  const yearNumber = Number(firstQuery(query.year));
  const yearLabel = Number.isFinite(yearNumber) ? eraYearLabel(yearNumber) : '';
  const detail = tour?.blurb ?? event?.mapNote ?? episode?.lines[0]?.summary ?? found.label;
  const description = `${yearLabel ? `${yearLabel}. ` : ''}${detail}`;
  return {
    title,
    description,
    openGraph: { title, description },
  };
}

/** Lets the page shell stay prerendered while the title follows the query string. */
async function EraShareMetadata() {
  await connection();
  return null;
}

export default async function EraPeriodPage({ params }: PageProps) {
  const { period } = await params;
  if (!isEraPeriodId(period)) notFound();
  const found = eraPeriodById(period);
  if (!found) notFound();
  const summary = summarizePeriod(found);
  const initialChunk = chunkForPeriod(found, 0);
  if (!initialChunk) notFound();
  return (
    <>
      <Suspense fallback={null}>
        <EraShareMetadata />
      </Suspense>
      <EraView key={summary.id} summary={summary} initialChunk={initialChunk} />
    </>
  );
}
