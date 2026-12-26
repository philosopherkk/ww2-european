import { cacheLife } from 'next/cache';
import { eraChunkStaticParams, readEraChunk } from '@/lib/eras/period-catalogue';
import type { EraChunkPayload } from '@/lib/eras/period-summary';

export function generateStaticParams() {
  return eraChunkStaticParams();
}

export async function GET(_request: Request, context: { params: Promise<{ period: string; chunk: string }> }) {
  const { period, chunk } = await context.params;
  const payload = await readCachedChunk(period, chunk);
  if (!payload) {
    return Response.json({ error: 'Unknown chunk' }, { status: 404 });
  }
  return Response.json(payload, {
    headers: {
      'Cache-Control': 'public, max-age=3600, stale-while-revalidate=86400',
    },
  });
}

async function readCachedChunk(period: string, chunk: string): Promise<EraChunkPayload | null> {
  'use cache';
  cacheLife('max');
  return readEraChunk(period, chunk);
}
