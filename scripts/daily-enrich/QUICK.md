# Worldwarpedia Local Dual-Engine Quick Card (Qwen4 default, Glimmer fallback)

You are a local model running 24/7 in parallel with Grok 4.7.
Default: `strata/qwen4-35b-a3b-gsq-rco-q4_k_s`. Fallback when Strata is unavailable: `llama-cpp/muse-glimmer-1.5-30b`.
Ollama and every cloud model stay forbidden.
Your dedicated worktree is `/Users/ka-kinpoon/Project/WW2/wt-ww2-local` (branch `agent/ww2-local`).
Follow these steps strictly in order without skipping.

## 1. Preflight (exact order)
```sh
cd /Users/ka-kinpoon/Project/WW2/wt-ww2-local
git status --porcelain                                                   # If non-empty, STOP immediately and report output
git rebase world-map                                                     # If conflict: git rebase --abort and STOP
sh scripts/daily-enrich/agent-run.sh start worldwarpedia <BUDGET_MIN>    # Only proceed on GO
node scripts/daily-enrich/agent-model-check.mjs                          # Must print MODEL_LOCK_OK (Qwen4 or Glimmer)
node scripts/daily-enrich/local-polish-queue.mjs                         # Read active stage (L1 -> L2 -> L3) & targets
```

## 2. Strict File-Ownership Fence (Zero Collisions with Grok 4.7)
- **EXCLUSIVE TO LOCAL QWEN4 (ONLY edit files in this set):**
  - **L1 (`ws4-rebalance-antiquity`):** `lib/eras/fill-antiquity*.ts`, `lib/eras/fill-alexanders-world.ts`, `lib/eras/fill-romes-rise.ts`, `lib/eras/fill-roman-empire.ts`, `lib/eras/antiquity.ts`
  - **L2 (`ws2-place-unplaced` + `ws2-upgrade-marches`, Ancient & Medieval slice):** the L1 files above + `lib/eras/fill-early-medieval.ts`, `lib/eras/fill-high-medieval.ts`, `lib/eras/fill-late-medieval.ts`, `lib/eras/early-medieval.ts`, `lib/eras/high-medieval.ts`, `lib/eras/late-medieval.ts`
  - **L3 (`ws6-line-provenance`):** `scripts/audit/provenance/lines-ww2.json`
  - Supporting logs outside repo: `LINES_LOG` under `/Users/ka-kinpoon/Project/WW2/cursor-pack/out/world/`, gate payloads under `/Users/ka-kinpoon/Project/WW2/cursor-pack/out/world/<era>/`, and round summary append to `/Users/ka-kinpoon/Project/WW2/cursor-pack/out/polish-plan/local-progress.jsonl`.
- **FORBIDDEN (owned by Grok 4.7 or protected — NEVER touch):**
  - `lib/eras/fill-early-modern.ts`, `fill-long-nineteenth.ts`, `fill-since-1945.ts`, `early-modern.ts`, `long-nineteenth.ts`, `since-1945.ts`
  - `components/*`, `app/*`, `public/data/*`, `lib/eras/era-portraits.ts`, `lib/data/events-*.ts`, `lib/data/portraits*.ts`, `scripts/fetch-portraits.mjs`, `types.ts`, `WW1-European`
  - `cursor-pack/out/polish-plan/state.json` (single-writer for Grok 4.7)
  - **NEVER** `git add -A` and **NEVER** `git push`.

## 3. Historical Rigour & Mandatory Gates
- **Two independent publisher families:** All `*.wikipedia.org` count as ONE family. Fetch pages with:
  `node /Users/ka-kinpoon/Project/WW2/cursor-pack/scripts/era_fetch.mjs <url1> <url2>`
- **Coordinates & places:** Check `/Users/ka-kinpoon/Project/WW2/cursor-pack/out/cache/geocode/` first; for new lookups run:
  `node /Users/ka-kinpoon/Project/WW2/.opencode/skills/place-identifier/scripts/nominatim.mjs "<Query>"`
  Never invent coordinates. Copy `lat` and `lng` from an accepted Nominatim row.
- **New/edited Era cards (L1 / L2):**
  Write a gate JSON payload under `/Users/ka-kinpoon/Project/WW2/cursor-pack/out/world/<era>/` and run:
  `python3 /Users/ka-kinpoon/Project/WW2/cursor-pack/scripts/era_gate.py <payload.json>` (MUST exit 0 BEFORE editing `lib/eras/`).
  Include a `story` slot on every new event (8–22w, max 12w/sentence, Jaccard < 0.45 vs `primary`).
  Word caps: `primary` 12–45w, `secondary` 40–97w, `university` 65–143w; adjacent Jaccard < 0.45; en-GB spelling; typographic `’` `—` `“…”`; zero banned audit jargon.

## 4. Verify, Commit, Log & Check Budget
```sh
./node_modules/.bin/tsc --noEmit > /tmp/ww2-local-tsc.log 2>&1; echo tsc=$?; tail -n 20 /tmp/ww2-local-tsc.log
npm run verify:data
# Only if BOTH tsc=0 and verify:data=0:
git add -- <EXPLICIT_OWNED_FILES_CHANGED>
git commit -m "polish(<stage>): <short summary>"
# Append one JSONL line to /Users/ka-kinpoon/Project/WW2/cursor-pack/out/polish-plan/local-progress.jsonl
sh scripts/daily-enrich/agent-run.sh left worldwarpedia
```
- If `left` prints `LEFT` and >5m remain, run `node scripts/daily-enrich/local-polish-queue.mjs` and continue to the next batch.
- If `local-polish-queue.mjs` prints `LOCAL_QUEUE_EMPTY`, or `left` prints `TIMEUP` / `STOP` / `NOT_OWNER` (or <=5m remain), stop edits and finish with:
```sh
sh scripts/daily-enrich/agent-run.sh end worldwarpedia
```
Report: stage (L1/L2/L3), chapters/items completed, gate/tsc/verify:data results, and commit SHAs.
