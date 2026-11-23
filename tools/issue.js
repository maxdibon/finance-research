#!/usr/bin/env node
// What leaves Dibon takes one path (design-system §7, "What leaves Dibon";
// FS-1234): its words from one source in git, its facts checked against the
// registers, a draft reviewed, then a copy issued from main, stamped with
// the commit it was built from, kept read-only in the party's folder with
// its fingerprint, and that kept file sent, never rebuilt.
//
// A builder calls these for a copy that leaves (a named copy):
//   source(root)          the commit, whether the tree is clean, whether
//                         the commit is on origin/main
//   refusals(root)        why a copy may not be issued from here, if any
//   keep(root, file, client)
//                         the file copied read-only to clients/<client>/issued/,
//                         with the first twelve characters of its SHA-256
//   rows({...})           the Record row and the distribution-log row to add
//
// origin/main is as last fetched: run `git fetch` first if in doubt. The
// first builder is the portfolio (design/portfolio-pdf/build.js); the
// others follow it (design-system §7).

'use strict';

const { execFileSync } = require('child_process');
const fs = require('fs');
const path = require('path');
const { sha256 } = require('./originals');

const git = (root, args) => execFileSync('git', args, { cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
const tryGit = (root, args) => { try { return { ok: true, out: git(root, args) }; } catch { return { ok: false, out: '' }; } };

function source(root) {
  const commit = tryGit(root, ['rev-parse', '--short=7', 'HEAD']).out || 'unknown';
  const dirty = tryGit(root, ['status', '--porcelain', '--untracked-files=no']).out;
  const hasMain = tryGit(root, ['rev-parse', '--verify', '--quiet', 'refs/remotes/origin/main']).ok;
  const onMain = hasMain && tryGit(root, ['merge-base', '--is-ancestor', 'HEAD', 'refs/remotes/origin/main']).ok;
  return { commit, clean: dirty === '', changed: dirty ? dirty.split('\n').length : 0, hasMain, onMain };
}

function refusals(root) {
  const s = source(root);
  const out = [];
  if (!s.clean) out.push(`${s.changed} tracked file(s) changed and not committed: a copy that leaves is built from a commit`);
  if (!s.hasMain) out.push('no origin/main here: fetch it first');
  else if (!s.onMain) out.push(`commit ${s.commit} is not on origin/main: what leaves is built from what is merged, so a branch or an old checkout cannot send a stale copy (FS-1234)`);
  return out;
}

// clients/<client>/ must exist already: it is the party's folder (design-system §7).
function keep(root, file, client) {
  const dir = path.join(root, 'clients', client);
  if (!/^[a-z0-9-]+$/.test(client) || !fs.existsSync(dir)) throw new Error(`clients/${client}/ does not exist; --client names the party's folder, made first`);
  const issued = path.join(dir, 'issued');
  fs.mkdirSync(issued, { recursive: true });
  const dest = path.join(issued, path.basename(file));
  const fingerprint = sha256(file).slice(0, 12);
  if (fs.existsSync(dest)) {
    if (sha256(dest).slice(0, 12) !== fingerprint) throw new Error(`${path.relative(root, dest)} is already kept with other content; an issued copy is never replaced`);
  } else {
    fs.copyFileSync(file, dest);
    fs.chmodSync(dest, 0o444);
  }
  return { dest, fingerprint };
}

function rows({ id, version, date, party, title, kind, fingerprint, client, commit }) {
  return {
    record: `| DR-<next> | ${party} | ${title} v${version}, the named copy (${id}) | ${kind} | The copy prepared for ${party}, built from ${commit} | Record | ${version} | to keep | ${date} | Dibon | \`clients/${client}/issued/\` | \`${fingerprint}\` | FS-1234 |`,
    distribution: `| ${id} | ${version} | ${party} | <recipient's role> | <date sent> | <our person, name and role> | <how it went> | Yes | DR-<next> |`,
  };
}

module.exports = { source, refusals, keep, rows };
