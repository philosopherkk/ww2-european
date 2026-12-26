#!/usr/bin/env node
/**
 * queue.mjs — Print the current Worldwarpedia chapter target & concrete Type A/B queue
 * for the local model (strata/unsloth-ud-iq4_xs-v31).
 */
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, rmSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, '..', '..');
const chapters = JSON.parse(readFileSync(join(here, 'chapters.json'), 'utf8')).order;
const rotation = JSON.parse(readFileSync(join(here, 'chapter-rotation.json'), 'utf8'));

const idx = Number(rotation.nextIndex || 0) % chapters.length;
const chapter = chapters[idx];

const tmpBundle = `/tmp/ww2-queue-${process.pid}.mjs`;
try {
  execFileSync(
    join(root, 'node_modules', '.bin', 'esbuild'),
    [
      'lib/eras/index.ts',
      '--bundle',
      '--platform=node',
      '--format=esm',
      '--alias:@=./',
      `--outfile=${tmpBundle}`,
    ],
    { cwd: root, stdio: ['ignore', 'ignore', 'pipe'] }
  );
  const { ERA_PERIODS } = await import(tmpBundle);
  const period = ERA_PERIODS.find((p) => p.id === chapter.id);
  const ep = period?.episodes?.[0] ?? { events: [], lines: [], links: [], figures: [] };
  const linkedEventIds = new Set(ep.links.map((l) => l.eventId));
  const lineById = new Map(ep.lines.map((l) => [l.id, l]));

  const unplaced = ep.events.filter((e) => !linkedEventIds.has(e.id));
  const singlePt = ep.events.filter((e) => {
    const ls = ep.links
      .filter((l) => l.eventId === e.id)
      .map((l) => lineById.get(l.lineId))
      .filter(Boolean);
    return ls.length > 0 && ls.every((l) => l.waypoints.length === 1);
  });

  console.log(`CHAPTER ${idx + 1}/12: ${chapter.id} — ${chapter.title} (${chapter.yearFrom}..${chapter.yearTo})`);
  console.log(`OWN_FILES: ${chapter.ownFiles.join(', ')}`);
  if (chapter.mayTouch?.length) console.log(`MAY_TOUCH: ${chapter.mayTouch.join(', ')}`);
  console.log(`LINES_LOG: /Users/ka-kinpoon/Project/WW2/${chapter.linesLog}`);
  console.log(`COUNTS: events=${ep.events.length}, lines=${ep.lines.length}, figures=${ep.figures.length}, unplaced=${unplaced.length}, singlePt=${singlePt.length}`);
  if (chapter.notes) console.log(`NOTES: ${chapter.notes}`);

  console.log('\nUNPLACED_EVENTS (check if two families now prove a town or ordered pair; skip if already refused in LINES_LOG):');
  if (unplaced.length === 0) {
    console.log('  (none)');
  } else {
    for (const e of unplaced.slice(0, 6)) {
      const urls = (e.sources || []).map((s) => `${s.publisher}:${s.url}`).join(' | ');
      console.log(`  - ${e.id} (${e.date}) "${e.title}" :: ${urls}`);
    }
  }

  // Rotate starting offset by roundsToday so repeated rounds on a chapter don't always inspect the same first 6 events
  const offset = singlePt.length > 0 ? ((Number(rotation.roundsToday || 0) * 4) % singlePt.length) : 0;
  const rotated = singlePt.length > 0 ? [...singlePt.slice(offset), ...singlePt.slice(0, offset)] : [];
  console.log('\nTYPE_A_MARCH_CANDIDATES (single-point events; upgrade to 2+ waypoint march ONLY if BOTH source families share ordered towns):');
  for (const e of rotated.slice(0, 6)) {
    const link = ep.links.find((l) => l.eventId === e.id);
    const line = link ? lineById.get(link.lineId) : null;
    const wp = line?.waypoints?.[0] ? `${line.waypoints[0].name}(${line.waypoints[0].lat},${line.waypoints[0].lng})` : '?';
    const urls = (e.sources || []).map((s) => `${s.publisher}:${s.url}`).join(' | ');
    console.log(`  - ${e.id} (${e.date}) "${e.title}" [line=${line?.id} wp=${wp}] :: ${urls}`);
  }

  console.log('\nTYPE_B_FALLBACK (if Type A yields <2 upgrades or chapter is thin <15 events):');
  console.log(`  Add 1-3 sourced events inside ${chapter.yearFrom}..${chapter.yearTo} (never 1914-1918 or 1937-1945; world-wars-modern = post-1945 ONLY).`);
  console.log('  Must pass `python3 /Users/ka-kinpoon/Project/WW2/cursor-pack/scripts/era_gate.py <payload.json>` (exit 0) BEFORE editing lib/eras/.');
} finally {
  if (existsSync(tmpBundle)) rmSync(tmpBundle, { force: true });
}
