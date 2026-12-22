import type { ChainScope, ChainStop } from '@/lib/eras/chains';

/**
 * Titles of chain stops, copied from the cards they point at.
 * `verify:data` rejects a label that no longer matches the card.
 */
export const CHAIN_STOP_TITLES: Record<string, string> = {
  'persia-greece\0marathon_490': 'Battle of Marathon',
  'persia-greece\0salamis_480': 'Battle of Salamis',
  'alexanders-world\0issus_333': 'Battle of Issus',
  'alexanders-world\0gaugamela_331': 'Battle of Gaugamela',
  'romes-rise\0cannae_216': 'Battle of Cannae',
  'romes-rise\0zama_202': 'Battle of Zama',
  'roman-empire\0actium_31': 'Battle of Actium',
  'roman-empire\0adrianople_378': 'Battle of Adrianople',
  'roman-empire\0rome_410': 'Alaric sacks Rome',
  'kingdoms-after-rome\0battle_of_yarmouk_636': 'Battle of Yarmouk',
  'kingdoms-after-rome\0battle_of_tours': 'Battle of Tours',
  'crusades-kingdoms\0constantinople_1453': 'Fall of Constantinople',
  'oceans-empires\0diu_1509': 'Battle of Diu',
  'oceans-empires\0goa_1510': 'Portuguese conquest of Goa',
  'oceans-empires\0malacca_1511': 'Capture of Malacca',
  'oceans-empires\0tenochtitlan_1521': 'Fall of Tenochtitlán',
  'oceans-empires\0cajamarca_1532': 'Cajamarca',
  'oceans-empires\0blenheim_1704': 'Battle of Blenheim',
  'oceans-empires\0poltava_1709': 'Battle of Poltava',
  'oceans-empires\0yorktown_1781': 'Siege of Yorktown',
  'revolutions-industry\0austerlitz_1805': 'Battle of Austerlitz',
  'revolutions-industry\0leipzig_1813': 'Battle of Leipzig',
  'revolutions-industry\0battle_of_waterloo': 'Battle of Waterloo',
  'ww2\0invasion_poland': 'Germany invades Poland',
  'ww2\0yalta': 'The Yalta Conference: occupation, Poland and the United Nations',
  'ww2\0potsdam': 'The Potsdam Conference: the settlement of Europe',
  'ww2\0korea_divided_1945': 'The 38th parallel: Korea is occupied in two halves',
  'world-wars-modern\0berlin_airlift_1948': 'Allies begin the Berlin Airlift',
  'world-wars-modern\0korean_war_1950': 'North Korea invades South Korea',
};

/** Month key for a Second World War stop, so the war map opens on that month. */
export const WW2_CHAIN_MONTHS: Record<string, string> = {
  invasion_poland: '1939-09',
  yalta: '1945-02',
  potsdam: '1945-07',
  korea_divided_1945: '1945-09',
};

export function chainStopKey(scope: ChainScope, eventId: string): string {
  return `${scope}\0${eventId}`;
}

export function chainStopTitle(stop: ChainStop): string | undefined {
  return CHAIN_STOP_TITLES[chainStopKey(stop.scope, stop.eventId)];
}

export function chainStopHref(stop: ChainStop, level: string): string {
  const params = new URLSearchParams();
  params.set('event', stop.eventId);
  if (level) params.set('level', level);
  if (stop.scope === 'ww2') {
    const month = WW2_CHAIN_MONTHS[stop.eventId];
    if (month) params.set('month', month);
    params.set('tab', 'map');
    return `/ww2?${params.toString()}`;
  }
  return `/era/${stop.scope}?${params.toString()}`;
}
