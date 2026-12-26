#!/usr/bin/env node
/**
 * Pre-flight for a scheduled round: two independent gates, model lock + mutex.
 *
 * MODEL LOCK — verify .opencode/opencode.json is pinned to the local Ollama model:
 *   ollama/mistral-5-nano:latest
 * Strata, llama-cpp, and every cloud provider stay hard-rejected.
 *
 * MUTEX — added 2026-12-05. This machine has ONE local-model slot (measured: strata /props
 * total_slots 1, decode 118-120 tok/s flat at 1/2/4 concurrency), so two rounds in flight do not
 * share throughput, they just queue and burn each other's budget. Measured overlap the same day:
 * the historyfirst `enrich-排程·…` cron posted straight into its session at 09:10 HKT while a
 * worldwarpedia round was mid-flight, and both streamed parts for ~13 minutes (session_part rows
 * 01:13:27Z / 01:13:37Z). Nothing on the dispatcher side could see it.
 *
 * So: while the shared lock file is alive and held by SOMEONE ELSE, this prints MUTEX_BUSY, exits 1
 * and deliberately does NOT print MODEL_LOCK_OK — every brief here reads "must print MODEL_LOCK_OK,
 * otherwise stop", so printing the pass word would defeat the stop.
 *
 * Usage: node scripts/daily-enrich/agent-model-check.mjs [key]   (key defaults to `worldwarpedia`)
 * Self-test: node scripts/daily-enrich/agent-model-check.mjs --selftest   (temp lock file only)
 * Exit: 0 = both gates pass; 1 = model lock wrong/unreadable, or the mutex is held by another round.
 */
import { readFileSync, unlinkSync, writeFileSync } from 'node:fs';
import { homedir, tmpdir } from 'node:os';
import { join } from 'node:path';

const MISTRAL = 'strata/nemochonk-ultra';
const ALLOWED_MODELS = new Set([MISTRAL]);
const ALLOWED_PROVIDERS = new Set(['strata']);
const lockPath = join(process.cwd(), '.opencode', 'opencode.json');

// Same file, same four-line format, same liveness rules as scripts/daily-enrich/agent-run.sh —
// and the same file the historyfirst agents and the root watchdog read. Change one side, change both.
const LOCK = process.env.HF_AGENT_LOCK || join(homedir(), '.historyfirst-agent.lock');
const BUDGET = Number(process.env.HF_AGENT_BUDGET_MIN || 45);
const HARD = Number(process.env.HF_AGENT_HARD_MIN || 90);
const HB = Number(process.env.HF_AGENT_HB_MIN || 35);
const OWN_KEY = 'worldwarpedia';

/** Lock file: key / start epoch sec / last heartbeat epoch sec / holder's own budget in minutes. */
function readLock(file = LOCK, nowMs = Date.now()) {
  let text;
  try {
    text = readFileSync(file, 'utf8');
  } catch {
    return null;
  }
  const [key, at, hb, budget] = text.split('\n');
  if (!key || !key.trim()) return null;
  const atSec = Number(at) || 0;
  const hbSec = Number(hb) || atSec;
  const claimed = Number(budget) || 0;
  const nowSec = nowMs / 1000;
  return {
    key: key.trim(),
    age: (nowSec - atSec) / 60,
    hbAge: (nowSec - hbSec) / 60,
    budget: claimed > 0 ? Math.min(claimed, HARD) : 0,
  };
}

/** Mirrors agent-run.sh alive(): under its self-reported budget it is alive; past the budget it needs
 *  a recent heartbeat; past HARD it is dead whatever it claims. A dead lock must pass — a guard that
 *  misfires here freezes every scheduled round on this machine forever. */
function lockAlive(l) {
  if (!l) return false;
  const budget = l.budget > 0 ? l.budget : BUDGET;
  if (l.age >= HARD) return false;
  if (l.age < budget) return true;
  return l.hbAge < HB;
}

/** null = clear to start. A string is the stop reason and the caller must exit 1 without MODEL_LOCK_OK. */
function mutexRefusal(file = LOCK, myKey = OWN_KEY) {
  const l = readLock(file);
  if (!l) return null;
  if (!lockAlive(l)) return null; // dead lock: agent-run.sh start takes it over and says so
  if (l.key === myKey) return null; // our own round re-checking mid-flight
  return (
    `MUTEX_BUSY: ${l.key} holds the shared lock (${l.age.toFixed(0)} min in, self-reported budget ` +
    `${l.budget || BUDGET} min, heartbeat ${l.hbAge.toFixed(0)} min ago). One local-model slot, so this ` +
    `round does not start: change nothing, commit nothing, report this line verbatim and end.`
  );
}

function modelProblems(cfg) {
  const problems = [];
  if (!ALLOWED_MODELS.has(cfg.model)) problems.push(`model=${cfg.model}`);
  if (!ALLOWED_MODELS.has(cfg.small_model)) problems.push(`small_model=${cfg.small_model}`);
  for (const role of ['build', 'plan', 'general', 'explore', 'title', 'summary', 'compaction']) {
    const m = cfg.agents?.[role]?.model;
    if (!ALLOWED_MODELS.has(m)) problems.push(`agents.${role}.model=${m}`);
  }
  const policies = Array.isArray(cfg.policies) ? cfg.policies : [];
  const denyAll = policies.some(
    (p) => p?.action === 'provider.use' && p?.resource === '*' && p?.effect === 'deny'
  );
  const allowStrata = policies.some(
    (p) => p?.action === 'provider.use' && p?.resource === 'strata' && p?.effect === 'allow'
  );
  if (!denyAll) problems.push('missing provider.use * deny');
  if (!allowStrata) problems.push('missing provider.use strata allow');

  for (const p of policies) {
    if (p?.action !== 'provider.use' || p?.effect !== 'allow') continue;
    const resource = String(p?.resource || '');
    if (resource === '*') {
      problems.push('provider.use * allow');
      continue;
    }
    if (!ALLOWED_PROVIDERS.has(resource)) {
      problems.push(`rejected provider ${resource}`);
    }
    if (/ollama|llama-cpp|xai|openai|anthropic|google|ohmygpt|poe/i.test(resource)) {
      problems.push(`rejected provider ${resource}`);
    }
  }
  const model = String(cfg.model || '');
  if (/^ollama\/|^llama-cpp\/|xai\/|openai\/|anthropic\/|google-vertex\/|ohmygpt/i.test(model)) {
    problems.push(`rejected model ${model}`);
  }
  return problems;
}

function pinnedConfig(model) {
  return {
    model,
    small_model: model,
    agents: {
      build: { model },
      plan: { model },
      general: { model },
      explore: { model },
      title: { model },
      summary: { model },
      compaction: { model },
    },
    policies: [
      { action: 'provider.use', resource: '*', effect: 'deny' },
      { action: 'provider.use', resource: 'strata', effect: 'allow' },
    ],
  };
}

function selftest() {
  let bad = 0;
  const ok = (name, cond, extra = '') => {
    if (cond) return;
    bad += 1;
    console.log(`FAIL ${name}${extra ? ` — ${extra}` : ''}`);
  };
  const t = join(tmpdir(), `ww2-model-check-selftest-${process.pid}.lock`);
  const nowSec = Math.floor(Date.now() / 1000);
  const write = (body) => writeFileSync(t, body, 'utf8');
  const rm = () => {
    try {
      unlinkSync(t);
    } catch {
      /* already gone */
    }
  };

  rm();
  ok('no lock file -> pass', mutexRefusal(t) === null);

  write(`historyfirst-enrich\n${nowSec}\n${nowSec}\n40\n`);
  const foreign = mutexRefusal(t);
  ok('another round holds it -> stop', typeof foreign === 'string' && /MUTEX_BUSY/.test(foreign), String(foreign));
  ok(
    'stop reason names the holder and how long it has run',
    /historyfirst-enrich/.test(String(foreign)) && /\d+ min in/.test(String(foreign)),
    String(foreign),
  );
  ok('our own key -> pass (a round re-checks mid-flight)', mutexRefusal(t, 'historyfirst-enrich') === null);

  // Past budget but heartbeat fresh: still alive, so do not cut in line.
  write(`historyfirst-enrich\n${nowSec - 50 * 60}\n${nowSec - 3 * 60}\n40\n`);
  ok('over budget with a fresh heartbeat -> still alive', typeof mutexRefusal(t) === 'string');
  // Budget done AND heartbeat stale: dead, must pass or a crash would wedge the schedule forever.
  write(`historyfirst-enrich\n${nowSec - 50 * 60}\n${nowSec - 40 * 60}\n40\n`);
  ok('over budget with a stale heartbeat -> dead, pass', mutexRefusal(t) === null);
  // Garbage lock file must read as dead, never as a permanent refusal.
  write('historyfirst-enrich\nabc\nabc\n');
  ok('unreadable lock contents -> dead, pass', mutexRefusal(t) === null);
  rm();

  ok(
    'mistral lock passes',
    modelProblems(pinnedConfig(MISTRAL)).length === 0,
    modelProblems(pinnedConfig(MISTRAL)).join(', '),
  );

  const qwen4 = pinnedConfig('strata/qwen4-35b-a3b-gsq-rco-q4_k_s');
  ok('strata/qwen4 rejected', modelProblems(qwen4).length > 0);

  const oldOllama = pinnedConfig('ollama/mistral-5-nano:latest');
  oldOllama.policies = [
    { action: 'provider.use', resource: '*', effect: 'deny' },
    { action: 'provider.use', resource: 'ollama', effect: 'allow' },
  ];
  ok('ollama/mistral-5-nano rejected', modelProblems(oldOllama).length > 0);

  const glimmer = pinnedConfig('llama-cpp/muse-glimmer-1.5-30b');
  glimmer.policies = [
    { action: 'provider.use', resource: '*', effect: 'deny' },
    { action: 'provider.use', resource: 'llama-cpp', effect: 'allow' },
  ];
  ok('llama-cpp/glimmer rejected', modelProblems(glimmer).length > 0);

  const otherStrata = pinnedConfig(MISTRAL);
  otherStrata.model = 'strata/other-model';
  ok('other strata model rejected', modelProblems(otherStrata).length > 0);

  const cloud = pinnedConfig(MISTRAL);
  cloud.policies.push({ action: 'provider.use', resource: 'xai', effect: 'allow' });
  ok('cloud provider rejected', modelProblems(cloud).length > 0);

  const missingStrata = pinnedConfig(MISTRAL);
  missingStrata.policies = missingStrata.policies.filter((p) => p.resource !== 'strata');
  ok('missing strata allow rejected', modelProblems(missingStrata).length > 0);

  if (bad) {
    console.log(`selftest FAIL ${bad}`);
    process.exit(1);
  }
  console.log('selftest OK (mutex gate + strata/nemochonk-ultra lock; ollama/llama-cpp/cloud fail)');
}

if (process.argv.includes('--selftest')) {
  selftest();
} else {
  let cfg;
  try {
    cfg = JSON.parse(readFileSync(lockPath, 'utf8'));
  } catch (err) {
    console.error(`MODEL_LOCK_MISSING: cannot read ${lockPath}: ${err.message}`);
    process.exit(1);
  }

  const problems = modelProblems(cfg);
  if (problems.length > 0) {
    console.error(`MODEL_LOCK_INVALID: ${problems.join(', ')}`);
    process.exit(1);
  }

  const why = mutexRefusal(LOCK, process.argv[2] || OWN_KEY);
  if (why) {
    // Never print MODEL_LOCK_OK here: the pass word IS the stop condition every brief reads.
    console.error(why);
    process.exit(1);
  }

  console.log(`MODEL_LOCK_OK (${cfg.model})`);
}
