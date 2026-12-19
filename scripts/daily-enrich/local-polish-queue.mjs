#!/usr/bin/env node
/**
 * local-polish-queue.mjs — Dedicated Local Qwen4 queue for Worldwarpedia Option B Polish Sprint.
 *
 * Computes exact remaining work across Qwen4's strictly disjoint ownership slices:
 *   L1: ws4-rebalance-antiquity (7 thin antiquity chapters -> 45-50 events each)
 *   L2: ws2-place-unplaced + ws2-upgrade-marches (Ancient + Medieval slice: 9 chapters)
 *   L3: ws6-line-provenance (scripts/audit/provenance/lines-ww2.json two-family verification)
 *
 * Usage:
 *   node scripts/daily-enrich/local-polish-queue.mjs            # Full actionable brief for active stage
 *   node scripts/daily-enrich/local-polish-queue.mjs --summary  # Compact one-line summary for unified-relay.mjs
 *   node scripts/daily-enrich/local-polish-queue.mjs --json     # Machine-readable JSON counts
 *   node scripts/daily-enrich/local-polish-queue.mjs --chapter=<id>
 */
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, rmSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, '..', '..');
const args = process.argv.slice(2);
const SUMMARY_ONLY = args.includes('--summary');
const JSON_OUT = args.includes('--json');
const chapterArg = (args.find((a) => a.startsWith('--chapter=')) || '').slice('--chapter='.length);

const L1_TARGETS = {
  'first-cities': 45,
  'bronze-kingdoms': 45,
  'iron-empires': 45,
  'persia-greece': 50,
  'alexanders-world': 50,
  'romes-rise': 50,
  'roman-empire': 50,
};

const L2_CHAPTER_IDS = [
  'first-cities',
  'bronze-kingdoms',
  'iron-empires',
  'persia-greece',
  'alexanders-world',
  'romes-rise',
  'roman-empire',
  'kingdoms-after-rome',
  'crusades-kingdoms',
];

// Target across the 9 Ancient + Medieval chapters:
// - Placed ratio >= 95% (currently 87.1% with 62 unplaced / 479 events)
// - Multi-waypoint marches >= 195 (currently 146 across the 9 chapters -> +49 upgraded marches)
const L2_PLACED_PCT_TARGET = 95;
const L2_MARCH_TARGET = 195;

const chapters = JSON.parse(readFileSync(join(here, 'chapters.json'), 'utf8')).order;
const chapterMetaById = new Map(chapters.map((c) => [c.id, c]));

function provenanceFamily(url) {
  let host;
  try {
    host = new URL(url).hostname.toLowerCase();
  } catch {
    return url;
  }
  if (host.startsWith('www.')) host = host.slice(4);
  if (host.endsWith('wikipedia.org') || host.endsWith('wikimedia.org')) return 'wikimedia';
  return host;
}

function inspectLineProvenance() {
  const provPath = join(root, 'scripts', 'audit', 'provenance', 'lines-ww2.json');
  try {
    const doc = JSON.parse(readFileSync(provPath, 'utf8'));
    const items = Array.isArray(doc.items) ? doc.items : [];
    const open = [];
    for (const item of items) {
      const sources = Array.isArray(item.sources) ? item.sources : [];
      const fams = new Set();
      let shortQuote = false;
      for (const s of sources) {
        if (typeof s?.url === 'string' && s.url) fams.add(provenanceFamily(s.url));
        if (typeof s?.quote !== 'string' || s.quote.trim().length < 20) shortQuote = true;
      }
      if (item.single_family === true || fams.size < 2 || shortQuote) {
        open.push({
          id: item.id,
          field: item.field,
          value: item.value,
          single_family: Boolean(item.single_family),
          families: fams.size,
          shortQuote,
          claim: String(item.claim || '').slice(0, 120),
        });
      }
    }
    return { total: items.length, open };
  } catch (err) {
    return { total: 0, open: [], error: err.message };
  }
}

const tmpBundle = `/tmp/ww2-local-queue-${process.pid}.mjs`;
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
    { cwd: root, stdio: ['ignore', 'ignore', 'pipe'] },
  );
  const { ERA_PERIODS } = await import(tmpBundle);
  const periodById = new Map(ERA_PERIODS.map((p) => [p.id, p]));

  const l1Rows = [];
  let l1Remaining = 0;
  for (const [id, target] of Object.entries(L1_TARGETS)) {
    const ep = periodById.get(id)?.episodes?.[0] ?? { events: [], lines: [], links: [], figures: [] };
    const count = ep.events.length;
    const deficit = Math.max(0, target - count);
    l1Remaining += deficit;
    l1Rows.push({ id, count, target, deficit, ep });
  }

  let l2EventsTotal = 0;
  let l2PlacedTotal = 0;
  let l2UnplacedTotal = 0;
  let l2MarchesTotal = 0;
  let l2SinglePtTotal = 0;
  const l2Rows = [];
  for (const id of L2_CHAPTER_IDS) {
    const ep = periodById.get(id)?.episodes?.[0] ?? { events: [], lines: [], links: [], figures: [] };
    const linked = new Set(ep.links.map((l) => l.eventId));
    const lineById = new Map(ep.lines.map((l) => [l.id, l]));
    const unplaced = ep.events.filter((e) => !linked.has(e.id));
    const singlePt = ep.events.filter((e) => {
      const ls = ep.links
        .filter((l) => l.eventId === e.id)
        .map((l) => lineById.get(l.lineId))
        .filter(Boolean);
      return ls.length > 0 && ls.every((l) => l.waypoints.length === 1);
    });
    const marches = ep.lines.filter((l) => l.waypoints.length >= 2).length;
    l2EventsTotal += ep.events.length;
    l2PlacedTotal += ep.events.length - unplaced.length;
    l2UnplacedTotal += unplaced.length;
    l2MarchesTotal += marches;
    l2SinglePtTotal += singlePt.length;
    l2Rows.push({
      id,
      events: ep.events.length,
      unplaced,
      singlePt,
      marches,
      lineById,
      ep,
    });
  }

  const l2PlacedPct = l2EventsTotal > 0 ? (l2PlacedTotal / l2EventsTotal) * 100 : 100;
  const l2PlacedNeed = Math.max(0, Math.ceil((L2_PLACED_PCT_TARGET / 100) * l2EventsTotal) - l2PlacedTotal);
  const l2MarchNeed = Math.max(0, L2_MARCH_TARGET - l2MarchesTotal);
  const l2Remaining = l2PlacedNeed + l2MarchNeed;

  const prov = inspectLineProvenance();
  const l3Remaining = prov.open.length;
  const totalRemaining = l1Remaining + l2Remaining + l3Remaining;

  const activeStage = l1Remaining > 0 ? 'L1' : l2Remaining > 0 ? 'L2' : l3Remaining > 0 ? 'L3' : 'DONE';

  if (JSON_OUT) {
    console.log(
      JSON.stringify(
        {
          activeStage,
          totalRemaining,
          l1: {
            remaining: l1Remaining,
            chapters: l1Rows.map(({ id, count, target, deficit }) => ({ id, count, target, deficit })),
          },
          l2: {
            remaining: l2Remaining,
            placedPct: Number(l2PlacedPct.toFixed(1)),
            placedNeed: l2PlacedNeed,
            unplacedTotal: l2UnplacedTotal,
            marchesTotal: l2MarchesTotal,
            marchTarget: L2_MARCH_TARGET,
            marchNeed: l2MarchNeed,
            singlePtTotal: l2SinglePtTotal,
          },
          l3: {
            remaining: l3Remaining,
            totalItems: prov.total,
            open: prov.open,
          },
        },
        null,
        2,
      ),
    );
    process.exit(0);
  }

  if (SUMMARY_ONLY) {
    if (totalRemaining === 0) {
      console.log('LOCAL_QUEUE_EMPTY remaining=0 (L1=0 L2=0 L3=0)');
    } else {
      console.log(
        `LOCAL_QUEUE_OPEN stage=${activeStage} remaining=${totalRemaining} (L1_antiquity=${l1Remaining} L2_map=${l2Remaining}[place=${l2PlacedNeed},march=${l2MarchNeed}] L3_prov=${l3Remaining})`,
      );
    }
    process.exit(0);
  }

  console.log('=== Worldwarpedia Local Qwen4 Polish Queue (wt-ww2-local / agent/ww2-local) ===');
  console.log(
    `ACTIVE_STAGE: ${activeStage} | TOTAL_REMAINING: ${totalRemaining} (L1=${l1Remaining}, L2=${l2Remaining}, L3=${l3Remaining})`,
  );

  if (totalRemaining === 0) {
    console.log('\nLOCAL_QUEUE_EMPTY — All Qwen4-owned polish targets (L1, L2, L3) are satisfied!');
    console.log('Release lock via `sh scripts/daily-enrich/agent-run.sh end worldwarpedia` and stop.');
    process.exit(0);
  }

  console.log('\n--- L1: ws4-rebalance-antiquity (7 thin antiquity chapters) ---');
  for (const r of l1Rows) {
    const mark = r.deficit === 0 ? 'DONE' : `need +${r.deficit}`;
    console.log(`  ${r.id.padEnd(18)} ${String(r.count).padStart(2)}/${r.target}  (${mark})`);
  }

  console.log('\n--- L2: ws2-place-unplaced + ws2-upgrade-marches (Ancient & Medieval slice) ---');
  console.log(
    `  Placed: ${l2PlacedTotal}/${l2EventsTotal} (${l2PlacedPct.toFixed(1)}%, target >=${L2_PLACED_PCT_TARGET}% -> need +${l2PlacedNeed}) | ` +
      `Marches: ${l2MarchesTotal}/${L2_MARCH_TARGET} (need +${l2MarchNeed}; ${l2SinglePtTotal} single-point sites available)`,
  );
  for (const r of l2Rows) {
    console.log(
      `  ${r.id.padEnd(20)} events=${String(r.events).padStart(3)} unplaced=${String(r.unplaced.length).padStart(2)} ` +
        `singlePt=${String(r.singlePt.length).padStart(2)} marches=${String(r.marches).padStart(2)}`,
    );
  }

  console.log('\n--- L3: ws6-line-provenance (scripts/audit/provenance/lines-ww2.json) ---');
  console.log(`  Remaining single-family / unquoted rows: ${l3Remaining} (of ${prov.total} tracked items)`);
  for (const item of prov.open) {
    console.log(`  - ${item.id}.${item.field} value="${item.value}" (families=${item.families}, single_family=${item.single_family})`);
  }

  if (activeStage === 'L1') {
    const pick =
      (chapterArg && l1Rows.find((r) => r.id === chapterArg)) ||
      [...l1Rows].filter((r) => r.deficit > 0).sort((a, b) => b.deficit - a.deficit)[0];
    const meta = chapterMetaById.get(pick.id);
    const l2Info = l2Rows.find((r) => r.id === pick.id);
    console.log(`\n>>> RECOMMENDED TARGET [L1]: ${pick.id} — ${meta.title} (${meta.yearFrom}..${meta.yearTo})`);
    console.log(`OWN_FILES: ${meta.ownFiles.join(', ')}`);
    if (meta.mayTouch?.length) console.log(`MAY_TOUCH: ${meta.mayTouch.join(', ')}`);
    console.log(`LINES_LOG: /Users/ka-kinpoon/Project/WW2/${meta.linesLog}`);
    console.log(`CURRENT: ${pick.count}/${pick.target} events (add 3-5 sourced events per commit; include story + 1+ sourced line per event)`);
    console.log('EXISTING_EVENT_IDS (do not duplicate):');
    console.log('  ' + pick.ep.events.map((e) => `${e.id}(${e.date})`).join(', '));
    if (l2Info?.unplaced?.length) {
      console.log('UNPLACED_IN_THIS_CHAPTER (bonus L2 work in same files):');
      for (const e of l2Info.unplaced.slice(0, 5)) {
        const urls = (e.sources || []).map((s) => `${s.publisher}:${s.url}`).join(' | ');
        console.log(`  - ${e.id} (${e.date}) "${e.title}" :: ${urls}`);
      }
    }
    if (l2Info?.singlePt?.length) {
      console.log('SINGLE_POINT_MARCH_CANDIDATES_IN_THIS_CHAPTER:');
      for (const e of l2Info.singlePt.slice(0, 5)) {
        const link = l2Info.ep.links.find((l) => l.eventId === e.id);
        const line = link ? l2Info.lineById.get(link.lineId) : null;
        const wp = line?.waypoints?.[0] ? `${line.waypoints[0].name}(${line.waypoints[0].lat},${line.waypoints[0].lng})` : '?';
        console.log(`  - ${e.id} (${e.date}) "${e.title}" [line=${line?.id} wp=${wp}]`);
      }
    }
  } else if (activeStage === 'L2') {
    const pick =
      (chapterArg && l2Rows.find((r) => r.id === chapterArg)) ||
      [...l2Rows].sort((a, b) => (b.unplaced.length * 3 + b.singlePt.length) - (a.unplaced.length * 3 + a.singlePt.length))[0];
    const meta = chapterMetaById.get(pick.id);
    console.log(`\n>>> RECOMMENDED TARGET [L2]: ${pick.id} — ${meta.title} (${meta.yearFrom}..${meta.yearTo})`);
    console.log(`OWN_FILES: ${meta.ownFiles.join(', ')}`);
    if (meta.mayTouch?.length) console.log(`MAY_TOUCH: ${meta.mayTouch.join(', ')}`);
    console.log(`LINES_LOG: /Users/ka-kinpoon/Project/WW2/${meta.linesLog}`);
    if (pick.unplaced.length) {
      console.log('UNPLACED_CANDIDATES (place with 2-family evidence or log unplaceable reason in LINES_LOG):');
      for (const e of pick.unplaced.slice(0, 8)) {
        const urls = (e.sources || []).map((s) => `${s.publisher}:${s.url}`).join(' | ');
        console.log(`  - ${e.id} (${e.date}) "${e.title}" :: ${urls}`);
      }
    }
    if (pick.singlePt.length) {
      console.log('SINGLE_POINT_MARCH_CANDIDATES (upgrade to 2+ waypoint march when 2 families share ordered towns):');
      for (const e of pick.singlePt.slice(0, 8)) {
        const link = pick.ep.links.find((l) => l.eventId === e.id);
        const line = link ? pick.lineById.get(link.lineId) : null;
        const wp = line?.waypoints?.[0] ? `${line.waypoints[0].name}(${line.waypoints[0].lat},${line.waypoints[0].lng})` : '?';
        const urls = (e.sources || []).map((s) => `${s.publisher}:${s.url}`).join(' | ');
        console.log(`  - ${e.id} (${e.date}) "${e.title}" [line=${line?.id} wp=${wp}] :: ${urls}`);
      }
    }
  } else if (activeStage === 'L3') {
    console.log('\n>>> RECOMMENDED TARGET [L3]: ws6-line-provenance');
    console.log('OWN_FILES: scripts/audit/provenance/lines-ww2.json');
    console.log('Add a second independent publisher family + verbatim quote (>=20 chars containing the exact figure) for each open row above, set single_family: false, and run `npm run verify:data`.');
  }
} finally {
  if (existsSync(tmpBundle)) rmSync(tmpBundle, { force: true });
}
