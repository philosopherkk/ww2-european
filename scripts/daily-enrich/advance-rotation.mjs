#!/usr/bin/env node
/**
 * Advance chapter rotation after one enrich round.
 * Supports up to roundsPerDay (default 7) advances per Asia/Hong_Kong calendar day.
 *
 * Usage: node scripts/daily-enrich/advance-rotation.mjs [--status ok|skip|fail] [--chapter <id>]
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROUNDS_PER_DAY = 7;

const here = dirname(fileURLToPath(import.meta.url));
const chapters = JSON.parse(readFileSync(join(here, 'chapters.json'), 'utf8')).order;
const rotationPath = join(here, 'chapter-rotation.json');
const rotation = JSON.parse(readFileSync(rotationPath, 'utf8'));

const args = process.argv.slice(2);
let status = 'ok';
let forceChapter = null;
let unlimited = false;
for (let i = 0; i < args.length; i++) {
  if (args[i] === '--status') status = args[++i] || 'ok';
  if (args[i] === '--chapter') forceChapter = args[++i] || null;
  if (args[i] === '--unlimited') unlimited = true;
}

const today = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'Asia/Hong_Kong',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
}).format(new Date());

let idx = Number(rotation.nextIndex || 0) % chapters.length;
if (forceChapter) {
  const found = chapters.findIndex((c) => c.id === forceChapter);
  if (found < 0) {
    console.error(`unknown chapter: ${forceChapter}`);
    process.exit(2);
  }
  idx = found;
}
const chapter = chapters[idx];

const sameChapterToday =
  rotation.lastRunDate === today &&
  rotation.lastChapterId === chapter.id &&
  rotation.lastStatus === status;
if (sameChapterToday) {
  console.log(
    `already advanced this round for ${chapter.id}; nextIndex=${rotation.nextIndex} roundsToday=${rotation.roundsToday ?? 0}`
  );
  process.exit(0);
}

const roundsToday =
  rotation.lastRunDate === today ? Number(rotation.roundsToday || 0) : 0;
const roundsPerDay = Number(rotation.roundsPerDay || ROUNDS_PER_DAY);

if (!unlimited && roundsToday >= roundsPerDay && (status === 'ok' || status === 'skip')) {
  console.error(
    `REFUSE advance: already completed ${roundsToday}/${roundsPerDay} rounds today (${today})`
  );
  process.exit(1);
}

const nextIndex = status === 'ok' || status === 'skip' ? (idx + 1) % chapters.length : idx;
const nextRounds =
  status === 'ok' || status === 'skip' ? roundsToday + 1 : roundsToday;

const updated = {
  nextIndex,
  lastRunDate: today,
  lastChapterId: chapter.id,
  lastStatus: status,
  roundsPerDay,
  roundsToday: nextRounds,
  updatedAt: new Date().toISOString(),
};
writeFileSync(rotationPath, `${JSON.stringify(updated, null, 2)}\n`);
try {
  const packRotation = '/Users/ka-kinpoon/Project/WW2/cursor-pack/out/daily-vercel/chapter-rotation.json';
  writeFileSync(packRotation, `${JSON.stringify(updated, null, 2)}\n`);
} catch {
  // ignore when running outside local workspace
}
console.log(
  `chapter=${chapter.id} status=${status} nextIndex=${nextIndex} next=${chapters[nextIndex].id} roundsToday=${nextRounds}/${roundsPerDay}`
);
