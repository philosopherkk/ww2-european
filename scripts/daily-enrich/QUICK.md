# Worldwarpedia Local Agent Quick Card

You are the local model (`ollama/qwen4-35b-a3b-q8`). Keep each round small: **max 12 minutes, one chapter, ≤2 tool-heavy lookups**. Follow these steps strictly in order without skipping.

## 1. Preflight (exact order)
```sh
cd /Users/ka-kinpoon/Project/WW2/wt-ww2-enrich
git status --porcelain                      # If non-empty, STOP immediately and report output
git rebase world-map                        # If conflict: git rebase --abort and STOP
sh scripts/daily-enrich/agent-run.sh start worldwarpedia 12   # Only proceed on GO
node scripts/daily-enrich/agent-model-check.mjs                         # Must print MODEL_LOCK_OK
node scripts/daily-enrich/queue.mjs                                     # Read your chapter & targets
```

## 2. Rules (non-negotiable)
- **Exclusive ownership:** Edit ONLY `OWN_FILES` (and `MAY_TOUCH` only if needed) from `queue.mjs`, plus `scripts/daily-enrich/chapter-rotation.json` when advancing, and `LINES_LOG` / `place-id.md` under `/Users/ka-kinpoon/Project/WW2/cursor-pack/out/world/`.
- **NEVER touch** portrait files, `types.ts`, `WW1-European`, or other chapters. NEVER `git add -A` and NEVER `git push`.
- **Two independent publisher families:** All `*.wikipedia.org` count as ONE family. Fetch pages with:
  `node /Users/ka-kinpoon/Project/WW2/cursor-pack/scripts/era_fetch.mjs <url1> <url2>`
- **Coordinates & places:** Read `.opencode/skills/world-line-mapper/SKILL.md` and `.opencode/skills/place-identifier/SKILL.md` in `/Users/ka-kinpoon/Project/WW2/.opencode/skills/`.
  Check `/Users/ka-kinpoon/Project/WW2/cursor-pack/out/cache/geocode/` first; for new lookups run:
  `node /Users/ka-kinpoon/Project/WW2/.opencode/skills/place-identifier/scripts/nominatim.mjs "<Query>"`
  Never invent coordinates. Copy `lat` and `lng` from an accepted Nominatim row.
- **Type A (preferred, at most 2 upgrades):** Upgrade existing single-point events to 2+ waypoint marches ONLY when BOTH independent publisher families share the ordered towns, or place unplaced events if newly proven.
- **Type B (when Type A finds <2 upgrades or chapter <15 events, max 3 new events):**
  Read **only** the small `queue.mjs` output (never a whole `fill-*.ts` file). Fetch at most 2 pages with `era_fetch.mjs` and make at most 2 `nominatim.mjs` lookups per round; if sources do not prove the second town, log it and stop.

Write a gate JSON payload under `/Users/ka-kinpoon/Project/WW2/cursor-pack/out/world/<era>/` and run:
  `python3 /Users/ka-kinpoon/Project/WW2/cursor-pack/scripts/era_gate.py <payload.json>` (MUST exit 0 BEFORE editing `lib/eras/`).
  Word caps per slot: primary 12–45w, secondary 40–97w, university 65–143w; adjacent Jaccard < 0.45; en-GB spelling; typographic `’` `—` `“…”`; no banned audit jargon (`family`, `body text`, `this entry`, `this card`, `card note`, `this atlas`, `gate`, `provenance`, `placeholder`, `unverified`, `mapnote`, `waypoint`, `geocode`).

## 3. Finish each chapter round & check budget
```sh
./node_modules/.bin/tsc --noEmit > /tmp/ww2-tsc.log 2>&1; echo tsc=$?; tail -n 20 /tmp/ww2-tsc.log
# Only if tsc=0 and changes verified:
node scripts/daily-enrich/advance-rotation.mjs --status ok --unlimited
git add -- <OWN_FILES_CHANGED> scripts/daily-enrich/chapter-rotation.json
git commit -m "era(<chapter-id>): daily enrich round"
sh scripts/daily-enrich/agent-run.sh left worldwarpedia
```
- If `left` prints `LEFT` and >4m remain, run `node scripts/daily-enrich/queue.mjs` for the next chapter and continue.
- If `left` prints `TIMEUP`, `STOP`, or `NOT_OWNER` (or <=4m remain), stop edits and finish with:
```sh
sh scripts/daily-enrich/agent-run.sh end worldwarpedia
```
Report: chapters touched, lines/events added or upgraded, gate/tsc results, and commit SHAs.
