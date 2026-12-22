import Link from 'next/link';
import HubSearch from '@/components/HubSearch';
import { ERA_PERIOD_CATALOGUE, eraPlainName } from '@/lib/eras/catalogue';
import type { EraPeriodId } from '@/lib/eras/types';
import { ERA_TOURS } from '@/lib/eras/tours';

const PERIODS: EraPeriodId[] = [
  'first-cities',
  'bronze-kingdoms',
  'iron-empires',
  'persia-greece',
  'alexanders-world',
  'romes-rise',
  'roman-empire',
  'kingdoms-after-rome',
  'crusades-kingdoms',
  'oceans-empires',
  'revolutions-industry',
  'world-wars-modern',
];

const FEATURED = ['alexanders-march', 'hannibals-war', 'road-to-ww2'] as const;

export default function Home() {
  const tours = FEATURED.map((id) => ERA_TOURS.find((tour) => tour.id === id)).filter(
    (tour): tour is (typeof ERA_TOURS)[number] => Boolean(tour),
  );

  return (
    <main className="mx-auto w-full max-w-5xl flex-1 px-5 py-10 sm:py-16">
      <p className="text-xs font-semibold uppercase tracking-widest text-stone-500">Worldwarpedia</p>
      <h1 className="mt-2 font-serif text-4xl font-bold tracking-tight text-stone-900 sm:text-5xl">
        Wars and eras, month by month
      </h1>
      <p className="mt-4 max-w-2xl text-lg leading-relaxed text-stone-700">
        Choose the First World War, the Second World War, or one of the twelve era chapters. Each map
        keeps its own months or years, borders, and reading levels.
      </p>

      <div className="mt-8">
        <HubSearch />
      </div>

      <div className="mt-9 grid gap-4 md:grid-cols-3">
        <Link
          href="/ww1"
          className="group rounded-xl border border-stone-300 bg-white p-6 shadow-sm transition hover:border-stone-500 hover:shadow-md"
        >
          <p className="text-xs font-semibold uppercase tracking-wide text-stone-500">1914 — 1918</p>
          <h2 className="mt-1 text-2xl font-bold text-stone-900 group-hover:underline">The First World War</h2>
          <p className="mt-2 text-sm leading-relaxed text-stone-600">
            July 1914 to November 1918, with the changing alliances and the fronts that mattered each month.
          </p>
        </Link>
        <Link
          href="/ww2"
          className="group rounded-xl border border-stone-300 bg-white p-6 shadow-sm transition hover:border-stone-500 hover:shadow-md"
        >
          <p className="text-xs font-semibold uppercase tracking-wide text-stone-500">1937 — 1945</p>
          <h2 className="mt-1 text-2xl font-bold text-stone-900 group-hover:underline">The Second World War</h2>
          <p className="mt-2 text-sm leading-relaxed text-stone-600">
            January 1937 to August 1945, with month-by-month borders, army movements, and a world context layer.
          </p>
        </Link>
        <Link
          href="/era/first-cities"
          className="group rounded-xl border border-stone-300 bg-white p-6 shadow-sm transition hover:border-stone-500 hover:shadow-md"
        >
          <p className="text-xs font-semibold uppercase tracking-wide text-stone-500">Twelve chapters</p>
          <h2 className="mt-1 text-2xl font-bold text-stone-900 group-hover:underline">World era atlas</h2>
          <p className="mt-2 text-sm leading-relaxed text-stone-600">
            From the first cities to the modern world, with a year slider and the events of each chapter.
          </p>
        </Link>
      </div>

      <section className="mt-12">
        <h2 className="font-serif text-2xl font-semibold text-stone-900">Era chapters</h2>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {PERIODS.map((id) => {
            const bound = ERA_PERIOD_CATALOGUE[id];
            return (
              <li key={id}>
                <Link
                  href={`/era/${id}`}
                  className="block rounded-lg border border-stone-300 bg-white px-4 py-3 hover:border-stone-500"
                >
                  <span className="block text-sm font-semibold text-stone-900">{eraPlainName(id)}</span>
                  <span className="mt-0.5 block text-xs text-stone-500">{bound.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="mt-12">
        <h2 className="font-serif text-2xl font-semibold text-stone-900">Featured tours</h2>
        <ul className="mt-4 grid gap-3 md:grid-cols-3">
          {tours.map((tour) => {
            const href =
              tour.scope === 'ww2'
                ? `/ww2?tour=${tour.id}`
                : `/era/${tour.scope}?tour=${tour.id}`;
            return (
              <li key={tour.id}>
                <Link
                  href={href}
                  className="block h-full rounded-lg border border-stone-300 bg-white px-4 py-3 hover:border-stone-500"
                >
                  <span className="block text-sm font-semibold text-stone-900">{tour.title}</span>
                  <span className="mt-1 block text-xs leading-relaxed text-stone-600">{tour.blurb}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>
    </main>
  );
}
