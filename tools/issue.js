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

// A numbered document's version, status and issue date, as the document
// register's "Numbered documents" table has them: the one source for a
// builder whose copy does not carry them (principle 7).
function numbered(root, id) {
  const lines = fs.readFileSync(path.join(root, 'docs', 'governance', 'document-register.md'), 'utf8').split(/\r?\n/);
  const row = lines.map((l) => l.split('|').slice(1, -1).map((s) => s.trim())).find((c) => c[0] === id);
  if (!row) throw new Error(`${id} is not among the numbered documents in docs/governance/document-register.md`);
  return { version: row[3], status: row[4], issued: row[5] };
}

// What a builder writes into the file's properties: the PDF's Title from a
// page, a Word or PowerPoint file's Keywords, which their PDFs carry over.
function stamp(root) {
  const s = source(root);
  return `built from ${s.commit}${s.clean ? '' : ' with changes'}`;
}

// What waits on the owner's merge (FS-1235): the commits here that are not
// on origin/main, the oldest's date, and which of them change what leaves
// Dibon, which cannot be issued until they are merged.
const OUTWARD = [/^docs\/marketing\//, /^docs\/outreach\//, /^design\//, /^docs\/templates\//, /^docs\/governance\/document-register\.md$/, /^tools\/(issue|policies|products)\b/];
function waiting(root) {
  const s = source(root);
  if (!s.hasMain) return { count: 0, note: 'no origin/main here: fetch it first' };
  const log = tryGit(root, ['log', '--format=%h %ad %s', '--date=short', 'refs/remotes/origin/main..HEAD']).out;
  const commits = log ? log.split('\n') : [];
  const changed = tryGit(root, ['diff', '--name-only', 'refs/remotes/origin/main...HEAD']).out.split('\n').filter(Boolean);
  const outward = changed.filter((f) => OUTWARD.some((re) => re.test(f)));
  return { count: commits.length, oldest: commits.length ? commits[commits.length - 1].split(' ')[1] : null, newest: commits[0] || null, outward };
}

module.exports = { source, refusals, keep, rows, stamp, numbered, waiting };

// From the command line, for the builders that do not keep their own
// copies (the decks, the Word documents, the letters to banks):
//
//   node tools/issue.js stamp
//   node tools/issue.js waiting      what waits on the owner's merge
//   node tools/issue.js keep <file> --client <folder> --party "<Organisation>"
//       --number <DC-FS-...> --version <v> --type <the register's type> [--title "<title>"] [--date YYYY-MM-DD]
//
// keep refuses as a named copy's build does: changed files, or a commit not
// on origin/main.
if (require.main === module) {
  const ROOT = path.join(__dirname, '..');
  const argv = process.argv.slice(2);
  const opt = (n) => { const i = argv.indexOf(n); return i >= 0 ? (argv[i + 1] || '').trim() : ''; };
  const usage = 'usage: node tools/issue.js stamp\n       node tools/issue.js keep <file> --client <folder> --party "<Organisation>" --number <DC-FS-...> --version <v> --type <type> [--title "<title>"] [--date YYYY-MM-DD]';
  try {
    if (argv[0] === 'stamp') process.stdout.write(stamp(ROOT));
    else if (argv[0] === 'waiting') {
      const w = waiting(ROOT);
      if (w.note) console.log(w.note);
      else if (!w.count) console.log('nothing waiting: this branch is on origin/main (as last fetched)');
      else {
        console.log(`${w.count} commit(s) wait on the owner's merge, the oldest from ${w.oldest}; the newest: ${w.newest}`);
        console.log(w.outward.length ? `${w.outward.length} file(s) that leave Dibon wait with them, and no copy of them can be issued until the merge:\n  ${w.outward.join('\n  ')}` : 'none of them changes anything that leaves Dibon');
      }
    }
    else if (argv[0] === 'keep' && argv[1] && !argv[1].startsWith('--')) {
      const need = ['--client', '--party', '--number', '--version', '--type'].filter((n) => !opt(n));
      if (need.length) throw new Error(`keep needs ${need.join(', ')}\n${usage}`);
      const { TYPES } = require('./docregister');
      if (!TYPES.includes(opt('--type'))) throw new Error(`--type "${opt('--type')}" is not one of the register's types: ${TYPES.join(', ')}`);
      const no = refusals(ROOT);
      if (no.length) throw new Error(`not keeping a copy to send:\n  ${no.join('\n  ')}`);
      const file = path.resolve(argv[1]);
      if (!fs.existsSync(file)) throw new Error(`no file ${argv[1]}`);
      const kept = keep(ROOT, file, opt('--client'));
      const r = rows({ id: opt('--number'), version: opt('--version'), date: opt('--date') || new Date().toISOString().slice(0, 10), party: opt('--party'), title: opt('--title') || path.basename(file).replace(/\.[^.]+$/, ''), kind: opt('--type'), fingerprint: kept.fingerprint, client: opt('--client'), commit: source(ROOT).commit });
      console.log(`kept ${path.relative(ROOT, kept.dest)}, read-only, fingerprint ${kept.fingerprint}. Send that file.`);
      console.log(`document register, the party's table:\n${r.record}\ndistribution log, once sent:\n${r.distribution}`);
    } else throw new Error(usage);
  } catch (e) { console.error(e.message); process.exit(1); }
}
