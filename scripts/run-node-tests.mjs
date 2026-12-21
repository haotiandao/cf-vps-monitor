#!/usr/bin/env node
// 运行仓库内全部 *.test.mjs（frontend / worker / agent / scripts）
import { readdirSync } from 'node:fs';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = join(fileURLToPath(new URL('.', import.meta.url)), '..');
const skipDirs = new Set(['node_modules', 'dist', '.tmp', '.git', '.wrangler', '.temp', 'assets']);

function collect(dir, files = []) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      if (skipDirs.has(entry.name)) continue;
      collect(join(dir, entry.name), files);
    } else if (entry.isFile() && entry.name.endsWith('.test.mjs')) {
      files.push(join(dir, entry.name));
    }
  }
  return files;
}

const files = collect(root).sort();
if (files.length === 0) {
  console.log('No *.test.mjs files found.');
  process.exit(0);
}

console.log(`Running ${files.length} node test files...`);
const result = spawnSync(process.execPath, ['--test', ...files], {
  cwd: root,
  stdio: 'inherit',
  env: process.env,
});
process.exit(result.status ?? 1);