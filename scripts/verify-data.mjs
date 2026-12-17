#!/usr/bin/env node
/** Bundle the era and WW2 modules, then run scripts/verify-data.ts. */
import { execFileSync } from 'node:child_process';
import { existsSync, rmSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const outfile = join('/tmp', `ww2-verify-data-${process.pid}.mjs`);

try {
  execFileSync(
    join(root, 'node_modules', '.bin', 'esbuild'),
    [
      'scripts/verify-data.ts',
      '--bundle',
      '--platform=node',
      '--format=esm',
      '--alias:@=./',
      `--outfile=${outfile}`,
    ],
    { cwd: root, stdio: ['ignore', 'ignore', 'pipe'] },
  );
} catch (error) {
  const stderr = error && typeof error === 'object' && 'stderr' in error ? error.stderr : '';
  if (stderr) process.stderr.write(stderr);
  process.exit(typeof error.status === 'number' ? error.status : 1);
}

let status = 0;
try {
  execFileSync(process.execPath, [outfile], {
    stdio: 'inherit',
    env: { ...process.env, WW2_ROOT: root },
  });
} catch (error) {
  const code = error && typeof error === 'object' && 'status' in error ? error.status : 1;
  status = typeof code === 'number' ? code : 1;
} finally {
  if (existsSync(outfile)) rmSync(outfile, { force: true });
}
process.exit(status);
