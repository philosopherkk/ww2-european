import { ANTIQUITY } from '@/lib/eras/antiquity';
import { EARLY_MEDIEVAL } from '@/lib/eras/early-medieval';
import { EARLY_MODERN } from '@/lib/eras/early-modern';
import { HIGH_MEDIEVAL } from '@/lib/eras/high-medieval';
import { LATE_MEDIEVAL } from '@/lib/eras/late-medieval';
import { LONG_NINETEENTH } from '@/lib/eras/long-nineteenth';
import {
  buildChapterPeriod,
  flattenPeriod,
  mergeFlatContent,
} from '@/lib/eras/slice-period';
import { SINCE_1945 } from '@/lib/eras/since-1945';
import type { EraPeriod } from '@/lib/eras/types';

const ANTIQUITY_FLAT = flattenPeriod(ANTIQUITY);

export const FIRST_CITIES = buildChapterPeriod(
  'first-cities',
  'First cities',
  -2600,
  -2000,
  ANTIQUITY_FLAT
);

export const BRONZE_KINGDOMS = buildChapterPeriod(
  'bronze-kingdoms',
  'Bronze kingdoms',
  -2000,
  -1200,
  ANTIQUITY_FLAT
);

export const IRON_EMPIRES = buildChapterPeriod(
  'iron-empires',
  'Iron empires',
  -1200,
  -539,
  ANTIQUITY_FLAT
);

export const PERSIA_GREECE = buildChapterPeriod(
  'persia-greece',
  'Persia and Greece',
  -539,
  -334,
  ANTIQUITY_FLAT
);

export const ALEXANDERS_WORLD = buildChapterPeriod(
  'alexanders-world',
  "Alexander's world",
  -334,
  -201,
  ANTIQUITY_FLAT
);

export const ROMES_RISE = buildChapterPeriod('romes-rise', "Rome's rise", -218, -31, ANTIQUITY_FLAT);

export const ROMAN_EMPIRE = buildChapterPeriod(
  'roman-empire',
  'The Roman Empire',
  -31,
  476,
  ANTIQUITY_FLAT
);

export const KINGDOMS_AFTER_ROME = buildChapterPeriod(
  'kingdoms-after-rome',
  'Kingdoms after Rome',
  501,
  1000,
  flattenPeriod(EARLY_MEDIEVAL)
);

const CRUSADES_SOURCE = mergeFlatContent(flattenPeriod(HIGH_MEDIEVAL), flattenPeriod(LATE_MEDIEVAL));

export const CRUSADES_KINGDOMS = buildChapterPeriod(
  'crusades-kingdoms',
  'Crusades and kingdoms',
  1001,
  1453,
  CRUSADES_SOURCE
);

export const OCEANS_EMPIRES = buildChapterPeriod(
  'oceans-empires',
  'Oceans and empires',
  1453,
  1789,
  flattenPeriod(EARLY_MODERN)
);

export const REVOLUTIONS_INDUSTRY = buildChapterPeriod(
  'revolutions-industry',
  'Revolutions and Industry',
  1789,
  1914,
  flattenPeriod(LONG_NINETEENTH)
);

/** Post-1945 cards live here; 1914–1945 is on the two war maps linked from the era menu. */
export const WORLD_WARS_MODERN = buildChapterPeriod(
  'world-wars-modern',
  'World wars and the modern world',
  1945,
  2026,
  flattenPeriod(SINCE_1945)
);

export const TWELVE_CHAPTER_PERIODS: EraPeriod[] = [
  FIRST_CITIES,
  BRONZE_KINGDOMS,
  IRON_EMPIRES,
  PERSIA_GREECE,
  ALEXANDERS_WORLD,
  ROMES_RISE,
  ROMAN_EMPIRE,
  KINGDOMS_AFTER_ROME,
  CRUSADES_KINGDOMS,
  OCEANS_EMPIRES,
  REVOLUTIONS_INDUSTRY,
  WORLD_WARS_MODERN,
];