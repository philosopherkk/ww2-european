'use client';

import { useRouter } from 'next/navigation';
import EraSearch from '@/components/EraSearch';

export default function HubSearch() {
  const router = useRouter();
  return (
    <div className="rounded-xl border border-stone-300 bg-white p-4 shadow-sm">
      <p className="text-sm font-medium text-stone-800">Search the wars and the era chapters</p>
      <div className="mt-3">
        <EraSearch
          scope="ww2"
          level="secondary"
          onOpenIncident={(id) => router.push(`/ww2?event=${encodeURIComponent(id)}&tab=map&level=secondary`)}
          onOpenPerson={() => router.push('/ww2?tab=people&level=secondary')}
        />
      </div>
    </div>
  );
}
