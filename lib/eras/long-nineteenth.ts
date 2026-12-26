import {
  LONG_NINETEENTH_AMERICAS,
  LONG_NINETEENTH_LINES,
  LONG_NINETEENTH_LINKS,
} from '@/lib/eras/americas';
import { napoleonIii, portArthur1904, sedan1870, theodoreRoosevelt } from '@/lib/eras/sourced-batch';
import { horatioNelson, trafalgar1805 } from '@/lib/eras/sourced-batch-3';
import { austerlitz1805, isandlwana1879 } from '@/lib/eras/sourced-batch-4';
import { aliwal1846, rorkesDrift1879 } from '@/lib/eras/sourced-batch-5';
import {
  adwa1896,
  adwa1896Links,
  navarino1827,
  navarino1827Links,
  navarino1827Place,
  adwa1896Place,
  alma1854,
  plevna1877,
  assaye1803,
  assaye1803Links,
  assaye1803Place,
  austerlitz1805Links,
  austerlitz1805Place,
  ayubKhan,
  balaclava1854,
  balaclava1854Links,
  balaclava1854Place,
  borodino1812,
  borodinoMoscow1812,
  borodinoMoscow1812Links,
  botha,
  burrows,
  colenso1899,
  crazyHorse,
  cuthbertCollingwood,
  cetshwayo,
  francisI,
  garnetWolseley,
  georgeCuster,
  gonvilleBromhead,
  harrySmith,
  herbertKitchener,
  ibrahimBey,
  jamesScarlett,
  johnChard,
  karlVonSchwarzenberg,
  leipzig1813,
  littleBighorn1876,
  lordCardigan,
  lordChelmsford,
  lordLucan,
  lordRaglan,
  maiwand1880,
  maiwand1880Links,
  kandaharMaiwand1880,
  menelikIi,
  mikhailKutuzov,
  muradBey,
  omdurman1898,
  oresteBaratieri,
  portArthur1904Links,
  portArthur1904Place,
  princeMenshikov,
  pyramids1798,
  pyramids1798Links,
  pyramids1798Place,
  ranjodhSingh,
  redversBuller,
  saintArnaud,
  sittingBull,
  telElKebir1882,
  tsarAlexanderI,
  ulundi1879,
  villeneuve,
  appomattox1865,
  appomattox1865Links,
  appomattox1865Place,
  concon1891,
  concon1891Links,
  concon1891Place,
  nile1798,
  nile1798Links,
  nile1798Place,
  nile1798Voyage,
  valmy1792,
  valmy1792Links,
  valmy1792March,
  emilKorner,
  fortSumter1861,
  fortSumter1861Links,
  fortSumter1861Place,
  joseManuelBalmaceda,
  pgtBeauregard,
  robertAnderson,
  ulyssesSGrant,
  inkerman1854,
  inkerman1854Links,
  inkerman1854Place,
  koniggratz1866,
  koniggratz1866Links,
  koniggratz1866Place,
  spionKop1900,
  spionKop1900Links,
  spionKop1900Place,
  helmuthVonMoltke,
  charlesWarren,
  pyramidsAlexCairo1798,
  pyramidsAlexCairo1798Links,
  majuba1881,
  majuba1881Links,
  majuba1881Place,
  sinope1853,
  tsushima1905,
  tsushima1905Links,
  tsushima1905Place,
  LONG_NINETEENTH_MAP_LINES,
  LONG_NINETEENTH_MAP_LINKS,
  solferino1859,
  solferino1859Place,
  solferino1859Links,
  victorEmmanuelIi,
  francisJoseph,
  manilaBay1898,
  manilaBay1898Voyage,
  manilaBay1898Links,
  georgeDewey,
  ayacucho1824,
  ayacucho1824Place,
  ayacucho1824Links,
  antonioJoseDeSucre,
  sobraon1846,
  sobraon1846Place,
  sobraon1846Links,
  hughGough,
  tejSingh,
  gujrat1849,
  gujrat1849Place,
  gujrat1849Links,
  paardeberg1900,
  paardeberg1900Place,
  paardeberg1900Links,
  lordRoberts,
  pietCronje,
  talavera1809,
  talavera1809Place,
  talavera1809Links,
  cuesta,
  salamanca1812,
  salamanca1812Place,
  salamanca1812Links,
  marmont,
  vitoria1813,
  vitoria1813Place,
  vitoria1813Links,
  josephBonaparte,
  copenhagen1801,
  copenhagen1801Place,
  copenhagen1801Links,
  hydeParker,
  wagram1809,
  wagram1809Place,
  wagram1809Links,
  newOrleans1815,
  newOrleans1815Place,
  newOrleans1815Links,
  andrewJackson,
  edwardPakenham,
  corunna1809,
  corunna1809Place,
  corunna1809Links,
  johnMoore,
  soult,
  albuera1811,
  albuera1811Place,
  albuera1811Links,
  beresford,
  bussaco1810,
  bussacoTorresVedras1810,
  bussaco1810Links,
  andreMassena,
  vimeiro1808,
  vimeiro1808Place,
  vimeiro1808Links,
  junot,
  douro1809,
  gaiaPorto1809,
  douro1809Links,
  badajoz1812,
  badajoz1812Place,
  badajoz1812Links,
  philippon,
  rolica1808,
  rolica1808Place,
  rolica1808Links,
  delaborde,
  fuentes1811,
  fuentes1811Place,
  fuentes1811Links,
  orthez1814,
  orthez1814Place,
  orthez1814Links,
  toulouse1814,
  toulouse1814Place,
  toulouse1814Links,
  ciudadRodrigo1812,
  ciudadRodrigo1812Place,
  ciudadRodrigo1812Links,
  barrie,
  ferozeshah1845,
  ferozeshah1845Place,
  ferozeshah1845Links,
  henryHardinge,
  lalSingh,
  mudki1845,
  mudki1845Place,
  mudki1845Links,
  chillianwala1849,
  chillianwala1849Place,
  chillianwala1849Links,
  magersfontein1899,
  magersfontein1899Place,
  magersfontein1899Links,
  lordMethuen,
  deLaRey,
  kambula1879,
  kambula1879Place,
  kambula1879Links,
  evelynWood,
  gingindlovu1879,
  gingindlovuEshowe1879,
  gingindlovu1879Links,
  sanSebastian1813,
  sanSebastian1813Place,
  sanSebastian1813Links,
  thomasGraham,
  louisEmmanuelRey,
  tarbes1814,
  tarbesToulouse1814,
  tarbes1814Links,
  ulm1805,
  ulm1805Place,
  ulm1805Links,
  mack,
  puebla1862,
  puebla1862Place,
  puebla1862Links,
  ignacioZaragoza,
  lorencez,
  mukden1905,
  mukden1905Place,
  mukden1905Links,
  aspernEssling1809,
  aspernEssling1809Place,
  aspernEssling1809Links,
  archdukeCharles,
  lannes,
  gravelotte1870,
  gravelotte1870Place,
  gravelotte1870Links,
  bazaine,
  bailen1808,
  bailen1808Place,
  bailen1808Links,
  dupont,
  jena1806,
  jenaAuerstedt1806,
  jena1806Links,
  dukeOfBrunswick,
  davout,
  magenta1859,
  turbigoMagenta1859,
  magenta1859Links,
  macmahon,
  marsLaTour1870,
  marsVionville1870,
  marsLaTour1870Links,
  lutzen1813,
  lutzenGross1813,
  lutzen1813Links,
  wittgenstein,
  marengo1800,
  marengo1800Place,
  marengo1800Links,
  melas,
  desaix,
  worth1870,
  worth1870Place,
  worth1870Links,
  bautzen1813,
  bautzen1813Place,
  bautzen1813Links,
  nive1813,
  nive1813Place,
  nive1813Links,
  spicheren1870,
  saarbruckenSpicheren1870,
  spicheren1870Links,
  vonSteinmetz,
  frossard,
  friedland1807,
  friedland1807Place,
  friedland1807Links,
  bennigsen,
  dresden1813,
  dresden1813Place,
  dresden1813Links,
  schwarzenberg,
  khartoum1885,
  khartoum1885Place,
  khartoum1885Links,
  gordon,
  smolensk1812,
  smolensk1812Place,
  smolensk1812Links,
  bagration,
  barclay,
  eylau1807,
  eylau1807Place,
  eylau1807Links,
  murat,
  augereau,
  berezina1812,
  berezina1812Place,
  berezina1812Links,
  oudinot,
  eble,
  dennewitz1813,
  dennewitz1813Place,
  dennewitz1813Links,
  ney,
  craonne1814,
  craonne1814Place,
  craonne1814Links,
  laon1814,
  craonneLaon1814,
  laon1814Links,
  blucher,
  mormant1814,
  mormant1814Place,
  mormant1814Links,
  montereau1814,
  montereau1814Place,
  montereau1814Links,
  paris1814,
  paris1814Place,
  paris1814Links,
  mortier,
  kulm1813,
  kulm1813Place,
  kulm1813Links,
  vandamme,
  montmirail1814,
  montmirail1814Place,
  montmirail1814Links,
  sacken,
  grossbeeren1813,
  grossbeeren1813Place,
  grossbeeren1813Links,
  elchingen1805,
  elchingen1805Place,
  elchingen1805Links,
  pultusk1806,
  pultusk1806Place,
  pultusk1806Links,
  hanau1813,
  wrede,
  hanau1813Place,
  hanau1813Links,
  durrenstein1805,
  durrenstein1805Place,
  durrenstein1805Links,
  hollabrunn1805,
  hollabrunn1805Place,
  hollabrunn1805Links,
  maloyaroslavets1812,
  maloyaroslavets1812Place,
  maloyaroslavets1812Links,
  jemappes1792,
  jemappes1792Place,
  jemappes1792Links,
  neerwinden1793,
  neerwinden1793Place,
  neerwinden1793Links,
  fleurus1794,
  fleurus1794Place,
  fleurus1794Links,
  dumouriez,
  clerfayt,
  jourdan,
  coburg,
  hohenlinden1800,
  hohenlinden1800Place,
  hohenlinden1800Links,
  lodi1796,
  lodi1796Place,
  lodi1796Links,
  tourcoing1794,
  tourcoing1794Place,
  tourcoing1794Links,
  moreau,
  souham,
  archdukeJohn,
  bassano1796,
  bassano1796Place,
  bassano1796Links,
  wurmser,
  arcole1796,
  arcole1796Place,
  arcole1796Links,
  rivoli1797,
  joubert,
  rivoli1797Place,
  rivoli1797Links,
  maida1806,
  maida1806Place,
  maida1806Links,
  johnStuart,
  saalfeld1806,
  saalfeld1806Place,
  saalfeld1806Links,
  princeLouisFerdinand,
  landshut1809,
  landshut1809Place,
  landshut1809Links,
  aboukir1799,
  aboukir1799Place,
  aboukir1799Links,
  calatafimi1860,
  calatafimi1860March,
  calatafimi1860Links,
  giuseppeGaribaldi,
  magdala1868,
  magdala1868Place,
  magdala1868Links,
  robertNapier,
  arcis1814,
  arcis1814Place,
  arcis1814Links,
  novara1849,
  novara1849Place,
  novara1849Links,
  radetzky,
  chrzanowski,
  castelfidardo1860,
  castelfidardo1860Place,
  castelfidardo1860Links,
  enricoCialdini,
  alexandria1801,
  alexandria1801Place,
  alexandria1801Links,
  ralphAbercromby,
  menou,
  acre1799,
  acre1799Place,
  acre1799Links,
  sidneySmith,
  wattignies1793,
  wattignies1793Place,
  wattignies1793Links,
  carnot,
} from '@/lib/eras/fill-long-nineteenth';
import { LONG_NINETEENTH_FIGURES } from '@/lib/eras/people';
import batchFile from '@/lib/eras/pilot-1815/batch-01.json';
import figuresFile from '@/lib/eras/pilot-1815/figures.json';
import linesFile from '@/lib/eras/pilot-1815/lines.json';
import linksFile from '@/lib/eras/pilot-1815/links.json';
import { eraSpanMonthLabel } from '@/lib/eras/format';
import type {
  EraDomain,
  EraEpisode,
  EraEvent,
  EraFigure,
  EraFront,
  EraKind,
  EraLevelText,
  EraLine,
  EraLink,
  EraPrecision,
  EraSource,
  EraWaypoint,
} from '@/lib/eras/types';

const FRONTS: readonly EraFront[] = [
  'british_isles',
  'iberia',
  'france_and_low_countries',
  'italy',
  'german_lands',
  'danube',
  'balkans',
  'greece_and_aegean',
  'scandinavia',
  'baltic',
  'eastern_europe',
  'pontic_steppe',
  'mediterranean',
  'north_sea',
  'black_sea',
  'anatolia_and_levant',
  'maghreb',
  'americas',
  'asia',
  'africa',
  'politics',
];

function asKind(id: string, kind: string): EraKind {
  switch (kind) {
    case 'battle':
    case 'siege':
    case 'treaty':
    case 'rising':
    case 'succession':
    case 'invasion':
    case 'diplomacy':
      return kind;
    default:
      throw new Error(`${id} has an unknown kind`);
  }
}

function asPrecision(id: string, precision: string): EraPrecision {
  switch (precision) {
    case 'day':
    case 'month':
    case 'year':
      return precision;
    default:
      throw new Error(`${id} has an unknown date precision`);
  }
}

function asFront(id: string, front: string): EraFront {
  if ((FRONTS as readonly string[]).includes(front)) return front as EraFront;
  throw new Error(`${id} has an unknown front`);
}

function asDomain(id: string, domain: string): EraDomain {
  switch (domain) {
    case 'land':
    case 'sea':
      return domain;
    default:
      throw new Error(`${id} has an unknown domain`);
  }
}

function present(text: string | undefined): string | undefined {
  if (!text || text.trim() === '') return undefined;
  return text;
}

function uniqueSources(sources: { url: string; publisher: string }[]): EraSource[] {
  const seen = new Set<string>();
  const out: EraSource[] = [];
  for (const source of sources) {
    if (seen.has(source.url)) continue;
    seen.add(source.url);
    out.push({ url: source.url, publisher: source.publisher });
  }
  return out;
}

function toEvent(item: (typeof batchFile.items)[number] & { story?: EraLevelText }): EraEvent {
  return {
    id: item.id,
    date: item.date,
    precision: asPrecision(item.id, item.precision),
    title: item.title,
    kind: asKind(item.id, item.kind),
    fronts: item.fronts.map((front) => asFront(item.id, front)),
    countries: item.countries,
    figures: item.figures,
    note: present(item.note),
    mapNote: present(item.mapNote),
    levels: item.levels,
    sources: uniqueSources(item.sources),
    ...(item.story ? { story: item.story } : {}),
  };
}

function toWaypoint(
  name: string,
  pair: readonly number[] | undefined
): EraWaypoint {
  if (!pair || pair.length !== 2 || !Number.isFinite(pair[0]) || !Number.isFinite(pair[1])) {
    return { name };
  }
  return { name, lat: pair[0], lng: pair[1] };
}

function toLine(line: (typeof linesFile.lines)[number]): EraLine {
  return {
    id: line.id,
    name: line.name,
    from: line.from,
    to: line.to,
    domain: asDomain(line.id, line.domain),
    mover: line.mover,
    summary: line.summary,
    waypoints: line.waypoints.map((waypoint, index) => toWaypoint(waypoint.name, line.path[index])),
    sources: uniqueSources(line.sources),
  };
}

function toFigure(item: (typeof figuresFile.items)[number] & { story?: string }): EraFigure {
  return {
    id: item.id,
    name: item.name,
    role: item.role,
    country: item.country,
    allegiance: item.allegiance,
    note: present(item.note),
    bio: item.bio,
    ...(item.story ? { story: item.story } : {}),
    sources: uniqueSources(item.sources),
  };
}

function toLink(link: (typeof linksFile.links)[number]): EraLink {
  return { lineId: link.line, eventId: link.event, at: link.at };
}

function mapFor(eventIds: readonly string[]): { lines: EraLine[]; links: EraLink[] } {
  const links = LONG_NINETEENTH_MAP_LINKS.filter((link) => eventIds.includes(link.eventId));
  const ids = new Set(links.map((link) => link.lineId));
  return {
    lines: LONG_NINETEENTH_MAP_LINES.filter((line) => ids.has(line.id)),
    links,
  };
}

const lines = linesFile.lines.map(toLine);
const fromDates = lines.map((line) => line.from).sort();
const toDates = lines.map((line) => line.to).sort();
const from = fromDates[0] ?? batchFile.items[0].date;
const to = toDates[toDates.length - 1] ?? batchFile.items[0].date;

const waterloo: EraEpisode = {
  id: 'waterloo-1815',
  title: 'Waterloo, 1815',
  monthLabel: eraSpanMonthLabel(from, to),
  events: [...batchFile.items.map(toEvent), ...LONG_NINETEENTH_AMERICAS],
  lines: [...lines, ...LONG_NINETEENTH_LINES],
  figures: [...figuresFile.items.map(toFigure), ...LONG_NINETEENTH_FIGURES],
  links: [...linksFile.links.map(toLink), ...LONG_NINETEENTH_LINKS],
};

const sedan1870Place: EraLine = {
  id: 'sedan_1870_place',
  name: 'Sedan to Paris',
  from: '1870-09',
  to: '1870-09',
  domain: 'land',
  routeKind: 'march',
  mover: 'Germany',
  summary: 'In September 1870 the German armies won at Sedan and took Napoleon III, then marched on toward Paris.',
  waypoints: [
    { name: 'Sedan', lat: 49.7033759, lng: 4.9433409 },
    { name: 'Paris', lat: 48.8534951, lng: 2.3483915 },
  ],
  sources: [
    {
      "url": "https://www.history.com/articles/paris-commune-1871",
      "publisher": "History.com"
    },
    {
      "url": "https://web.archive.org/web/20150905105428/http://www.britannica.com/event/Battle-of-Sedan",
      "publisher": "Britannica"
    }
  ],
};

const sedan1870Links: EraLink[] = [
  { lineId: 'sedan_1870_place', eventId: 'sedan_1870', at: 0 },
  { lineId: 'sedan_1870_place', eventId: 'sedan_1870', at: 1 },
];

const later: EraEpisode = {
  id: 'after-waterloo',
  title: 'Sedan and Port Arthur',
  monthLabel: 'September 1870 – 1905',
  events: [sedan1870, portArthur1904],
  lines: [sedan1870Place, portArthur1904Place],
  figures: [napoleonIii, theodoreRoosevelt],
  links: [...sedan1870Links, ...portArthur1904Links],
};

const trafalgarCadiz1805: EraLine = {
  id: 'trafalgar_cadiz_1805',
  name: 'Cadiz to Cape Trafalgar',
  from: '1805-10-21',
  to: '1805-10-21',
  domain: 'sea',
  mover: 'Britain',
  summary: 'On 21 October 1805 the British fleet sailed from off Cádiz to meet the combined fleet west of Cape Trafalgar.',
  waypoints: [
    { name: 'Cadiz', lat: 36.5297438, lng: -6.2928976 },
    { name: 'Cape Trafalgar', lat: 36.181632, lng: -6.0341283 },
  ],
  sources: [
    {
      url: 'https://www.britannica.com/event/Battle-of-Trafalgar-European-history',
      publisher: 'Britannica',
    },
    {
      url: 'https://www.bbc.co.uk/history/british/empire_seapower/trafalgar_01.shtml',
      publisher: 'BBC',
    },
  ],
};

const trafalgarCadiz1805Links: EraLink[] = [
  { lineId: 'trafalgar_cadiz_1805', eventId: 'trafalgar_1805', at: 0 },
  { lineId: 'trafalgar_cadiz_1805', eventId: 'trafalgar_1805', at: 1 },
];

const trafalgar: EraEpisode = {
  id: 'trafalgar-1805',
  title: 'Battle of Trafalgar',
  monthLabel: 'October 1805',
  events: [
    {
      ...trafalgar1805,
      figures: [...trafalgar1805.figures, 'villeneuve', 'cuthbert_collingwood'],
    },
  ],
  lines: [...mapFor(['trafalgar_1805']).lines, trafalgarCadiz1805],
  figures: [horatioNelson, villeneuve, cuthbertCollingwood],
  links: [...mapFor(['trafalgar_1805']).links, ...trafalgarCadiz1805Links],
};

const austerlitz: EraEpisode = {
  id: 'austerlitz-1805',
  title: 'Battle of Austerlitz',
  monthLabel: 'December 1805',
  events: [austerlitz1805],
  lines: [austerlitz1805Place],
  figures: [],
  links: austerlitz1805Links,
};

const rorkesDrift1879Place: EraLine = {
  id: 'rorkes_drift_1879_place',
  name: 'Isandlwana to Rorke’s Drift',
  from: '1879-01-22',
  to: '1879-01-22',
  domain: 'land',
  routeKind: 'march',
  mover: 'Zulu Kingdom',
  summary: 'After the fight at Isandlwana on 22 January 1879, Zulu troops moved on to attack the British post at Rorke’s Drift the same day.',
  waypoints: [
    { name: 'Isandlwana', lat: -28.3516815, lng: 30.6516588 },
    { name: 'Rorke’s Drift', lat: -28.3492446, lng: 30.5323841 },
  ],
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Battle_of_Rorke%27s_Drift',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://www.britishbattles.com/zulu-war/battle-of-rorkes-drift/',
      publisher: 'British Battles',
    },
  ],
};

const rorkesDrift1879Links: EraLink[] = [
  { lineId: 'rorkes_drift_1879_place', eventId: 'rorkes_drift_1879', at: 0 },
  { lineId: 'rorkes_drift_1879_place', eventId: 'rorkes_drift_1879', at: 1 },
];

const rorkeIsandlwana1879: EraLine = {
  id: 'rorke_isandlwana_1879',
  name: 'The Centre Column from Rorke’s Drift to Isandlwana',
  from: '1879-01-11',
  to: '1879-01-22',
  domain: 'land',
  mover: 'Britain',
  summary:
    'The Centre Column crossed the Buffalo River at Rorke’s Drift on 11 January 1879 and came into camp below Isandlwana, where the Zulu army struck on 22 January.',
  waypoints: [
    { name: 'Rorke’s Drift', lat: -28.3492446, lng: 30.5323841 },
    { name: 'Isandlwana', lat: -28.3516815, lng: 30.6516588 },
  ],
  sources: [
    {
      url: 'https://en.wikipedia.org/wiki/Battle_of_Isandlwana',
      publisher: 'Wikipedia',
    },
    {
      url: 'https://www.britishbattles.com/zulu-war/battle-of-isandlwana/',
      publisher: 'British Battles',
    },
  ],
};

const rorkeIsandlwana1879Links: EraLink[] = [
  { lineId: 'rorke_isandlwana_1879', eventId: 'isandlwana_1879', at: 1 },
];

const littleBighorn1876Place: EraLine = {
  id: 'little_bighorn_1876_place',
  name: 'Little Bighorn',
  from: '1876-06-25',
  to: '1876-06-25',
  domain: 'land',
  mover: 'Lakota',
  summary: 'On 25 June 1876 Lakota and Cheyenne warriors overwhelmed Custer’s soldiers near the Little Bighorn River in Montana.',
  waypoints: [{ name: 'Little Bighorn', lat: 45.5653722, lng: -107.4276619 }],
  sources: [
    {
      "url": "https://www.history.com/topics/native-american-history/battle-of-the-little-bighorn",
      "publisher": "History.com"
    },
    {
      "url": "https://en.wikipedia.org/wiki/Battle_of_the_Little_Bighorn",
      "publisher": "Wikipedia"
    }
  ],
};

const littleBighorn1876Links: EraLink[] = [
  { lineId: 'little_bighorn_1876_place', eventId: 'little_bighorn_1876', at: 0 },
];

const isandlwana: EraEpisode = {
  id: 'isandlwana-1879',
  title: 'Battle of Isandlwana',
  monthLabel: 'January 1879',
  events: [
    isandlwana1879,
    { ...rorkesDrift1879, figures: ['john_chard', 'gonville_bromhead'] },
  ],
  lines: [...mapFor(['isandlwana_1879']).lines, rorkesDrift1879Place, rorkeIsandlwana1879],
  figures: [johnChard, gonvilleBromhead],
  links: [...mapFor(['isandlwana_1879']).links, ...rorkesDrift1879Links, ...rorkeIsandlwana1879Links],
};

const fill: EraEpisode = {
  id: 'long-nineteenth-fill',
  title: 'The Little Bighorn, Maiwand, and Omdurman',
  monthLabel: 'June 1876 – September 1898',
  events: [littleBighorn1876, maiwand1880, omdurman1898],
  lines: [...mapFor(['omdurman_1898']).lines, littleBighorn1876Place, kandaharMaiwand1880],
  figures: [georgeCuster, sittingBull, crazyHorse, ayubKhan, burrows, herbertKitchener],
  links: [...mapFor(['omdurman_1898']).links, ...littleBighorn1876Links, ...maiwand1880Links],
};

const aliwal: EraEpisode = {
  id: 'aliwal-1846',
  title: 'Battle of Aliwal',
  monthLabel: 'January 1846',
  events: [
    { ...aliwal1846, figures: ['harry_smith', 'ranjodh_singh'] },
  ],
  lines: mapFor(['aliwal_1846']).lines,
  figures: [harrySmith, ranjodhSingh],
  links: mapFor(['aliwal_1846']).links,
};

const round2: EraEpisode = {
  id: 'long-nineteenth-round2',
  title: 'The Pyramids, Assaye, and Borodino',
  monthLabel: 'July 1798 – September 1812',
  events: [pyramids1798, assaye1803, borodino1812],
  lines: [borodinoMoscow1812, pyramidsAlexCairo1798, pyramids1798Place, assaye1803Place],
  figures: [muradBey, ibrahimBey, mikhailKutuzov],
  links: [...borodinoMoscow1812Links, ...pyramidsAlexCairo1798Links, ...pyramids1798Links, ...assaye1803Links],
};

const round3: EraEpisode = {
  id: 'long-nineteenth-round3',
  title: 'The Alma, Plevna, Tel-el-Kebir, and Colenso',
  monthLabel: 'September 1854 – December 1899',
  events: [alma1854, plevna1877, telElKebir1882, colenso1899],
  lines: mapFor(['alma_1854', 'plevna_1877', 'colenso_1899']).lines,
  figures: [lordRaglan, saintArnaud, princeMenshikov, garnetWolseley, redversBuller, botha],
  links: mapFor(['alma_1854', 'plevna_1877', 'colenso_1899']).links,
};

const round4: EraEpisode = {
  id: 'long-nineteenth-round4',
  title: 'Leipzig, Navarino, Balaclava, Ulundi, Majuba Hill, Adwa, and Tsushima',
  monthLabel: 'October 1813 – May 1905',
  events: [leipzig1813, navarino1827, balaclava1854, ulundi1879, majuba1881, adwa1896, tsushima1905],
  lines: [
    ...mapFor(['leipzig_1813', 'ulundi_1879']).lines,
    navarino1827Place,
    balaclava1854Place,
    majuba1881Place,
    adwa1896Place,
    tsushima1905Place,
  ],
  figures: [
    karlVonSchwarzenberg,
    tsarAlexanderI,
    francisI,
    lordLucan,
    lordCardigan,
    jamesScarlett,
    lordChelmsford,
    cetshwayo,
    menelikIi,
    oresteBaratieri,
  ],
  links: [
    ...mapFor(['leipzig_1813', 'ulundi_1879']).links,
    ...navarino1827Links,
    ...balaclava1854Links,
    ...majuba1881Links,
    ...tsushima1905Links,
    ...adwa1896Links,
  ],
};


const round5: EraEpisode = {
  id: 'long-nineteenth-americas-civil',
  title: 'Fort Sumter, Appomattox, and Concón',
  monthLabel: 'April 1861 – August 1891',
  events: [fortSumter1861, appomattox1865, concon1891],
  lines: [fortSumter1861Place, appomattox1865Place, concon1891Place],
  figures: [robertAnderson, pgtBeauregard, ulyssesSGrant, joseManuelBalmaceda, emilKorner],
  links: [...fortSumter1861Links, ...appomattox1865Links, ...concon1891Links],
};

const round6: EraEpisode = {
  id: 'long-nineteenth-round6',
  title: 'Inkerman, Königgrätz, and Spion Kop',
  monthLabel: 'November 1854 – January 1900',
  events: [inkerman1854, koniggratz1866, spionKop1900],
  lines: [inkerman1854Place, koniggratz1866Place, spionKop1900Place],
  figures: [helmuthVonMoltke, charlesWarren],
  links: [...inkerman1854Links, ...koniggratz1866Links, ...spionKop1900Links],
};

const round7: EraEpisode = {
  id: 'long-nineteenth-round7',
  title: 'Valmy and the Nile',
  monthLabel: 'September 1792 – August 1798',
  events: [valmy1792, nile1798],
  lines: [valmy1792March, nile1798Place, nile1798Voyage],
  figures: [],
  links: [...valmy1792Links, ...nile1798Links],
};

const round8: EraEpisode = {
  id: 'long-nineteenth-round8',
  title: 'Sinop',
  monthLabel: 'November 1853',
  events: [sinope1853],
  lines: mapFor(['sinope_1853']).lines,
  figures: [],
  links: mapFor(['sinope_1853']).links,
};

const round9: EraEpisode = {
  id: 'long-nineteenth-round9',
  title: 'Ayacucho, Solferino, and Manila Bay',
  monthLabel: 'December 1824 – May 1898',
  events: [ayacucho1824, solferino1859, manilaBay1898],
  lines: [ayacucho1824Place, solferino1859Place, manilaBay1898Voyage],
  figures: [antonioJoseDeSucre, victorEmmanuelIi, francisJoseph, georgeDewey],
  links: [...ayacucho1824Links, ...solferino1859Links, ...manilaBay1898Links],
};

const round10: EraEpisode = {
  id: 'long-nineteenth-round10',
  title: 'Sobraon, Gujrat, and Paardeberg',
  monthLabel: 'February 1846 – February 1900',
  events: [sobraon1846, gujrat1849, paardeberg1900],
  lines: [sobraon1846Place, gujrat1849Place, paardeberg1900Place],
  figures: [hughGough, tejSingh, lordRoberts, pietCronje, herbertKitchener],
  links: [...sobraon1846Links, ...gujrat1849Links, ...paardeberg1900Links],
};

const round11: EraEpisode = {
  id: 'long-nineteenth-round11',
  title: 'Talavera, Salamanca, and Vitoria',
  monthLabel: 'July 1809 – June 1813',
  events: [talavera1809, salamanca1812, vitoria1813],
  lines: [talavera1809Place, salamanca1812Place, vitoria1813Place],
  figures: [cuesta, marmont, josephBonaparte],
  links: [...talavera1809Links, ...salamanca1812Links, ...vitoria1813Links],
};

const round12: EraEpisode = {
  id: 'long-nineteenth-round12',
  title: 'Copenhagen, Wagram, and New Orleans',
  monthLabel: 'April 1801 – January 1815',
  events: [copenhagen1801, wagram1809, newOrleans1815],
  lines: [copenhagen1801Place, wagram1809Place, newOrleans1815Place],
  figures: [hydeParker, andrewJackson, edwardPakenham],
  links: [...copenhagen1801Links, ...wagram1809Links, ...newOrleans1815Links],
};

const round13: EraEpisode = {
  id: 'long-nineteenth-round13',
  title: 'Corunna, Bussaco, and Albuera',
  monthLabel: 'January 1809 – May 1811',
  events: [corunna1809, bussaco1810, albuera1811],
  lines: [corunna1809Place, bussacoTorresVedras1810, albuera1811Place],
  figures: [johnMoore, soult, beresford, andreMassena],
  links: [...corunna1809Links, ...bussaco1810Links, ...albuera1811Links],
};

const round14: EraEpisode = {
  id: 'long-nineteenth-round14',
  title: 'Vimeiro, the Douro, and Badajoz',
  monthLabel: 'August 1808 – April 1812',
  events: [vimeiro1808, douro1809, badajoz1812],
  lines: [vimeiro1808Place, gaiaPorto1809, badajoz1812Place],
  figures: [junot, philippon],
  links: [...vimeiro1808Links, ...douro1809Links, ...badajoz1812Links],
};

const round15: EraEpisode = {
  id: 'long-nineteenth-round15',
  title: 'Roliça, Fuentes de Oñoro, and Orthez',
  monthLabel: 'August 1808 – February 1814',
  events: [rolica1808, fuentes1811, orthez1814],
  lines: [rolica1808Place, fuentes1811Place, orthez1814Place],
  figures: [delaborde],
  links: [...rolica1808Links, ...fuentes1811Links, ...orthez1814Links],
};

const round16: EraEpisode = {
  id: 'long-nineteenth-round16',
  title: 'Ciudad Rodrigo, Toulouse, and Ferozeshah',
  monthLabel: 'January 1812 – December 1845',
  events: [ciudadRodrigo1812, toulouse1814, ferozeshah1845],
  lines: [ciudadRodrigo1812Place, toulouse1814Place, ferozeshah1845Place],
  figures: [barrie, henryHardinge, lalSingh],
  links: [...ciudadRodrigo1812Links, ...toulouse1814Links, ...ferozeshah1845Links],
};

const round17: EraEpisode = {
  id: 'long-nineteenth-round17',
  title: 'Mudki, Chillianwala, and Magersfontein',
  monthLabel: 'December 1845 – December 1899',
  events: [mudki1845, chillianwala1849, magersfontein1899],
  lines: [mudki1845Place, chillianwala1849Place, magersfontein1899Place],
  figures: [lordMethuen, deLaRey],
  links: [...mudki1845Links, ...chillianwala1849Links, ...magersfontein1899Links],
};

const round18: EraEpisode = {
  id: 'long-nineteenth-round18',
  title: 'San Sebastián, Kambula, and Gingindlovu',
  monthLabel: 'August 1813 – April 1879',
  events: [sanSebastian1813, kambula1879, gingindlovu1879],
  lines: [sanSebastian1813Place, kambula1879Place, gingindlovuEshowe1879],
  figures: [thomasGraham, louisEmmanuelRey, evelynWood],
  links: [...sanSebastian1813Links, ...kambula1879Links, ...gingindlovu1879Links],
};

const round19: EraEpisode = {
  id: 'long-nineteenth-round19',
  title: 'Tarbes',
  monthLabel: 'March 1814',
  events: [tarbes1814],
  lines: [tarbesToulouse1814],
  figures: [],
  links: [...tarbes1814Links],
};

const round20: EraEpisode = {
  id: 'long-nineteenth-round20',
  title: 'Ulm, Puebla, and Mukden',
  monthLabel: 'October 1805 – March 1905',
  events: [ulm1805, puebla1862, mukden1905],
  lines: [ulm1805Place, puebla1862Place, mukden1905Place],
  figures: [mack, ignacioZaragoza, lorencez],
  links: [...ulm1805Links, ...puebla1862Links, ...mukden1905Links],
};

const round21: EraEpisode = {
  id: 'long-nineteenth-round21',
  title: 'Bailén, Aspern-Essling, and Gravelotte',
  monthLabel: 'July 1808 – August 1870',
  events: [bailen1808, aspernEssling1809, gravelotte1870],
  lines: [bailen1808Place, aspernEssling1809Place, gravelotte1870Place],
  figures: [dupont, archdukeCharles, lannes, bazaine],
  links: [...bailen1808Links, ...aspernEssling1809Links, ...gravelotte1870Links],
};

const round22: EraEpisode = {
  id: 'long-nineteenth-round22',
  title: 'Jena, Magenta, and Mars-la-Tour',
  monthLabel: 'October 1806 – August 1870',
  events: [jena1806, magenta1859, marsLaTour1870],
  lines: [jenaAuerstedt1806, turbigoMagenta1859, marsVionville1870],
  figures: [dukeOfBrunswick, davout, macmahon],
  links: [...jena1806Links, ...magenta1859Links, ...marsLaTour1870Links],
};

const round23: EraEpisode = {
  id: 'long-nineteenth-round23',
  title: 'Marengo, Lützen, and Wörth',
  monthLabel: 'June 1800 – August 1870',
  events: [marengo1800, lutzen1813, worth1870],
  lines: [marengo1800Place, lutzenGross1813, worth1870Place],
  figures: [melas, desaix, wittgenstein, macmahon],
  links: [...marengo1800Links, ...lutzen1813Links, ...worth1870Links],
};

const round24: EraEpisode = {
  id: 'long-nineteenth-round24',
  title: 'Bautzen, the Nive, and Spicheren',
  monthLabel: 'May 1813 – August 1870',
  events: [bautzen1813, nive1813, spicheren1870],
  lines: [bautzen1813Place, nive1813Place, saarbruckenSpicheren1870],
  figures: [vonSteinmetz, frossard],
  links: [...bautzen1813Links, ...nive1813Links, ...spicheren1870Links],
};

const round25: EraEpisode = {
  id: 'long-nineteenth-round25',
  title: 'Friedland, Dresden, and Khartoum',
  monthLabel: 'June 1807 – January 1885',
  events: [friedland1807, dresden1813, khartoum1885],
  lines: [friedland1807Place, dresden1813Place, khartoum1885Place],
  figures: [bennigsen, schwarzenberg, gordon],
  links: [...friedland1807Links, ...dresden1813Links, ...khartoum1885Links],
};

const round26: EraEpisode = {
  id: 'long-nineteenth-round26',
  title: 'Eylau, Smolensk, and the Berezina',
  monthLabel: 'February 1807 – November 1812',
  events: [eylau1807, smolensk1812, berezina1812],
  lines: [eylau1807Place, smolensk1812Place, berezina1812Place],
  figures: [murat, augereau, bagration, barclay, oudinot, eble],
  links: [...eylau1807Links, ...smolensk1812Links, ...berezina1812Links],
};

const round27: EraEpisode = {
  id: 'long-nineteenth-round27',
  title: 'Dennewitz, Craonne, and Laon',
  monthLabel: 'September 1813 – March 1814',
  events: [dennewitz1813, craonne1814, laon1814],
  lines: [dennewitz1813Place, craonne1814Place, craonneLaon1814],
  figures: [ney, blucher],
  links: [...dennewitz1813Links, ...craonne1814Links, ...laon1814Links],
};

const round28: EraEpisode = {
  id: 'long-nineteenth-round28',
  title: 'Mormant, Montereau, and Paris',
  monthLabel: 'February 1814 – March 1814',
  events: [mormant1814, montereau1814, paris1814],
  lines: [mormant1814Place, montereau1814Place, paris1814Place],
  figures: [mortier],
  links: [...mormant1814Links, ...montereau1814Links, ...paris1814Links],
};

const round29: EraEpisode = {
  id: 'long-nineteenth-round29',
  title: 'Kulm, Montmirail, and Großbeeren',
  monthLabel: 'August 1813 – February 1814',
  events: [kulm1813, montmirail1814, grossbeeren1813],
  lines: [kulm1813Place, montmirail1814Place, grossbeeren1813Place],
  figures: [vandamme, sacken],
  links: [...kulm1813Links, ...montmirail1814Links, ...grossbeeren1813Links],
};

const round30: EraEpisode = {
  id: 'long-nineteenth-round30',
  title: 'Elchingen, Pultusk, and Hanau',
  monthLabel: 'October 1805 – 1813',
  events: [elchingen1805, pultusk1806, hanau1813],
  lines: [elchingen1805Place, pultusk1806Place, hanau1813Place],
  figures: [wrede],
  links: [...elchingen1805Links, ...pultusk1806Links, ...hanau1813Links],
};

const round31: EraEpisode = {
  id: 'long-nineteenth-round31',
  title: 'Dürnstein, Hollabrunn, and Maloyaroslavets',
  monthLabel: 'November 1805 – October 1812',
  events: [durrenstein1805, hollabrunn1805, maloyaroslavets1812],
  lines: [durrenstein1805Place, hollabrunn1805Place, maloyaroslavets1812Place],
  figures: [],
  links: [...durrenstein1805Links, ...hollabrunn1805Links, ...maloyaroslavets1812Links],
};

const round32: EraEpisode = {
  id: 'long-nineteenth-round32',
  title: 'Jemappes, Neerwinden, and Fleurus',
  monthLabel: 'November 1792 – June 1794',
  events: [jemappes1792, neerwinden1793, fleurus1794],
  lines: [jemappes1792Place, neerwinden1793Place, fleurus1794Place],
  figures: [dumouriez, clerfayt, jourdan, coburg],
  links: [...jemappes1792Links, ...neerwinden1793Links, ...fleurus1794Links],
};

const round33: EraEpisode = {
  id: 'long-nineteenth-round33',
  title: 'Hohenlinden, Lodi, and Tourcoing',
  monthLabel: '1794 – December 1800',
  events: [hohenlinden1800, lodi1796, tourcoing1794],
  lines: [hohenlinden1800Place, lodi1796Place, tourcoing1794Place],
  figures: [moreau, archdukeJohn, souham],
  links: [...hohenlinden1800Links, ...lodi1796Links, ...tourcoing1794Links],
};

const round34: EraEpisode = {
  id: 'long-nineteenth-round34',
  title: 'Bassano, Arcole, and Rivoli',
  monthLabel: 'September 1796 – January 1797',
  events: [bassano1796, arcole1796, rivoli1797],
  lines: [bassano1796Place, arcole1796Place, rivoli1797Place],
  figures: [wurmser, joubert],
  links: [...bassano1796Links, ...arcole1796Links, ...rivoli1797Links],
};

const round35: EraEpisode = {
  id: 'long-nineteenth-round35',
  title: 'Maida, Saalfeld, and Landshut',
  monthLabel: '1806 – April 1809',
  events: [maida1806, saalfeld1806, landshut1809],
  lines: [maida1806Place, saalfeld1806Place, landshut1809Place],
  figures: [johnStuart, princeLouisFerdinand],
  links: [...maida1806Links, ...saalfeld1806Links, ...landshut1809Links],
};

const round36: EraEpisode = {
  id: 'long-nineteenth-round36',
  title: 'Aboukir, Calatafimi, and Magdala',
  monthLabel: 'July 1799 – 1868',
  events: [aboukir1799, calatafimi1860, magdala1868],
  lines: [aboukir1799Place, calatafimi1860March, magdala1868Place],
  figures: [giuseppeGaribaldi, robertNapier],
  links: [...aboukir1799Links, ...calatafimi1860Links, ...magdala1868Links],
};

const round37: EraEpisode = {
  id: 'long-nineteenth-round37',
  title: 'Arcis-sur-Aube, Novara, and Castelfidardo',
  monthLabel: 'March 1814 – September 1860',
  events: [arcis1814, novara1849, castelfidardo1860],
  lines: [arcis1814Place, novara1849Place, castelfidardo1860Place],
  figures: [radetzky, chrzanowski, enricoCialdini],
  links: [...arcis1814Links, ...novara1849Links, ...castelfidardo1860Links],
};

const round38: EraEpisode = {
  id: 'long-nineteenth-round38',
  title: 'Wattignies, Acre, and Alexandria',
  monthLabel: 'October 1793 – March 1801',
  events: [wattignies1793, acre1799, alexandria1801],
  lines: [wattignies1793Place, acre1799Place, alexandria1801Place],
  figures: [carnot, sidneySmith, ralphAbercromby, menou],
  links: [...wattignies1793Links, ...acre1799Links, ...alexandria1801Links],
};

export const LONG_NINETEENTH = {
  episodes: [waterloo, trafalgar, austerlitz, aliwal, isandlwana, later, fill, round2, round3, round4, round5, round6, round7, round8, round9, round10, round11, round12, round13, round14, round15, round16, round17, round18, round19, round20, round21, round22, round23, round24, round25, round26, round27, round28, round29, round30, round31, round32, round33, round34, round35, round36, round37, round38] as EraEpisode[],
};
