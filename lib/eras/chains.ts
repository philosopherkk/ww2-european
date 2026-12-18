import type { EraPeriodId } from '@/lib/eras/types';

/** An era chapter, or the Second World War map, which is not one of the twelve periods. */
export type ChainScope = EraPeriodId | 'ww2';

/**
 * One turning point already filed in that scope. A chain only points at those
 * ids. It does not add a card.
 */
export interface ChainStop {
  scope: ChainScope;
  eventId: string;
}

export interface EraChain {
  id: string;
  title: string;
  /** Short reader line. It only names stops already filed. */
  blurb: string;
  stops: readonly ChainStop[];
}

/** Immediate neighbours of one stop, for a Before → After jump. */
export interface CausalJump {
  chainId: string;
  before?: ChainStop;
  after?: ChainStop;
}

export const ERA_CHAINS: readonly EraChain[] = [
  {
    id: 'marathon-to-gaugamela',
    title: 'From Marathon to Gaugamela',
    blurb: 'Marathon and Salamis are fought, then Issus and Gaugamela.',
    stops: [
      { scope: 'persia-greece', eventId: 'marathon_490' },
      { scope: 'persia-greece', eventId: 'salamis_480' },
      { scope: 'alexanders-world', eventId: 'issus_333' },
      { scope: 'alexanders-world', eventId: 'gaugamela_331' },
    ],
  },
  {
    id: 'cannae-to-actium',
    title: 'From Cannae to Actium',
    blurb: 'Cannae and Zama are fought, then Actium is fought.',
    stops: [
      { scope: 'romes-rise', eventId: 'cannae_216' },
      { scope: 'romes-rise', eventId: 'zama_202' },
      { scope: 'roman-empire', eventId: 'actium_31' },
    ],
  },
  {
    id: 'adrianople-to-tours',
    title: 'From Adrianople to Tours',
    blurb: 'Adrianople is fought and Rome is sacked, then Yarmouk and Tours are fought.',
    stops: [
      { scope: 'roman-empire', eventId: 'adrianople_378' },
      { scope: 'roman-empire', eventId: 'rome_410' },
      { scope: 'kingdoms-after-rome', eventId: 'battle_of_yarmouk_636' },
      { scope: 'kingdoms-after-rome', eventId: 'battle_of_tours' },
    ],
  },
  {
    id: 'constantinople-to-ocean-wars',
    title: 'From Constantinople to the ocean wars',
    blurb: 'Constantinople falls, then Diu, Goa, Malacca, Tenochtitlán, and Cajamarca follow.',
    stops: [
      { scope: 'crusades-kingdoms', eventId: 'constantinople_1453' },
      { scope: 'oceans-empires', eventId: 'diu_1509' },
      { scope: 'oceans-empires', eventId: 'goa_1510' },
      { scope: 'oceans-empires', eventId: 'malacca_1511' },
      { scope: 'oceans-empires', eventId: 'tenochtitlan_1521' },
      { scope: 'oceans-empires', eventId: 'cajamarca_1532' },
    ],
  },
  {
    id: 'blenheim-to-waterloo',
    title: 'From Blenheim to Waterloo',
    blurb: 'Blenheim, Poltava, and Yorktown come first, then Austerlitz, Leipzig, and Waterloo.',
    stops: [
      { scope: 'oceans-empires', eventId: 'blenheim_1704' },
      { scope: 'oceans-empires', eventId: 'poltava_1709' },
      { scope: 'oceans-empires', eventId: 'yorktown_1781' },
      { scope: 'revolutions-industry', eventId: 'austerlitz_1805' },
      { scope: 'revolutions-industry', eventId: 'leipzig_1813' },
      { scope: 'revolutions-industry', eventId: 'battle_of_waterloo' },
    ],
  },
  {
    id: 'poland-to-korea',
    title: 'From the invasion of Poland to Korea',
    blurb: 'Germany invades Poland, Yalta and Potsdam follow, the Berlin Airlift begins, and North Korea invades.',
    stops: [
      { scope: 'ww2', eventId: 'invasion_poland' },
      { scope: 'ww2', eventId: 'yalta' },
      { scope: 'ww2', eventId: 'potsdam' },
      { scope: 'ww2', eventId: 'korea_divided_1945' },
      { scope: 'world-wars-modern', eventId: 'berlin_airlift_1948' },
      { scope: 'world-wars-modern', eventId: 'korean_war_1950' },
    ],
  },
];

export function chainById(id: string): EraChain | undefined {
  return ERA_CHAINS.find((chain) => chain.id === id);
}

/** Other filed stops that share a chain with this event, in chain order. */
export function relatedIds(eventId: string): readonly ChainStop[] {
  const out: ChainStop[] = [];
  const seen = new Set<string>();
  for (const chain of ERA_CHAINS) {
    if (!chain.stops.some((stop) => stop.eventId === eventId)) continue;
    for (const stop of chain.stops) {
      if (stop.eventId === eventId) continue;
      const key = `${stop.scope}\0${stop.eventId}`;
      if (seen.has(key)) continue;
      seen.add(key);
      out.push(stop);
    }
  }
  return out;
}

/** The previous and next stop on each chain that includes this event. */
export function causalJumps(eventId: string): readonly CausalJump[] {
  const jumps: CausalJump[] = [];
  for (const chain of ERA_CHAINS) {
    const index = chain.stops.findIndex((stop) => stop.eventId === eventId);
    if (index < 0) continue;
    jumps.push({
      chainId: chain.id,
      before: index > 0 ? chain.stops[index - 1] : undefined,
      after: index + 1 < chain.stops.length ? chain.stops[index + 1] : undefined,
    });
  }
  return jumps;
}
