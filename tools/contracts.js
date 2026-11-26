#!/usr/bin/env node
// Copies the contracts (the lender rules, the transaction model and the
// approval engine's rules) from finance-code, at the commit contracts.lock
// names, into code/, which git ignores here (FS-1208; github spec §6).
// The check and the read-back read them there; the check refuses a copy
// of any other commit.
//
//   node tools/contracts.js
//
// finance-code is found in the folder FINANCE_CODE names, else beside
// this repository's folder, else beside its main checkout (for a
// worktree). The commit is fetched if that checkout lacks it. Never edit
// code/: the next copy replaces it. Change a contract in finance-code,
// then move the pin here.
'use strict';

const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const ROOT = path.join(__dirname, '..');
const LOCK = path.join(ROOT, 'contracts.lock');
const DEST = path.join(ROOT, 'code');
const PIN = path.join(DEST, '.pin');

function stop(msg) {
  console.error(`contracts: ${msg}`);
  process.exit(1);
}

const git = (dir, args, opts = {}) => execFileSync('git', ['-C', dir, ...args], { stdio: ['ignore', 'pipe', 'pipe'], ...opts });

function financeCode() {
  const tries = [];
  if (process.env.FINANCE_CODE) tries.push(process.env.FINANCE_CODE);
  tries.push(path.join(ROOT, '..', 'finance-code'));
  try {
    const common = git(ROOT, ['rev-parse', '--path-format=absolute', '--git-common-dir']).toString().trim();
    tries.push(path.join(path.dirname(common), '..', 'finance-code'));
  } catch { /* not a git checkout: the first two only */ }
  return tries.find((d) => fs.existsSync(path.join(d, '.git'))) || stop(`no finance-code checkout found (tried ${tries.join(', ')}); set FINANCE_CODE`);
}

const lock = JSON.parse(fs.readFileSync(LOCK, 'utf8'));
if (!/^[0-9a-f]{40}$/.test(lock.commit || '')) stop('contracts.lock names no full commit');
const repo = financeCode();
try {
  git(repo, ['cat-file', '-e', `${lock.commit}^{commit}`]);
} catch {
  console.log(`contracts: fetching ${lock.commit.slice(0, 7)} into ${repo}`);
  try { git(repo, ['fetch', '--quiet', 'origin', lock.commit]); } catch (e) { stop(`${lock.commit.slice(0, 7)} is not in ${repo} and could not be fetched: ${String(e.stderr || e.message).trim()}`); }
}
const files = git(repo, ['ls-tree', '-r', '--name-only', lock.commit, '--', lock.path]).toString().split('\n').filter(Boolean);
if (!files.length) stop(`${lock.path}/ is empty at ${lock.commit.slice(0, 7)}`);
fs.rmSync(DEST, { recursive: true, force: true });
for (const f of files) {
  const out = path.join(DEST, path.relative(lock.path, f));
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, git(repo, ['show', `${lock.commit}:${f}`], { maxBuffer: 64 * 1024 * 1024 }));
}
fs.writeFileSync(PIN, `${lock.commit}\n`);
console.log(`contracts: ${files.length} files from finance-code ${lock.commit.slice(0, 7)} copied into code/`);
