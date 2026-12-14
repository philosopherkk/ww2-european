import { cacheLife } from 'next/cache';
import { buildEraSearchCatalogue } from '@/lib/eras/search-catalogue';
import type { EraSearchRecord } from '@/lib/eras/search';

export async function GET() {
  const records = await readEraSearchCatalogue();
  return Response.json(records, {
    headers: {
      'Cache-Control': 'public, max-age=3600, stale-while-revalidate=86400',
    },
  });
}

async function readEraSearchCatalogue(): Promise<EraSearchRecord[]> {
  'use cache';
  cacheLife('max');
  return buildEraSearchCatalogue();
}
