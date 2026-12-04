#!/usr/bin/env node
/**
 * Verify local-only model lock (.opencode/opencode.json) before running scheduled work.
 * Prints MODEL_LOCK_OK and exits 0 only when pinned to ollama/qwen4-35b-a3b-q8
 * and all other providers are denied.
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const WANTED = 'ollama/qwen4-35b-a3b-q8';
const lockPath = join(process.cwd(), '.opencode', 'opencode.json');

let cfg;
try {
  cfg = JSON.parse(readFileSync(lockPath, 'utf8'));
} catch (err) {
  console.error(`MODEL_LOCK_MISSING: cannot read ${lockPath}: ${err.message}`);
  process.exit(1);
}

const problems = [];
if (cfg.model !== WANTED) problems.push(`model=${cfg.model}`);
if (cfg.small_model !== WANTED) problems.push(`small_model=${cfg.small_model}`);
for (const role of ['build', 'plan', 'general', 'explore', 'title', 'summary', 'compaction']) {
  const m = cfg.agents?.[role]?.model;
  if (m !== WANTED) problems.push(`agents.${role}.model=${m}`);
}
const policies = Array.isArray(cfg.policies) ? cfg.policies : [];
const denyAll = policies.some(
  (p) => p?.action === 'provider.use' && p?.resource === '*' && p?.effect === 'deny'
);
const allowStrata = policies.some(
  (p) => p?.action === 'provider.use' && p?.resource === 'ollama' && p?.effect === 'allow'
);
if (!denyAll) problems.push('missing provider.use * deny');
if (!allowStrata) problems.push('missing provider.use ollama allow');

if (problems.length > 0) {
  console.error(`MODEL_LOCK_INVALID: ${problems.join(', ')}`);
  process.exit(1);
}

console.log(`MODEL_LOCK_OK (${WANTED})`);
