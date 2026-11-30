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
//                         the file copied read-only to clients/<client>/issued/
//                         (or partners/<client>/issued/),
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

function refusals(root, doc) {
  const s = source(root);
  const out = [];
  if (doc && doc.number) { const r = reviewRefusal(root, doc.number, doc.version); if (r) out.push(r); }
  if (!s.clean) out.push(`${s.changed} tracked file(s) changed and not committed: a copy that leaves is built from a commit`);
  if (!s.hasMain) out.push('no origin/main here: fetch it first');
  else if (!s.onMain) out.push(`commit ${s.commit} is not on origin/main: what leaves is built from what is merged, so a branch or an old checkout cannot send a stale copy (FS-1234)`);
  return out;
}

// The party's folder, in clients/ or partners/ (FS-1256), must exist already
// (design-system §7); a name in both is refused, never guessed.
function folderOf(root, client) {
  const found = /^[a-z0-9-]+$/.test(client || '') ? ['clients', 'partners'].filter((top) => fs.existsSync(path.join(root, top, client))) : [];
  if (found.length !== 1) throw new Error(found.length ? `${client} is in both clients/ and partners/; keep one` : `${client}/ does not exist in clients/ or partners/; --client names the party's folder, made first`);
  return `${found[0]}/${client}`;
}

function keep(root, file, client) {
  const dir = path.join(root, folderOf(root, client));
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
    record: `| DR-<next> | ${party} | ${title} v${version}, the named copy (${id}) | ${kind} | The copy prepared for ${party}, built from ${commit} | Record | ${version} | to keep | ${date} | Dibon | \`${folderOf(path.join(__dirname, '..'), client)}/issued/\` | \`${fingerprint}\` | FS-1234 |`,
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

// ── A review, recorded against what it read (FS-1235) ──────────────────────
// design-system §7, "What leaves Dibon", step 3: a draft is reviewed by the
// second reader (§8), and a change after the review is reviewed again. The
// review is a row in the document register's "Reviews" table: the number
// and version, who reviewed it, the date, the sources it read, and their
// fingerprint. A copy that leaves is refused when its number and version
// have no review, or when its sources have changed since.
const crypto = require('crypto');
const REGISTER = path.join('docs', 'governance', 'document-register.md');
const REVIEWS_HEADER = '| Number | Version | Reviewed by | Date | Sources | Fingerprint |';
// The sources of what a builder in git makes; anything else names its own with --source.
const SOURCES = [
  [/^DC-FS-PF-/, ['docs/marketing/portfolio.md', 'design/portfolio-pdf/document.json', 'design/portfolio-pdf/pages.html', 'design/portfolio-pdf/pages-rest.js']],
  [/^DC-FS-PR-BCH-/, ['docs/marketing/bank-channel-proposal.md', 'design/bank-channel-proposal/build.js']],
  [/^DC-FS-LT-BNK-/, ['docs/outreach/bank-api-requests-2026-10.md', 'design/outreach-pdf/build.js']],
];
const sourcesFor = (number) => { const s = SOURCES.find(([re]) => re.test(number)); return s ? s[1] : null; };

// The sources' fingerprint: each path and its text, line endings as in git.
function sourceFingerprint(root, files) {
  const h = crypto.createHash('sha256');
  for (const f of [...files].map((x) => x.split('\\').join('/')).sort()) {
    const p = path.resolve(root, f);
    if (!fs.existsSync(p)) throw new Error(`${f}, a source of the review, does not exist`);
    h.update(`${f}\0${fs.readFileSync(p, 'utf8').replace(/\r\n/g, '\n')}\0`);
  }
  return h.digest('hex').slice(0, 12);
}

const registerLines = (root) => fs.readFileSync(path.join(root, REGISTER), 'utf8').split(/\r?\n/);

function reviews(root) {
  const lines = registerLines(root);
  const at = lines.findIndex((l) => l.trim() === REVIEWS_HEADER);
  if (at < 0) return [];
  const out = [];
  for (let i = at + 2; i < lines.length && lines[i].startsWith('|'); i++) {
    const c = lines[i].split('|').slice(1, -1).map((s) => s.trim());
    out.push({ line: i + 1, number: c[0], version: c[1], by: c[2], date: c[3], sources: (c[4] || '').split(',').map((s) => s.trim().replace(/^`|`$/g, '')).filter(Boolean), fingerprint: (c[5] || '').replace(/`/g, ''), cells: c.length });
  }
  return out;
}

// Why a copy of this number and version may not leave, or null.
function reviewRefusal(root, number, version) {
  const r = reviews(root).filter((x) => x.number === number && x.version === version).pop();
  if (!r) return `${number} v${version} has no review recorded: its second reader reviews it, then node tools/issue.js reviewed ${number} --version ${version} --by "<name, role>"`;
  let now;
  try { now = sourceFingerprint(root, r.sources); } catch (e) { return e.message; }
  if (now !== r.fingerprint) return `${number} v${version} has changed since ${r.by}'s review on ${r.date}: review it again`;
  return null;
}

function addReview(root, { number, version, by, date, sources }) {
  const fp = sourceFingerprint(root, sources);
  const row = `| ${number} | ${version} | ${by} | ${date} | ${sources.map((s) => `\`${s.split('\\').join('/')}\``).join(', ')} | \`${fp}\` |`;
  const p = path.join(root, REGISTER);
  const raw = fs.readFileSync(p, 'utf8');
  const crlf = raw.includes('\r\n');
  const lines = raw.replace(/\r\n/g, '\n').split('\n');
  const at = lines.findIndex((l) => l.trim() === REVIEWS_HEADER);
  if (at < 0) throw new Error(`${REGISTER} has no Reviews table`);
  let end = at + 2;
  while (end < lines.length && lines[end].startsWith('|')) end++;
  lines.splice(end, 0, row);
  const t = lines.join('\n');
  fs.writeFileSync(p, crlf ? t.replace(/\n/g, '\r\n') : t);
  return { row, fingerprint: fp };
}

// ── Who holds which version (FS-1235) ────────────────────────────────────
// design-system §7, step 6: when a new version is issued, whoever holds an
// older one is considered for the update. From the distribution log.
const older = (a, b) => { const x = String(a).split('.').map(Number); const y = String(b).split('.').map(Number); for (let i = 0; i < Math.max(x.length, y.length); i++) { if ((x[i] || 0) !== (y[i] || 0)) return (x[i] || 0) < (y[i] || 0); } return false; };

function holders(root, number) {
  const lines = registerLines(root);
  const at = lines.findIndex((l) => l.startsWith("| Number | Version | To | Recipient's role |"));
  if (at < 0) return [];
  let current = null;
  try { current = numbered(root, number).version; } catch (e) { /* not numbered */ }
  const out = [];
  for (let i = at + 2; i < lines.length && lines[i].startsWith('|'); i++) {
    const c = lines[i].split('|').slice(1, -1).map((s) => s.trim());
    if (c[0] !== number) continue;
    out.push({ version: c[1], to: c[2], role: c[3], date: c[4], by: c[5], how: c[6], older: current ? older(c[1], current) : false, current });
  }
  return out;
}

const holdersNote = (root, number) => {
  const old = holders(root, number).filter((h) => h.older);
  return old.length ? `Holding an older version of ${number}, to consider for this one: ${old.map((h) => `${h.to} (v${h.version}, ${h.date})`).join('; ')}` : null;
};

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

module.exports = { source, refusals, keep, rows, stamp, numbered, waiting, sourcesFor, sourceFingerprint, reviews, reviewRefusal, addReview, holders, holdersNote, REVIEWS_HEADER, folderOf };

// From the command line, for the builders that do not keep their own
// copies (the decks, the Word documents, the letters to banks):
//
//   node tools/issue.js stamp
//   node tools/issue.js waiting      what waits on the owner's merge
//   node tools/issue.js holders <number>   who holds which version of it
//   node tools/issue.js reviewed <number> --version <v> --by "<name, role>" [--source <file> ...]
//       the second reader's review, recorded against its sources' fingerprint
//   node tools/issue.js keep <file> --client <folder> --party "<Organisation>"
//       --number <DC-FS-...> --version <v> --type <the register's type> [--title "<title>"] [--date YYYY-MM-DD]
//
// keep refuses as a named copy's build does: changed files, a commit not
// on origin/main, or no review of that number and version, or one whose
// sources have changed since.
if (require.main === module) {
  const ROOT = path.join(__dirname, '..');
  const argv = process.argv.slice(2);
  const opt = (n) => { const i = argv.indexOf(n); return i >= 0 ? (argv[i + 1] || '').trim() : ''; };
  const usage = 'usage: node tools/issue.js stamp | waiting | holders <number>\n       node tools/issue.js reviewed <number> --version <v> --by "<name, role>" [--source <file> ...] [--date YYYY-MM-DD]\n       node tools/issue.js keep <file> --client <folder> --party "<Organisation>" --number <DC-FS-...> --version <v> --type <type> [--title "<title>"] [--date YYYY-MM-DD]';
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
      const no = refusals(ROOT, { number: opt('--number'), version: opt('--version') });
      if (no.length) throw new Error(`not keeping a copy to send:\n  ${no.join('\n  ')}`);
      const file = path.resolve(argv[1]);
      if (!fs.existsSync(file)) throw new Error(`no file ${argv[1]}`);
      const kept = keep(ROOT, file, opt('--client'));
      const r = rows({ id: opt('--number'), version: opt('--version'), date: opt('--date') || new Date().toISOString().slice(0, 10), party: opt('--party'), title: opt('--title') || path.basename(file).replace(/\.[^.]+$/, ''), kind: opt('--type'), fingerprint: kept.fingerprint, client: opt('--client'), commit: source(ROOT).commit });
      console.log(`kept ${path.relative(ROOT, kept.dest)}, read-only, fingerprint ${kept.fingerprint}. Send that file.`);
      console.log(`document register, the party's table:\n${r.record}\ndistribution log, once sent:\n${r.distribution}`);
      const note = holdersNote(ROOT, opt('--number'));
      if (note) console.log(note);
    } else if (argv[0] === 'reviewed' && argv[1] && !argv[1].startsWith('--')) {
      const number = argv[1];
      const version = opt('--version');
      const by = opt('--by');
      if (!version || !by) throw new Error(`reviewed needs --version and --by\n${usage}`);
      const reg = numbered(ROOT, number);
      const given = argv.map((a, i) => (a === '--source' ? argv[i + 1] : null)).filter(Boolean);
      const sources = given.length ? given : sourcesFor(number);
      if (!sources) throw new Error(`${number} has no builder in git that names its sources: give each with --source <file>`);
      const team = require('./register').team(ROOT);
      if (!team.has(by.split(/[ ,]/)[0])) throw new Error(`--by "${by}": the reviewer is one of the team in ways-of-working §1, by first name and role`);
      const { row, fingerprint } = addReview(ROOT, { number, version, by, date: opt('--date') || new Date().toISOString().slice(0, 10), sources });
      console.log(`recorded the review of ${number} v${version} (the register has v${reg.version}, ${reg.status}); its sources' fingerprint is ${fingerprint}:\n${row}\nCommit it; a copy that leaves is then built from main.`);
    } else if (argv[0] === 'holders' && argv[1]) {
      const h = holders(ROOT, argv[1]);
      if (!h.length) console.log(`no sending of ${argv[1]} in the distribution log`);
      for (const x of h) console.log(`${x.to}: v${x.version}, ${x.date}, sent by ${x.by}${x.older ? ` (older than v${x.current})` : ''}`);
    } else throw new Error(usage);
  } catch (e) { console.error(e.message); process.exit(1); }
}
