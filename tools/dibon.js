#!/usr/bin/env node
// The team's words (FS-847 to FS-849): one small vocabulary for everyone.
// A project manager says them to Claude in the desktop app; a developer
// types them: `dibon <word>`. Underneath, each does the git, the checks
// and the records the same way, so the documents stay in step.
//
//   dibon help [word]      every word, with examples
//
// Rules the words keep, seen from my side (FS-879 to FS-881): download
// brings the repository's latest to me; upload puts my branch on the
// repository, still mine; share puts it before the team for review;
// release, the owner's, takes the team's work to the public. The checks
// run before save and share; "update" is asked about, since it could mean
// either way; an
// argument is never guessed at; anything that cannot be undone asks first
// (--yes answers for you, as Claude does once you have said yes in chat).

'use strict';

const fs = require('fs');
const os = require('os');
const path = require('path');
const readline = require('readline');
const { execFileSync, spawnSync } = require('child_process');

const ROOT = path.join(__dirname, '..');
const args = process.argv.slice(2);
const YES = args.includes('--yes');
const flag = (k) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : undefined; };
const plain = args.filter((a, i) => !a.startsWith('--') && !(i > 0 && args[i - 1].startsWith('--') && args[i - 1] !== '--yes'));
// The local date, as the reviewed check counts it: in Nairobi the UTC date
// is still yesterday's until 03:00 (FS-937, found by the tests at night).
const today = () => { const d = new Date(); const p = (n) => String(n).padStart(2, '0'); return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`; };
const norm = (s) => s.replace(/\r\n/g, '\n');

// ── words: the one source of the help, the guide's headings and the tests ─
const WORDS = [
  ['download', 'Bring the latest from the repository into my copy (the repository to me).', ['dibon download']],
  ['start', 'Begin a piece of work on its own branch, with its register row; the same as new.', ['dibon start "Roan Capital meeting, 22 October"', 'dibon start "Fix the agenda" --row FS-826']],
  ['new', 'The same as start; name a kind (spec, journey, module, customer, meeting) to make the document too.', ['dibon new spec "Loan top-up"', 'dibon new journey "A borrower tops up a loan"', 'dibon new "Fix the agenda"']],
  ['resume', 'Go back to something you started: lists them, or takes you to one by number, row or a word; your unsaved edits are parked, not lost.', ['dibon resume', 'dibon resume 2', 'dibon resume FS-890', 'dibon resume top-up']],
  ['continue', 'The same as resume.', ['dibon continue', 'dibon continue top-up']],
  ['join', 'Take part in a row someone has: your name on it, after its lead, and your own branch for it.', ['dibon join FS-826']],
  ['leave', 'Step off a row: the next name leads; the last one on it hands it to someone.', ['dibon leave FS-826', 'dibon leave FS-826 --to Betty']],
  ['note', 'Write the change note: what changed, for whom.', ['dibon note "Two open answers settled" --for roan-capital', 'dibon note "Checks explain themselves" --for team --kind patch']],
  ['meeting', 'Open a meeting record for a customer, registered as a document.', ['dibon meeting roan-capital 2026-10-22']],
  ['answered', 'Move a customer\'s open answer to Answered, dated, with the answer.', ['dibon answered roan-capital 24 "The accountant and the finance lead receive it"']],
  ['received', 'Keep a document from outside as an original, and register it.', ['dibon received "C:\\Users\\me\\Downloads\\Signed agreement.pdf" --from roan-capital --summary "The services agreement as signed"']],
  ['check', 'Run the checks and say, in plain words, what to fix.', ['dibon check']],
  ['save', 'Save my work on my branch, with its register row: front matter and generated sections kept current, the checks first, the reader rebuilt.', ['dibon save "Open answer 26: two administrators"', 'dibon save docs/customers/roan-capital.md']],
  ['undo', 'Take back my last save (before upload: kept as edits; after: a correcting change).', ['dibon undo']],
  ['discard', 'Throw away unsaved changes to one file, after showing what is lost.', ['dibon discard docs/customers/roan-capital.md']],
  ['upload', 'Put my saved work on my own branch in the repository: still mine, not yet for review.', ['dibon upload']],
  ['share', 'Put my uploaded work before the team, for review; the checks, and the tests when tools or code changed, run first.', ['dibon share']],
  ['status', 'Where am I: my branch, what is unsaved, not uploaded, and waiting.', ['dibon status']],
  ['history', 'What changed in one document, newest first, by release.', ['dibon history docs/customers/roan-capital.md']],
  ['help', 'Every word, or one word, with examples.', ['dibon help', 'dibon help save']],
  ['release', 'The owner only: release to the public, the documentation or a customer\'s delivery.', ['dibon release docs', 'dibon release roan-capital']],
  ['session', 'Begin or end a working session: start downloads and gives you the team\'s handover and your own; end brings your own up to date.', ['dibon session start', 'dibon session end']],
  ['practice', 'A private sandbox to try every word without touching the real documents.', ['dibon practice']],
  ['role', 'Tell the words your role, once (used in notes and records).', ['dibon role "Project manager"']],
  ['claude', 'Set, once, the identity your Claude commits under: "Claude for" you, from your handle in the team table.', ['dibon claude eric', 'dibon claude']],
];

// ── plumbing ──────────────────────────────────────────────────────────────
function git(a, opts = {}) {
  const r = spawnSync('git', ['-C', ROOT, ...a], { encoding: 'utf8', maxBuffer: 256 * 1024 * 1024 });
  if (r.status !== 0 && !opts.ok) throw new Error((r.stderr || r.stdout || `git ${a[0]} failed`).trim());
  return opts.full ? r : (r.stdout || '').trim();
}
const say = (s = '') => console.log(s);
class Stop extends Error {}
const stop = (msg) => { throw new Stop(msg); };
async function ask(question) {
  if (YES) return true;
  if (!process.stdin.isTTY) stop(`${question}\n(Answer by running the word again with --yes.)`);
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  const a = await new Promise((res) => rl.question(`${question} [yes/no] `, res));
  rl.close();
  return /^y(es)?$/i.test(a.trim());
}
const branch = () => git(['rev-parse', '--abbrev-ref', 'HEAD']);
const onMain = () => ['main', 'master'].includes(branch());
const rowOfBranch = () => (branch().match(/FS-\d{3,4}/) || [])[0];
const hasRemote = () => git(['remote'], { ok: true }).split('\n').includes('origin');
// Not trimmed: porcelain's first column may be a space (" M file").
const unsaved = () => git(['status', '--porcelain'], { full: true }).stdout.split('\n').filter((l) => l.trim()).map((l) => ({ code: l.slice(0, 2), file: l.slice(3).replace(/^"|"$/g, '') }));
function role() {
  const r = git(['config', '--get', 'dibon.role'], { ok: true });
  if (!r) stop('Tell me your role once: dibon role "Project manager" (used with your name where the team table has none).');
  return r;
}
// FS-886: who signs a note, by name and role: "Betty (Project manager)".
// The role is the team's (ways-of-working §1) when the name is in it.
function signer() {
  const name = git(['config', '--get', 'user.name'], { ok: true }).split(' ')[0];
  if (!name) stop('Tell git your name once: git config user.name "Betty".');
  const member = require('./register').team(ROOT).get(name);
  return `${name} (${member ? member.role : role()})`;
}
const slug =(s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').split('-').slice(0, 6).join('-');
const read = (rel) => norm(fs.readFileSync(path.join(ROOT, rel), 'utf8'));
function write(rel, text) {
  const p = path.join(ROOT, rel);
  const crlf = fs.existsSync(p) && fs.readFileSync(p, 'utf8').includes('\r\n');
  fs.writeFileSync(p, crlf ? text.replace(/\n/g, '\r\n') : text);
}
const customers = () => fs.readdirSync(path.join(ROOT, 'docs', 'customers')).filter((f) => f.endsWith('.md') && !f.startsWith('_')).map((f) => f.slice(0, -3));
function party(id) {
  if (!customers().includes(id)) stop(`"${id}" is not a customer. The customers are: ${customers().join(', ')}.`);
  return (read(`docs/customers/${id}.md`).match(/^name: *(.+?) —/m) || [])[1];
}

// The checks, explained. The protected-names list is never in git, so a
// copy without it (a practice copy, a new clone) skips that one check only.
function checks() {
  const { runAll } = require('./check');
  const names = fs.existsSync(path.join(ROOT, 'sources', 'confidential', 'protected-names.txt'));
  return runAll(ROOT).filter((f) => names || f.check !== 'names');
}
function explain(failures) {
  say(`Not done: ${failures.length} thing${failures.length === 1 ? '' : 's'} to fix first.`);
  for (const f of failures.slice(0, 12)) say(`  ${f.file}${f.line ? `, line ${f.line}` : ''}: ${f.message}`);
  if (failures.length > 12) say(`  …and ${failures.length - 12} more: dibon check lists them all.`);
  say('Fix them, then say the word again. A stop protects your work; nothing was lost.');
}

// ── the register: a new row on start ─────────────────────────────────────
// The next id is the next across REVIEW.md and review/ (FS-866); a new row
// is open, so it goes in REVIEW.md.
// FS-889: the next id no one has: not in this copy's register, nor in my
// parked edits or on my other branches, nor on the repository's main.
function nextFree() {
  const pad = (n) => `FS-${String(n).padStart(3, '0')}`;
  let top = +require('./register').nextId(ROOT).slice(3) - 1;
  const seen = (text) => { for (const m of (text || '').matchAll(/^\| FS-(\d{3,4}) \|/gm)) top = Math.max(top, +m[1]); };
  const refs = [...git(['for-each-ref', 'refs/heads', '--format=%(refname:short)'], { ok: true }).split('\n'),
    ...git(['stash', 'list', '--format=%gd'], { ok: true }).split('\n')].filter(Boolean);
  if (hasRemote()) refs.push('origin/main');
  for (const r of refs) seen(git(['show', `${r}:REVIEW.md`], { ok: true }));
  return pad(top + 1);
}

// ── after a download (FS-890) ─────────────────────────────────────────────
// The register merges by union, so a row two people touched comes back
// twice. Brought together here, so no one does it by hand:
//   - a row new on both sides (the same id taken twice): mine renumbered
//     to the next free id, everywhere my branch cites it;
//   - a row both edited: merged cell by cell against the row as it was;
//     notes added on both sides both kept; a cell both changed keeps the
//     repository's, and says so.
const rowAt = (ref, id) => git(['grep', '-h', '-e', `^| ${id} |`, ref, '--', 'REVIEW.md', 'review/'], { ok: true }).split('\n').find(Boolean) || null;
const cellsOf = (l) => l.split('|').slice(1, -1).map((s) => s.trim());
const COLS = ['Id', 'Raised by', 'Point', 'Status', 'Criticality', 'With', 'Notes'];
function mergeRow(b, m, t) {
  const [B, M, T] = [b, m, t].map(cellsOf);
  const said = [];
  const out = T.map((tc, i) => {
    const bc = B[i] || ''; const mc = M[i] || '';
    if (mc === bc || mc === tc) return tc;
    if (tc === bc) return mc;
    if (i === 6) return mc.startsWith(bc) && tc.startsWith(bc) ? tc + mc.slice(bc.length) : `${tc} ${mc}`;
    said.push(`${COLS[i]} kept as the repository has it ("${tc}"; yours said "${mc}")`);
    return tc;
  });
  return { text: `| ${out.join(' | ')} |`, said };
}
function bringTogether(base, mine) {
  const reg = require('./register');
  const groups = new Map();
  for (const r of reg.rows(ROOT)) groups.set(r.id, [...(groups.get(r.id) || []), r]);
  const renamed = [];
  const said = [];
  for (const [id, copies] of groups) {
    if (copies.length < 2) continue;
    const b = rowAt(base, id);
    const m = rowAt(mine, id);
    const t = rowAt('origin/main', id);
    const edit = (file, from, to) => { const x = read(file); write(file, x.replace(from, to)); };
    if (!b && m && t) {
      const fresh = nextFree();
      const mineCopy = copies.find((c) => c.text === m) || copies[copies.length - 1];
      edit(mineCopy.file, `${mineCopy.text}\n`, `${mineCopy.text.replace(`| ${id} |`, `| ${fresh} |`)}\n`);
      renamed.push([id, fresh]);
    } else if (b && m && t) {
      const r = mergeRow(b, m, t);
      copies.forEach((c, i) => edit(c.file, `${c.text}\n`, i === 0 ? `${r.text}\n` : ''));
      for (const s of r.said) said.push(`${id}: ${s}`);
    }
  }
  if (renamed.length) {
    // Everywhere my branch cites a renumbered id: its documents, notes and name.
    const mineFiles = git(['diff', '--name-only', `origin/main...${mine}`], { ok: true }).split('\n').filter((f) => f && !/^(REVIEW\.md|review\/)/.test(f) && fs.existsSync(path.join(ROOT, f)) && /\.(md|js)$/.test(f));
    for (const f of mineFiles) {
      let x = read(f);
      for (const [a, z] of renamed) x = x.replace(new RegExp(`\\b${a}\\b`, 'g'), z);
      write(f, x);
    }
    for (const [a, z] of renamed) if (branch().includes(a)) git(['branch', '-m', branch().replace(a, z)]);
  }
  reg.tidy(ROOT);
  return { renamed, said };
}
// Generated sections are made again, never merged by hand (FS-890).
function regenerate() {
  const c = require('./citations');
  const d = require('./docregister');
  let n = 0;
  for (const f of c.documents(ROOT)) if (c.refresh(ROOT, f)) n++;
  for (const id of d.customers(ROOT)) if (d.refresh(ROOT, id)) n++;
  return n;
}

// ── each person's handover (FS-931) ───────────────────────────────────────
// handoffs/<handle>.md: my preferences and where I left off, written by my
// Claude; then a part generated from the register and the branches, made
// fresh at each session's start and end, never edited by hand.
const GENERATED = '## Generated';
function personalHandover(me, handle) {
  const file = `handoffs/${handle}.md`;
  const role = (require('./register').team(ROOT).get(me) || {}).role || '';
  let text = fs.existsSync(path.join(ROOT, file)) ? read(file) : `# ${me} · personal handover

${me}${role ? ` (${role})` : ''}. Read after the team's handover, HANDOFF.md, by
${me}'s Claude; written by it at the end of each session (FS-931). What
another person's Claude would need belongs in the team's handover, not
here.

## Preferences

How ${me} likes to work with Claude: to be written.

## Where I left off

To be written at the end of the first session.

`;
  const mine = require('./register').rows(ROOT).filter((r) => r.status === 'OPEN' && (r.with || '').split(/\s*,\s*/).includes(me));
  const order = ['Critical', 'High', 'Medium', 'Low'];
  mine.sort((a, b) => order.indexOf(a.criticality) - order.indexOf(b.criticality) || a.n - b.n);
  const cell = (s) => s.replace(/\|/g, '/').replace(/\*\*/g, '').slice(0, 110);
  // FS-1053: what needs the person now: Critical and High, and anything
  // waiting on their word (a proposal in chat, a decision to make); the rest
  // counted, on the Board and the Review page.
  const latest = (n) => { const m = [...(n || '').matchAll(/\*\*\d{4}-\d{2}-\d{2}[^*]*:\*\*/g)]; return m.length ? n.slice(m[m.length - 1].index) : (n || ''); };
  const waits = (r) => /proposal in chat/i.test(latest(r.notes)) || /^Decide\b/.test(r.point);
  const shown = mine.filter((r) => ['Critical', 'High'].includes(r.criticality) || waits(r));
  const rest = mine.length - shown.length;
  const work = started();
  const claudes = started('claude');
  const gen = [
    GENERATED,
    '',
    '*Made by dibon session start and end, from the register and the branches: never edit it by hand.*',
    '',
    `### Rows with ${me}: Critical, High, and waiting on ${me}'s word (${shown.length} of ${mine.length})`,
    '',
    ...(shown.length ? ['| Row | Point | Criticality |', '|---|---|---|', ...shown.map((r) => `| ${r.id} | ${cell(r.point)} | ${r.criticality}${waits(r) ? ', waiting' : ''} |`)] : ['None.']),
    ...(rest ? ['', `And ${rest} more, Medium or Low: the Board, filtered by name, or the Review page.`] : []),
    '',
    '### Work started',
    '',
    ...(work.length ? work.map((s) => `- \`${s.branch}\`: ${s.state}`) : ['None.']),
    '',
    `### ${me}'s Claude's work waiting`,
    '',
    ...(claudes.length ? claudes.map((s) => `- \`${s.branch}\`: ${s.state}`) : ['None.']),
    '',
  ].join('\n');
  const at = text.indexOf(`\n${GENERATED}\n`);
  text = `${(at < 0 ? text : text.slice(0, at + 1)).trimEnd()}\n\n${gen}`;
  fs.mkdirSync(path.join(ROOT, 'handoffs'), { recursive: true });
  write(file, text);
  return file;
}

// ── what save does for you (FS-922) ───────────────────────────────────────
// Each document under docs/ whose content (not only its front matter)
// changed gets today's last_reviewed, and the branch's row in its
// review_ids where it keeps them: the two things the reviewed check most
// often stopped a save for.
const bodyOf = (t) => (t || '').replace(/\r\n/g, '\n').replace(/^---\n[\s\S]*?\n---\n/, '');
function frontMatterFor(files, row) {
  const out = [];
  for (const f of files.filter((x) => /^docs\/.*\.md$/.test(x) && fs.existsSync(path.join(ROOT, x)))) {
    const now = read(f);
    if (!/^---\n/.test(now)) continue;
    const before = git(['show', `HEAD:${f}`], { ok: true });
    if (before && bodyOf(before) === bodyOf(now)) continue;
    let t = now.replace(/^last_reviewed: .*$/m, `last_reviewed: ${today()}`);
    if (row) t = t.replace(/^review_ids: \[(.*)\]$/m, (m, ids) => (ids.split(/,\s*/).includes(row) ? m : `review_ids: [${ids ? `${ids}, ` : ''}${row}]`));
    if (t !== now) { write(f, t); out.push(f); }
  }
  return out;
}
// Everything this branch changes, saved or not.
function branchTouched() {
  const base = hasRemote() ? 'origin/main' : 'main';
  return [...new Set([...git(['diff', '--name-only', `${base}...HEAD`], { ok: true }).split('\n'), ...unsaved().map((u) => u.file)].filter(Boolean))];
}
// A change note naming the row, saved or waiting.
function hasNote(row) {
  const dir = path.join(ROOT, 'changes');
  if (!fs.existsSync(dir)) return false;
  return fs.readdirSync(dir).filter((f) => f.endsWith('.md') && f !== 'README.md').some((f) => new RegExp(`^rows: \\[[^\\]]*\\b${row}\\b`, 'm').test(read(`changes/${f}`)));
}

// ── warnings on save (FS-890) ─────────────────────────────────────────────
// A file I change that someone else's uploaded branch changes too; and a
// paragraph rewrapped for a word, which makes every line of it collide.
function alsoElsewhere(files) {
  if (!hasRemote()) return [];
  const mine = new Set(files.filter((f) => !/^(REVIEW\.md|review\/|changes\/)/.test(f)));
  const out = [];
  for (const ref of git(['for-each-ref', 'refs/remotes/origin', '--format=%(refname:short)'], { ok: true }).split('\n').filter(Boolean)) {
    if (['origin/main', 'origin/HEAD', 'origin', `origin/${branch()}`].includes(ref)) continue;
    const theirs = git(['diff', '--name-only', `origin/main...${ref}`], { ok: true }).split('\n').filter((f) => mine.has(f));
    if (theirs.length) out.push({ ref: ref.replace(/^origin\//, ''), who: git(['log', '-1', '--format=%an', ref], { ok: true }), files: theirs });
  }
  return out;
}
function rewrapped(files) {
  const out = [];
  for (const f of files.filter((x) => x.endsWith('.md'))) {
    const lines = git(['diff', '--numstat', 'HEAD', '--', f], { ok: true }).split('\t');
    const removed = +lines[1] || 0;
    if (removed < 4) continue;
    const words = git(['diff', '--word-diff=porcelain', 'HEAD', '--', f], { ok: true }).split('\n')
      .filter((l) => /^[-+]/.test(l) && !/^(\+\+\+|---)/.test(l)).reduce((n, l) => n + l.slice(1).trim().split(/\s+/).filter(Boolean).length, 0);
    if (words * 2 <= removed) out.push({ file: f, removed, words });
  }
  return out;
}

function newRow(point) {
  const t = read('REVIEW.md');
  const id = nextFree();
  const who = git(['config', '--get', 'user.name'], { ok: true }).split(' ')[0] || role();
  const row = `| ${id} | ${who} | ${point.replace(/\|/g, '/')} | OPEN | Medium | ${who} | **${today()}:** started (dibon) |`;
  write('REVIEW.md', `${t.trimEnd()}\n${row}\n`);
  return id;
}

// ── start and new (FS-888) ────────────────────────────────────────────────
// The kinds a new document can be made as: where it goes, its template,
// and what the person still fills in. A kind's index row, where a check
// needs one, is added here; the rest is said.
const KINDS = {
  spec: { dir: 'docs/specs', branch: 'spec', todo: 'what it implements, depends on and is used by (its front matter), §1\'s diagram and Related line, then each section' },
  journey: { dir: 'docs/journeys', branch: 'docs', todo: 'who and where, then each step with its capability' },
  module: { dir: 'docs/modules', branch: 'docs', todo: 'its capability table and ids, and its place in the overview' },
  customer: { dir: 'docs/customers', branch: 'docs', todo: 'its row in docs/customers.md, with a CU id, then each section' },
};
const CHOICES = [['changes', 'changes to documents we already have'], ['spec', 'a new spec'], ['journey', 'a new journey'], ['module', 'a new module'], ['customer', 'a new customer']];
async function choose() {
  if (YES || !process.stdin.isTTY) return 'changes';
  say('What are you starting?');
  CHOICES.forEach(([, label], i) => say(`  ${i + 1}  ${label}`));
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  const a = await new Promise((res) => rl.question('Number [1]: ', res));
  rl.close();
  const n = +(a.trim() || '1');
  if (!CHOICES[n - 1]) stop('Not started: say a number from the list.');
  return CHOICES[n - 1][0];
}

async function begin() {
  if (plain[1] === 'meeting') { plain.splice(1, 1); return word.meeting(); }
  const named = KINDS[plain[1]] ? plain[1] : null;
  const topic = named ? plain[2] : plain[1];
  if (!topic) stop(`Say what you are starting: dibon ${plain[0]} "Roan Capital meeting, 22 October", or dibon new spec "Loan top-up".`);
  const kind = named || (flag('--row') ? 'changes' : await choose());
  // Already started? Offer to go back to it rather than start it twice.
  const same = started().find((s) => s.branch.endsWith(`-${slug(topic)}`));
  if (same) {
    say(`You started that already: ${same.branch}.`);
    if (await ask('Resume it instead?')) { plain.splice(1, plain.length - 1, same.branch); return word.resume(); }
  }
  // Unsaved edits on another piece of work are parked with it (FS-889);
  // on main they stop the start, since main is no one's work.
  const dirty = unsaved().filter((u) => u.code !== '??');
  if (dirty.length && onMain()) stop('You have unsaved edits on main. Save or discard them first, so this work starts clean.');
  const b = flag('--kind') || (KINDS[kind] ? KINDS[kind].branch : 'docs');
  if (!['docs', 'spec', 'code', 'fix', 'tool'].includes(b)) stop('--kind is docs, spec, code, fix or tool.');
  let base = 'main';
  if (hasRemote()) { git(['fetch', '--quiet', 'origin']); base = 'origin/main'; }
  const row = flag('--row');
  if (row && !/^FS-\d{3,4}$/.test(row)) stop('--row is an FS id: --row FS-826.');
  const file = KINDS[kind] ? `${KINDS[kind].dir}/${slug(topic)}.md` : null;
  if (file && fs.existsSync(path.join(ROOT, file))) stop(`${file} already exists: dibon start "${topic}" changes it instead.`);
  const name = `${b}/${row || 'FS-NEW'}-${slug(topic)}`;
  const what = KINDS[kind] ? `a new ${kind}, "${topic}"` : `"${topic}"`;
  if (!await ask(`Start ${what} on a new branch from the repository${row ? `, for ${row}` : ', with a new register row'}?`)) return say('Not started.');
  tooMany();
  const from = branch();
  if (!onMain() && park(from)) say(`Your unsaved edits on ${from} are parked; they come back when you resume it.`);
  git(['switch', '-c', name, base]);
  let id = row;
  if (!id) {
    id = newRow(KINDS[kind] ? `New ${kind}: ${topic}` : topic);
    git(['branch', '-m', name.replace('FS-NEW', id)]);
  }
  if (!file) return say(`Started on ${branch()}, for ${id}. Make your changes, then: dibon save, dibon upload, and dibon share when it is ready for the team.`);
  const listed = makeDoc(kind, topic, id, file);
  say(`Started on ${branch()}, for ${id}. Made ${file} from its template${listed ? `, listed in ${listed}` : ''}.`);
  say(`Still yours to write: ${KINDS[kind].todo}. dibon check says what is missing; dibon save once it passes.`);
}

// A document from its kind's template, its front matter filled; the index
// row added where the check needs one. Returns the index it was listed in.
function makeDoc(kind, topic, id, file) {
  const s = slug(topic);
  let t = read(`${KINDS[kind].dir}/_template.md`);
  const set = (key, value) => { t = t.replace(new RegExp(`^${key}:.*$`, 'm'), `${key}: ${value}`); };
  set('review_ids', `[${id}]`);
  set('last_reviewed', today());
  set('released', 'unreleased');
  let listed = null;
  if (kind === 'spec') {
    const type = flag('--type') === 'component' ? 'component' : 'build';
    set('id', s); set('name', `${topic} — ${type} specification`); set('type', type); set('owner', 'Solution architect');
    t = t.replace(/^# .*$/m, `# ${topic} — ${type} specification`);
    const idx = read('docs/specs/README.md').split('\n');
    const head = idx.findIndex((l) => l.startsWith('| Spec | Type |'));
    let at = head + 2;
    while (idx[at] && idx[at].startsWith('| [')) at++;
    idx.splice(at, 0, `| [${s}](${s}.md) | ${type === 'build' ? 'Build' : 'Component'} | ${topic}: to write | — | R1 |`);
    write('docs/specs/README.md', `${idx.join('\n')}`);
    listed = 'docs/specs/README.md';
  } else if (kind === 'journey') {
    const idx = read('docs/journeys/README.md').split('\n');
    const rows = idx.map((l, i) => ({ i, m: l.match(/^\| JN-(\d{2}) \|/) })).filter((x) => x.m);
    const n = String(Math.max(...rows.map((x) => +x.m[1])) + 1).padStart(2, '0');
    set('id', `jn-${n}-${s}`); set('name', `JN-${n} · ${topic}`);
    t = t.replace(/^# .*$/m, `# JN-${n} · ${topic}`);
    const last = rows.reduce((a, x) => (+x.m[1] > +a.m[1] ? x : a));
    idx.splice(last.i + 1, 0, `| JN-${n} | ${topic} | R1 | [${s}.md](${s}.md) |`);
    write('docs/journeys/README.md', idx.join('\n'));
    listed = 'docs/journeys/README.md';
  } else if (kind === 'module') {
    set('id', s); set('name', topic);
    t = t.replace(/^# .*$/m, `# ${topic}`);
  } else if (kind === 'customer') {
    set('id', s); set('name', `${topic} — delivery map`);
    t = t.replace(/^# .*$/m, `# ${topic} · delivery map`);
  }
  write(file, t);
  return listed;
}

// ── resume (FS-889) ───────────────────────────────────────────────────────
// What I have started and not yet seen merged: my branches with saves of
// their own, the one I am on, and any with parked edits. Claude's branches
// (claude/…) are Claude's, and a teammate's are theirs (FS-886): not listed.
const PARK = (b) => `dibon: parked on ${b}`;
function parkedOf(b) {
  const lines = git(['stash', 'list', '--format=%gd %s'], { ok: true }).split('\n').filter(Boolean);
  const hit = lines.find((l) => l.endsWith(PARK(b)));
  return hit ? hit.split(' ')[0] : null;
}
// FS-907: started('claude') is my own Claude's work instead: its branches
// claude/<my handle>/…, and those from before handles (claude/FS-…), shown
// to me but not resumed by me, since they are its work (FS-886).
const myClaude = () => (git(['config', '--get', 'dibon.claude'], { ok: true }).match(/<claude-([^@>]+)@/) || [])[1] || null;
function started(of = 'me') {
  const base = hasRemote() ? 'origin/main' : 'main';
  const here = branch();
  const refs = git(['for-each-ref', 'refs/heads', '--format=%(refname:short)|%(committerdate:relative)'], { ok: true }).split('\n').filter(Boolean);
  const handle = myClaude();
  const out = [];
  for (const r of refs) {
    const [b, when] = r.split('|');
    if (['main', 'master'].includes(b)) continue;
    const claudes = handle && (b.startsWith(`claude/${handle}/`) || /^claude\/FS-\d{3,4}/.test(b));
    if (of === 'me' ? b.startsWith('claude/') : !claudes) continue;
    const ahead = +git(['rev-list', '--count', `${base}..${b}`], { ok: true }) || 0;
    const parked = parkedOf(b);
    if (!ahead && b !== here && !parked) continue;
    const id = (b.match(/FS-\d{3,4}/) || [])[0] || null;
    // The words the person typed, from the branch: a row may be unsaved,
    // or parked, and so not in this copy's register.
    const words = b.split('/').pop().replace(/^FS-\d{3,4}(?:-\d{3,4})?-/, '').replace(/-/g, ' ');
    const title = words.charAt(0).toUpperCase() + words.slice(1);
    const remote = git(['rev-parse', '--verify', '--quiet', `refs/remotes/origin/${b}`], { ok: true });
    const tip = git(['rev-parse', b], { ok: true });
    const up = !remote ? 'not uploaded' : remote === tip ? 'uploaded' : 'saved since upload';
    let state = ahead ? `${ahead} save${ahead === 1 ? '' : 's'}, last ${when}, ${up}` : 'nothing saved yet';
    if (b === here) { const u = unsaved().filter((x) => x.code !== '??').length; if (u) state += `; here now, ${u} file${u === 1 ? '' : 's'} unsaved`; else state += '; here now'; }
    if (parked) state += '; edits parked';
    out.push({ branch: b, id, title, state, here: b === here });
  }
  return out.sort((a, c) => (a.id || '~').localeCompare(c.id || '~', undefined, { numeric: true }));
}
// This branch's unsaved edits put aside with it: tracked changes, and new
// documents (.md) not yet saved. Other untracked files stay where they are,
// for they may be files kept out of git on purpose.
function park(b) {
  const tracked = git(['diff', '--name-only', 'HEAD'], { ok: true }).split('\n').filter(Boolean);
  const fresh = git(['ls-files', '--others', '--exclude-standard'], { ok: true }).split('\n').filter((f) => f.endsWith('.md'));
  const files = [...tracked, ...fresh];
  if (!files.length) return false;
  git(['stash', 'push', '--include-untracked', '-m', PARK(b), '--', ...files]);
  return true;
}
function unpark(b) {
  const ref = parkedOf(b);
  if (!ref) return false;
  const r = git(['stash', 'pop', ref], { ok: true, full: true });
  if (r.status !== 0) stop(`On ${b}, but its parked edits could not come back cleanly; nothing is lost: they are kept as "${PARK(b)}". Ask for help to bring them back.`);
  return true;
}

// ── join and leave (FS-892) ───────────────────────────────────────────────
// Me, by the name the team table knows (my git name's first word); my
// handle, for my branches' names.
function myName() {
  const n = git(['config', '--get', 'user.name'], { ok: true }).split(' ')[0];
  if (!n || !require('./register').team(ROOT).has(n)) stop(`Your name${n ? `, "${n}",` : ''} is not on the team table in ways-of-working §1: ask for your row there, or set git's user.name to the name it gives you.`);
  return n;
}
const handleOf = (name) => (require('./register').team(ROOT).get(name) || {}).handle || slug(name);
// A row's With set, in whichever register file holds it.
function setWith(id, names) {
  const row = require('./register').rows(ROOT).find((r) => r.id === id);
  const c = row.text.split('|').slice(1, -1).map((s) => s.trim());
  c[5] = names.join(', ');
  write(row.file, read(row.file).replace(row.text, `| ${c.join(' | ')} |`));
}
// FS-891: a note, never a stop, at three things started at once.
const WIP = 3;
function tooMany() {
  const n = started().length;
  if (n >= WIP) say(`Note: you have ${n} things started already. Finishing one first keeps work moving (ways-of-working §5): dibon resume lists them.`);
}

// ── the document register: a new row ─────────────────────────────────────
// By the register's columns (tools/docregister.js, FS-857); the
// customer's own table of documents, on its delivery map, follows.
function registerRow(o, customer) {
  const reg = require('./docregister');
  const t = read('docs/governance/document-register.md');
  const ids = reg.parse(t).rows.map((r) => +r.id.slice(3));
  const id = `DR-${String(Math.max(...ids) + 1).padStart(3, '0')}`;
  // FS-1226: after the last DR row, inside the register's table; the end of
  // the file is below the numbered documents and would render as their table.
  const lines = t.split('\n');
  const last = lines.reduce((a, l, i) => (/^\| DR-\d{3} \|/.test(l) ? i : a), -1);
  lines.splice(last + 1, 0, reg.row({ ...o, id }));
  write('docs/governance/document-register.md', lines.join('\n'));
  if (customer && fs.existsSync(path.join(ROOT, 'docs', 'customers', `${customer}.md`))) reg.refresh(ROOT, customer);
  return id;
}

// FS-862: a fuller commit message for save and release: the subject the
// word builds, then a body from --body-file (the why, and any trailer such
// as Co-Authored-By), as the conventions ask (ways-of-working §6).
function message(subject) {
  const f = flag('--body-file');
  if (!f) return ['-m', subject];
  if (!fs.existsSync(f)) stop(`No file at ${f}: --body-file names the message's body.`);
  const body = fs.readFileSync(f, 'utf8').replace(/\r\n/g, '\n').trim();
  return body ? ['-m', subject, '-m', body] : ['-m', subject];
}

// ── the words ─────────────────────────────────────────────────────────────
const word = {
  async help() {
    const w = plain[1];
    if (w) {
      const d = WORDS.find((x) => x[0] === w);
      if (!d) stop(`No word "${w}". dibon help lists them.`);
      say(`${d[0]}: ${d[1]}`);
      for (const e of d[2]) say(`  ${e}`);
      return;
    }
    say('The team\'s words (docs/service-management/the-words.md):');
    for (const [w2, what] of WORDS) say(`  ${w2.padEnd(9)} ${what}`);
    say('Three rules: download first; a stop protects you; nothing is guessed, so say what you mean.');
  },

  async role() {
    const r = plain[1];
    if (!r) stop('Say your role: dibon role "Project manager".');
    git(['config', 'dibon.role', r]);
    say(`Your role is "${r}". It goes beside your name in your notes and records, where the team table has none for you.`);
  },

  // FS-905: whose Claude made a commit. Each person's Claude commits as
  // "Claude for <name> <claude-<handle>@noreply.dibon.co.ke>", from the
  // person's handle in the team table: never one identity for everyone's
  // Claude, nor the person's own. Claude reads it from dibon.claude.
  async claude() {
    const handle = plain[1];
    const now = git(['config', '--get', 'dibon.claude'], { ok: true });
    if (!handle) {
      if (now) return say(`Your Claude commits as: ${now}.`);
      stop('Tell me your handle once, as the team table in ways-of-working §1 lists it: dibon claude eric.');
    }
    const found = [...require('./register').team(ROOT)].find(([, m]) => m.handle === handle);
    if (!found) stop(`No one on the team has the handle "${handle}": the team table in ways-of-working §1 lists each person's.`);
    const id = `Claude for ${found[0]} <claude-${handle}@noreply.dibon.co.ke>`;
    if (!await ask(`Your Claude will commit as ${id}. Set it?`)) return say('Not set.');
    git(['config', 'dibon.claude', id]);
    say(`Set: your Claude commits as ${id}. Its branches are claude/${handle}/…`);
  },

  async download() {
    const dirty = unsaved().filter((u) => u.code !== '??');
    if (dirty.length) stop(`You have unsaved edits (${dirty.map((u) => u.file).join(', ')}). Save them (dibon save) or discard them (dibon discard <file>) first.`);
    if (!hasRemote()) stop('There is no repository to download from.');
    git(['fetch', '--quiet', 'origin']);
    require('./board').remember(ROOT); // FS-891: the board's In review
    const behind = +git(['rev-list', '--count', 'HEAD..origin/main']);
    if (!behind) { say('Your copy is up to date: nothing new from the team.'); return; }
    const files = git(['diff', '--name-only', 'HEAD...origin/main']).split('\n').filter(Boolean);
    const base = git(['merge-base', 'HEAD', 'origin/main']);
    const mine = git(['rev-parse', 'HEAD']);
    const r = git(['rebase', 'origin/main'], { ok: true, full: true });
    if (r.status !== 0) {
      git(['rebase', '--abort'], { ok: true });
      stop('Your work and a teammate\'s change touch the same lines. Nothing is lost: your copy is as it was. Ask for help (Claude, or an engineer) to bring the two together.');
    }
    say(`Your copy is up to date: ${behind} change${behind === 1 ? '' : 's'} from the team, in ${files.length} file${files.length === 1 ? '' : 's'}:`);
    for (const f of files.slice(0, 10)) say(`  ${f}`);
    // FS-890: the register's rows brought together, generated sections
    // made again, and saved as one change of mine.
    if (onMain()) return;
    const { renamed, said } = bringTogether(base, mine);
    const regen = regenerate();
    for (const [a, z] of renamed) say(`${a} was taken on main meanwhile: your row is now ${z}, and your branch says so.`);
    for (const s of said) say(`Brought together: ${s}.`);
    if (regen) say(`Generated sections made again in ${regen} document${regen === 1 ? '' : 's'}.`);
    if (renamed.length || said.length || regen) {
      git(['add', '-u']);
      const c = git(['commit', '-q', '-m', `${rowOfBranch() || renamed[0][1]}: brought together after download`], { ok: true, full: true });
      say(c.status === 0 ? `Saved on ${branch()}.` : `Left unsaved, for you to look at: ${(c.stderr || c.stdout).trim().split('\n')[0]}. dibon check says what is wrong; dibon save when it passes.`);
    }
  },

  // FS-888: start and new are one word. Naming a kind (spec, journey,
  // module, customer) also makes the document from its template; meeting
  // is the meeting word. A title alone asks what is being started, once.
  async start() { return begin(); },
  async new() { return begin(); },

  // FS-889: back to something started. Alone, lists them; with a number,
  // a row or a word, goes there, parking this branch's unsaved edits and
  // bringing back that branch's.
  // The same word as resume, at the owner's asking.
  async continue() { return word.resume(); },

  // FS-892: take part in a row, rather than take it. Adds my name to its
  // With (the lead stays first) and starts my own branch for it.
  async join() {
    const id = (plain[1] || '').toUpperCase();
    if (!/^FS-\d{3,4}$/.test(id)) stop('Say which row: dibon join FS-826.');
    const row = require('./register').rows(ROOT).find((r) => r.id === id);
    if (!row) stop(`${id} is not in your copy's register: dibon download first.`);
    if (row.status !== 'OPEN') stop(`${id} is ${row.status.toLowerCase()}: reopen it before joining.`);
    const me = myName();
    const on = row.with.split(/\s*,\s*/);
    if (on.includes(me)) {
      const mine = started().find((s) => s.id === id);
      return say(`You are on ${id} already${mine ? `: dibon resume ${id} takes you to your branch` : ''}.`);
    }
    if (!await ask(`Join ${id}, "${row.point.slice(0, 80)}", led by ${on[0]}? It starts your own branch for it.`)) return say('Not joined.');
    tooMany();
    const from = branch();
    if (!onMain() && park(from)) say(`Your unsaved edits on ${from} are parked; they come back when you resume it.`);
    let base = 'main';
    if (hasRemote()) { git(['fetch', '--quiet', 'origin']); base = 'origin/main'; }
    const name = `docs/${id}-${handleOf(me)}-${slug(row.point).split('-').slice(0, 4).join('-')}`;
    git(['switch', '-c', name, base]);
    setWith(id, [...on, me]);
    say(`Joined ${id}: ${on[0]} leads, and you are on it too. Your branch: ${name}. Save and upload as usual; the board shows you on it once your save is merged.`);
  },

  // FS-892: step off a row. The next name leads; the last one hands it on.
  async leave() {
    const id = (plain[1] || '').toUpperCase();
    if (!/^FS-\d{3,4}$/.test(id)) stop('Say which row: dibon leave FS-826.');
    if (onMain()) stop(`Leave from your work on ${id}: dibon resume ${id}, then dibon leave ${id}.`);
    const row = require('./register').rows(ROOT).find((r) => r.id === id);
    if (!row) stop(`${id} is not in your copy's register.`);
    const me = myName();
    const on = row.with.split(/\s*,\s*/);
    if (!on.includes(me)) stop(`You are not on ${id}: it is with ${row.with}.`);
    const rest = on.filter((n) => n !== me);
    const to = flag('--to');
    if (!rest.length && !to) stop(`You are the only one on ${id}: say who takes it, dibon leave ${id} --to Betty.`);
    if (to && !require('./register').team(ROOT).has(to)) stop(`${to} is not on the team table (ways-of-working §1).`);
    const next = rest.length ? rest : [to];
    if (!await ask(`Leave ${id}? ${next[0]} ${on[0] === me ? 'leads it from now' : 'still leads it'}.`)) return say('Still on it.');
    setWith(id, next);
    say(`Left ${id}: ${next.join(', ')} ${next.length === 1 ? 'has' : 'have'} it, ${next[0]} leading. Save it: dibon save "Left ${id}". Your branch stays yours.`);
  },

  async resume() {
    const list = started();
    const theirs = started('claude');
    const pick = plain.slice(1).join(' ');
    const line = (s, n) => `${s.here ? '*' : ' '} ${n}  ${s.id || '      '}  ${s.title.padEnd(34).slice(0, 34)}  ${s.state}`;
    if (!pick) {
      if (!list.length) say('Nothing of yours started that is not yet merged. dibon new "…" begins something.');
      else {
        say(`You have ${list.length} thing${list.length === 1 ? '' : 's'} started:`);
        list.forEach((s, i) => say(line(s, i + 1)));
        say('Say: dibon resume 1, or its row (dibon resume FS-890), or a word from it.');
      }
      // FS-907: my Claude's work, to see, not to resume: it is Claude's.
      if (theirs.length) {
        say(`Your Claude's, waiting for you (${theirs.length}):`);
        theirs.forEach((s) => say(line(s, '-')));
        say('It is Claude\'s work: ask Claude to go on with it, or to upload, merge and push it.');
      }
      return;
    }
    const claudes = theirs.filter((s) => s.branch === pick || s.id === pick.toUpperCase() || s.branch.includes(slug(pick)));
    if (claudes.length && !list.some((s) => s.branch === pick || s.id === pick.toUpperCase() || s.branch.includes(slug(pick)))) {
      stop(`That is your Claude's work (${claudes.map((s) => s.branch).join(', ')}): ask Claude to go on with it. It is not yours to resume.`);
    }
    let found = list.filter((s) => s.branch === pick); // a branch named in full
    if (found.length) { /* that one */ } else if (/^\d+$/.test(pick)) found = list[+pick - 1] ? [list[+pick - 1]] : [];
    else if (/^FS-\d{3,4}$/i.test(pick)) found = list.filter((s) => s.id === pick.toUpperCase());
    else found = list.filter((s) => s.branch.includes(slug(pick)));
    if (!found.length) stop(`Nothing started matches "${pick}". dibon resume lists what you have started.`);
    if (found.length > 1) stop(`"${pick}" matches ${found.length}: ${found.map((s) => s.branch).join(', ')}. Say which by its number or row.`);
    const to = found[0];
    if (to.here) return say(`You are already on ${to.branch}.`);
    const from = branch();
    const parked = park(from);
    git(['switch', to.branch]);
    const back = unpark(to.branch);
    say(`On ${to.branch}${to.id ? `, for ${to.id}` : ''}.${parked ? ` Your unsaved edits on ${from} are parked; they come back when you resume it.` : ''}${back ? ' Your parked edits here are back.' : ''}`);
  },

  async note() {
    const text = plain[1];
    if (!text) stop('Say what changed: dibon note "Two open answers settled" --for roan-capital.');
    const forWhom = flag('--for') || 'team';
    if (forWhom !== 'team' && forWhom !== 'everyone') party(forWhom);
    const kind = flag('--kind') || 'minor';
    if (!['major', 'minor', 'patch'].includes(kind)) stop('--kind is major, minor or patch.');
    const rows = flag('--rows') || rowOfBranch();
    if (!rows) stop('Which register row? Start your work with dibon start, or say --rows FS-123.');
    if (forWhom !== 'team' && /\b[A-Z]{2,3}-\d{2,3}\b/.test(text)) stop('This note is read outside Dibon, so it carries no register ids. Say it in plain words; the ids go in --rows.');
    let file = `changes/${today()}-${slug(text)}.md`;
    for (let n = 2; fs.existsSync(path.join(ROOT, file)); n++) file = `changes/${today()}-${slug(text)}-${n}.md`;
    write(file, `---\nkind: ${kind}\nfor: ${forWhom}\nrows: [${rows}]\nby: ${signer()}\n---\n${text}\n`);
    say(`Noted for ${forWhom}, ${kind} (${file}). It goes out with the next release; dibon save keeps it with your work.`);
  },

  async meeting() {
    const [, id, date] = plain;
    if (!id || !/^\d{4}-\d{2}-\d{2}$/.test(date || '')) stop('Say the customer and the date: dibon meeting roan-capital 2026-10-22.');
    const who = party(id);
    const dir = `clients/${id}/meeting-${date}`;
    if (fs.existsSync(path.join(ROOT, dir, 'record.md'))) stop(`A record for ${date} already exists: ${dir}/record.md.`);
    const row = rowOfBranch();
    if (!row) stop('Start the work first (dibon start "…"), so the meeting has its register row.');
    fs.mkdirSync(path.join(ROOT, dir), { recursive: true });
    // FS-1229: one shape for every meeting record. Raw notes and any note-taker's
    // transcript stay in this folder and are never sent; this record is written
    // from them, and a summary for the customer, if one goes, is a document of its own.
    fs.writeFileSync(path.join(ROOT, dir, 'record.md'), `# ${who} · meeting · ${date} · record\n\nInternal (${row}). Not in git: it holds ${who}'s answers. Roles, never names. Written from the raw notes in this folder, which stay here and are never sent.\n\n**Who was there:** for ${who}, (roles); for Dibon, (roles).\n**Notes:** taken by (role). A note-taker used: no / yes, everyone told at the start and agreed (LQ-57).\n\n## Decided\n\n1. \n\n## Actions\n\n| # | Action | Owner (role) | By |\n|---|---|---|---|\n| 1 | | | |\n\n## Asked and answered\n\n| Q | Asked | Where it lands | Answer | Owner | By |\n|---|---|---|---|---|---|\n| 1 | | | | | |\n\n## Shown or sent\n\nEach with its number and a row in the distribution log (design-system §7).\n\n**Afterwards:** each answer with dibon answered; documents with dibon received; a note for ${who} with dibon note. A summary for ${who}, if one goes, is a document of its own, \"shared\", never these notes.\n`);
    const dr = registerRow({ party: who, title: `Meeting record (${date})`, summary: `What was said and agreed at the meeting of ${date}, kept for us`, kind: 'Working', version: '—', status: 'internal', date, from: 'Dibon', where: `\`${dir}/\``, print: '—', rows: row }, id);
    say(`Meeting record opened: ${dir}/record.md (outside git), registered as ${dr}.`);
  },

  async answered() {
    const [, id, n, answer] = plain;
    if (!id || !/^\d+$/.test(n || '') || !answer) stop('Say the customer, the open answer\'s number and the answer: dibon answered roan-capital 24 "…".');
    party(id);
    const rel = `docs/customers/${id}.md`;
    const t = read(rel);
    const s4 = t.indexOf('\n## 4 · ');
    const s5 = t.indexOf('\n## 5 · ');
    const four = t.slice(s4, s5);
    const lines = four.split('\n');
    const at = lines.findIndex((l) => l.startsWith(`| ${n} |`));
    const answeredAt = lines.findIndex((l) => l === '### Answered');
    if (at < 0) stop(`Open answer ${n} is not in ${rel} §4.`);
    if (at > answeredAt) stop(`Open answer ${n} is already answered.`);
    const cells = lines[at].split(' | ');
    const status = `Answered (${today()}): ${answer.replace(/\|/g, '/')}${rowOfBranch() ? ` (${rowOfBranch()})` : ''}`;
    if (!await ask(`Move open answer ${n} to Answered: "${answer}"?`)) return say('Not moved.');
    const moved = `${cells.slice(0, -1).join(' | ')} | ${status} |`;
    lines.splice(at, 1);
    const tableEnd = (() => { let i = lines.indexOf('### Answered') + 1; while (i < lines.length && !lines[i].startsWith('|')) i++; while (i < lines.length && lines[i].startsWith('|')) i++; return i; })();
    lines.splice(tableEnd, 0, moved);
    let out = t.slice(0, s4) + lines.join('\n') + t.slice(s5);
    out = out.replace(/^last_reviewed: .*$/m, `last_reviewed: ${today()}`);
    write(rel, out);
    say(`Open answer ${n} is answered. Consider a note for the customer: dibon note "…" --for ${id}.`);
  },

  async received() {
    const file = plain[1];
    const from = flag('--from');
    if (!file || !from) stop('Say the file and who sent it: dibon received "<file>" --from roan-capital.');
    if (!fs.existsSync(file)) stop(`No file at ${file}.`);
    const who = party(from);
    const row = rowOfBranch();
    if (!row) stop('Start the work first (dibon start "…"), so the document has its register row.');
    const { sha256, add } = require('./originals');
    const print = sha256(file).slice(0, 12);
    const known = read('docs/governance/document-register.md').split('\n').find((l) => l.includes(`\`${print}\``));
    if (known) stop(`Already kept: ${known.split(' | ')[0].slice(2)} has the same fingerprint. Nothing to do.`);
    const title = flag('--title') || path.basename(file).replace(/\.[^.]+$/, '');
    if (!await ask(`Keep "${path.basename(file)}" from ${who} as an original (moved into clients/${from}/originals/, read-only), and register it?`)) return say('Not kept.');
    const e = add(path.join(ROOT, 'clients', from), file, { from: who, received: flag('--date') || today() });
    const summary = flag('--summary') || 'To confirm: what it is, and why we hold it';
    const dr = registerRow({ party: who, title, summary, kind: 'Original', version: '—', status: 'kept', date: e.received, from: who, where: `\`clients/${from}/originals/\``, print: `\`${e.sha256.slice(0, 12)}\``, rows: row }, from);
    say(`Kept as an original, read-only (fingerprint ${e.sha256.slice(0, 12)}), registered as ${dr}. Nothing from the file goes into git.`);
  },

  async check() {
    const f = checks();
    if (!f.length) return say('All checks pass.');
    explain(f);
    process.exitCode = 1;
  },

  async save() {
    if (onMain()) stop('You are on main, which nobody saves to directly. Start your work first: dibon start "…".');
    let arg = plain[1];
    let only = null;
    if (arg) {
      const abs = path.resolve(arg);
      const inRepo = abs.startsWith(path.resolve(ROOT) + path.sep);
      if (fs.existsSync(abs) && !inRepo) stop(`"${arg}" is a document from outside, not a change to the documentation. Did you mean: dibon received "${arg}" --from <customer>?`);
      if (fs.existsSync(abs) && inRepo) { only = path.relative(ROOT, abs).split(path.sep).join('/'); arg = plain[2]; }
    }
    // FS-866: a row closed or reopened moves to its file first, and the
    // register's files are saved together, so no row is ever left behind.
    const moved = require('./register').tidy(ROOT);
    if (moved.length) say(`The register tidied: ${moved.length} row${moved.length === 1 ? '' : 's'} moved (${moved.join('; ')}).`);
    const reg = (f) => f === 'REVIEW.md' || /^review\//.test(f);
    const changed = unsaved().filter((u) => !only || u.file === only || (reg(only) && reg(u.file)));
    if (!changed.length) stop(only ? `${only} has no unsaved changes.` : 'Nothing to save: no changes since your last save.');
    say('To save:');
    for (const u of changed) say(`  ${u.code.includes('?') || u.code.includes('A') ? 'new     ' : u.code.includes('D') ? 'removed ' : 'changed '} ${u.file}`);
    if (!arg) stop('What did you change? Say it: dibon save "Open answer 26: two administrators".');
    // FS-890: warnings, never a stop: someone else changing the same file,
    // and a paragraph rewrapped for a word.
    const touched = [...new Set([...changed.map((u) => u.file), ...(hasRemote() ? git(['diff', '--name-only', 'origin/main...HEAD'], { ok: true }).split('\n').filter(Boolean) : [])])];
    for (const o of alsoElsewhere(touched)) say(`Note: ${o.files.join(', ')} ${o.files.length === 1 ? 'is' : 'are'} also being changed on ${o.ref} (${o.who}). Talk before you both change the same lines.`);
    for (const w of rewrapped(changed.map((u) => u.file))) say(`Note: in ${w.file}, ${w.removed} lines changed for ${w.words} word${w.words === 1 ? '' : 's'}: a paragraph rewrapped? Rewrap only the lines you change (ways-of-working §6).`);
    // FS-922: what save does for you before the checks: the routine front
    // matter of each document whose content you changed, and the
    // generated sections made again.
    const row = rowOfBranch();
    const stamped = frontMatterFor(changed.map((u) => u.file), row);
    if (stamped.length) say(`Front matter kept current (today's date${row ? `, and ${row}` : ''}) in: ${stamped.join(', ')}.`);
    const regen = regenerate();
    if (regen) say(`Generated sections made again in ${regen} document${regen === 1 ? '' : 's'}.`);
    const failures = checks();
    if (failures.length) { explain(failures); process.exitCode = 1; return; }
    const subject = /^FS-\d{3,4}/.test(arg) ? arg : `${row || 'FS-???'}: ${arg}`;
    if (!/^FS-\d{3,4}/.test(subject)) stop('Which register row? Your branch has none: start with dibon start, or begin the description with FS-123.');
    if (!await ask(`Save ${changed.length} file${changed.length === 1 ? '' : 's'} as "${subject}"?`)) return say('Not saved.');
    if (only) git(['add', '--', ...changed.map((u) => u.file)]); else git(['add', '-A']);
    const r = git(['commit', '-q', ...message(subject)], { ok: true, full: true });
    if (r.status !== 0) stop(`Not saved: ${(r.stderr || r.stdout).trim()}`);
    say(`Saved on ${branch()}: "${subject}". When the work is done: dibon upload.`);
    if (only && unsaved().some((u) => u.code !== '??')) say('Other files still have unsaved changes, the generated sections among them perhaps: save them too when they are ready.');
    // FS-922: the reader rebuilt, here when the commit hook is not on.
    if (git(['config', '--get', 'core.hooksPath'], { ok: true }) !== '.githooks') {
      const s = spawnSync(process.execPath, [path.join(ROOT, 'tools', 'site.js'), '--reader'], { cwd: ROOT, encoding: 'utf8' });
      say(s.status === 0 ? 'The reader is rebuilt (build/site/).' : 'The reader could not be rebuilt: node tools/site.js says why.');
    }
    // FS-922: a reminder, never a note written for you.
    if (row && !hasNote(row) && branchTouched().some((f) => /^docs\/.*\.md$/.test(f))) say(`No change note for ${row} yet. If it is worth telling: dibon note "…" --for team (or everyone, or a customer).`);
  },

  async undo() {
    const pushed = hasRemote() && git(['branch', '-r', '--contains', 'HEAD'], { ok: true }) !== '';
    const last = git(['log', '-1', '--format=%s']);
    if (!pushed) {
      if (onMain()) stop('Nothing of yours to undo on main.');
      if (!await ask(`Undo your last save, "${last}"? Your edits stay in the files.`)) return say('Nothing undone.');
      git(['reset', '--soft', 'HEAD~1']);
      say('Your last save is undone; the edits are still in your files.');
    } else {
      if (!await ask(`"${last}" is already uploaded, so it is not rewritten. Make a correcting change that reverses it?`)) return say('Nothing undone.');
      git(['revert', '--no-edit', 'HEAD']);
      say('A correcting change reverses it. Upload it when ready: dibon upload.');
    }
  },

  async discard() {
    const file = plain[1];
    if (!file) stop('Say which file: dibon discard docs/customers/roan-capital.md.');
    const rel = path.relative(ROOT, path.resolve(file)).split(path.sep).join('/');
    const u = unsaved().find((x) => x.file === rel);
    if (!u) stop(`${rel} has no unsaved changes.`);
    if (u.code === '??') {
      if (!await ask(`${rel} is new and unsaved. Delete it?`)) return say('Kept.');
      fs.unlinkSync(path.join(ROOT, rel));
      return say(`${rel} deleted.`);
    }
    const diff = git(['diff', '--', rel]).split('\n').filter((l) => /^[-+][^-+]/.test(l));
    say(`These ${diff.length} lines would be lost:`);
    for (const l of diff.slice(0, 15)) say(`  ${l.slice(0, 110)}`);
    if (!await ask(`Discard your unsaved changes to ${rel}?`)) return say('Kept.');
    git(['restore', '--', rel]);
    say(`${rel} is back as it was at your last save.`);
  },

  // FS-881: upload puts my branch on the repository, still mine; share puts
  // it before the team for review. Release is the owner's, to the public.
  async upload() {
    if (onMain()) stop('You are on main. Start your work on a branch first: dibon start "…".');
    if (unsaved().filter((u) => u.code !== '??').length) stop('You have unsaved edits. Save them first: dibon save "…".');
    if (!hasRemote()) stop('There is no repository to upload to.');
    if (!await ask(`Upload ${branch()} to the repository (still yours, not yet for review)?`)) return say('Not uploaded.');
    pushBranch();
    say(`Uploaded: ${branch()} is on the repository, still yours. When it is ready for the team: dibon share.`);
  },

  async share() {
    if (onMain()) stop('You are on main. Start your work on a branch first: dibon start "…".');
    if (unsaved().filter((u) => u.code !== '??').length) stop('You have unsaved edits. Save them first: dibon save "…".');
    const failures = checks();
    if (failures.length) { explain(failures); process.exitCode = 1; return; }
    if (hasRemote()) git(['fetch', '--quiet', 'origin']);
    const base = hasRemote() ? 'origin/main' : 'main';
    const touched = git(['diff', '--name-only', `${base}...HEAD`]).split('\n');
    if (touched.some((f) => /^(tools|code)\//.test(f))) {
      say('tools/ or code/ changed, so the tests run too…');
      const t = spawnSync(process.execPath, ['--test', path.join(ROOT, 'tools', 'check.test.js')], { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
      const pass = (t.stdout.match(/^ℹ pass (\d+)/m) || [])[1];
      const failed = +((t.stdout.match(/^ℹ fail (\d+)/m) || [])[1] || 0);
      if (t.status !== 0 || failed) stop(`Not shared: ${failed} test${failed === 1 ? '' : 's'} failing. Run node --test tools/check.test.js to see them.`);
      say(`  ${pass} tests pass.`);
    }
    if (!hasRemote()) stop('There is no repository to share through.');
    if (!await ask(`Share ${branch()} with the team, for review?`)) return say('Not shared.');
    pushBranch();
    // A review opened for the team, or an open one marked ready.
    const open = spawnSync('gh', ['pr', 'create', '--fill', '--base', 'main'], { cwd: ROOT, encoding: 'utf8' });
    // FS-891: the board's In review, as GitHub has it now.
    require('./board').remember(ROOT);
    if (open.status === 0) return say(`Shared: the team is asked to review ${open.stdout.trim()}.`);
    const ready = spawnSync('gh', ['pr', 'ready'], { cwd: ROOT, encoding: 'utf8' });
    if (ready.status === 0) return say('Shared: your review is marked ready, and the team is asked.');
    say(`Uploaded, but no review could be opened from here. Open one for ${branch()} on the repository, or tell the owner it is ready to merge.`);
  },

  // FS-931: a session's two ends. Start: download, then the team's
  // handover and mine, my generated part made fresh, in one file to paste
  // into a new session or for my Claude to read. End: my generated part
  // made fresh, and what is left unsaved or not uploaded; my Claude then
  // writes where I left off, and my preferences, before I save.
  async session() {
    const step = plain[1];
    if (!['start', 'end'].includes(step)) stop('Say which end: dibon session start, or dibon session end.');
    const me = myName();
    const handle = handleOf(me);
    const file = `handoffs/${handle}.md`;
    if (step === 'start' && !onMain() && unsaved().filter((u) => u.code !== '??').length) say('Not downloading: you have unsaved edits. Save them, then dibon download.');
    else if (step === 'start' && hasRemote()) await word.download();
    personalHandover(me, handle);
    if (step === 'start') {
      const team = read('HANDOFF.md');
      const below = team.split('\n---\n').slice(1).join('\n---\n') || team;
      const out = path.join(ROOT, 'build', 'session', `${handle}.md`);
      fs.mkdirSync(path.dirname(out), { recursive: true });
      // FS-1053: the traps, which were the handoff's own section, come with it.
      const trapsFile = 'docs/service-management/traps.md';
      const traps = fs.existsSync(path.join(ROOT, trapsFile)) ? read(trapsFile).replace(/^---\n[\s\S]*?\n---\n/, '').trim() : '';
      fs.writeFileSync(out, `${below.trim()}\n\n---\n\n${traps ? `${traps}\n\n---\n\n` : ''}${read(file).trim()}\n`);
      say(`Your session, ${me}: the team's handover, the traps, then yours (${file}), together in build/session/${handle}.md.`);
      say('Paste it into a new session, or tell your Claude: read HANDOFF.md, docs/service-management/traps.md, then ' + file + '.');
      return word.status();
    }
    const u = unsaved().filter((x) => x.code !== '??' && x.file !== file);
    say(`Your handover is current where it is generated (${file}).`);
    say(`Now your Claude writes "Where I left off", and any new preferences, in it; then: dibon save "Session end".`);
    if (u.length) say(`Unsaved besides it: ${u.map((x) => x.file).join(', ')}.`);
    if (hasRemote() && !onMain() && !git(['branch', '-r', '--list', `origin/${branch()}`], { ok: true })) say('Not uploaded yet: dibon upload, when you want it off this computer.');
  },

  async status() {
    const rel = require('./release');
    say(`On ${branch()}${rowOfBranch() ? `, for ${rowOfBranch()}` : ''}. ${rel.line(rel.info(ROOT))}.`);
    const u = unsaved();
    say(u.length ? `Unsaved: ${u.map((x) => x.file).join(', ')}.` : 'Nothing unsaved.');
    if (hasRemote() && !onMain()) {
      const ahead = git(['rev-list', '--count', 'origin/main..HEAD'], { ok: true });
      const shared = git(['branch', '-r', '--list', `origin/${branch()}`], { ok: true });
      say(`${ahead || 0} save${ahead === '1' ? '' : 's'} on this branch; ${shared ? 'uploaded' : 'not uploaded yet'}.`);
    }
    const waiting = rel.notes(ROOT).filter((n) => !n.released.includes('docs'));
    say(`${waiting.length} change note${waiting.length === 1 ? '' : 's'} waiting for the next release.`);
    // FS-889: what else I have started, one line.
    const list = started();
    if (list.length > 1) say(`Started: ${list.map((s) => `${s.id || s.branch}${s.here ? ' (here)' : ''}`).join(', ')}. dibon resume goes back to one.`);
    const theirs = started('claude');
    if (theirs.length) say(`Your Claude has ${theirs.length} waiting for you: ${theirs.map((s) => s.id || s.branch).join(', ')}.`);
    // FS-890: a copy that has not heard from the repository for a day.
    const fetched = path.join(ROOT, '.git', 'FETCH_HEAD');
    if (hasRemote() && fs.existsSync(fetched)) {
      const days = Math.floor((Date.now() - fs.statSync(fetched).mtimeMs) / 86400000);
      if (days >= 1) say(`Last downloaded ${days} day${days === 1 ? '' : 's'} ago: dibon download first, so your work starts from the team's latest.`);
    }
  },

  // FS-853: the reader's History section, in a terminal.
  async history() {
    const file = (plain[1] || '').replace(/\\/g, '/').replace(/^\.\//, '');
    if (!file) stop('Say which document: dibon history docs/customers/roan-capital.md.');
    if (!fs.existsSync(path.join(ROOT, file))) stop(`No document at ${file}.`);
    const list = require('./release').histories(ROOT, [file]).get(file) || [];
    if (!list.length) return say(`${file} has no saved changes yet.`);
    let group;
    for (const c of list) {
      const g = c.release ? `Release ${c.release}:` : 'Not yet released:';
      if (g !== group) { say(g); group = g; }
      say(`  ${c.date}  ${c.subject}`);
    }
    if (unsaved().some((u) => u.file === file)) say('And unsaved edits, not in this list until saved.');
  },

  async release() {
    const series = plain[1];
    if (!series) stop('Say what to release: dibon release docs, or dibon release roan-capital.');
    if (!onMain()) stop('Releases are made on main, by the owner.');
    if (!await ask(`Releases are the owner's call (rules, Dibon 12). Release ${series} now?`)) return say('Not released.');
    const { release } = require('./cut');
    const r = release(series, { kind: flag('--kind') });
    say(`Released ${series} ${r.version} (${r.kind}): ${r.done.join(', ')}.`);
    if (!await ask(`Commit "Release ${r.tag}" and tag it?`)) return say(`Not committed: commit, then git tag -a ${r.tag}.`);
    // FS-877: only what git already tracks, which is all a release changes or
    // removes; never a file someone keeps in the folder but out of git.
    git(['add', '-u']);
    git(['commit', '-q', ...message(`Release ${r.tag}`)]);
    git(['tag', '-a', r.tag, '-m', `${series} ${r.version}`]);
    say(`Committed and tagged ${r.tag}. Push the commit and the tag when ready.`);
  },

  async practice() {
    const where = path.join(os.tmpdir(), `dibon-practice-${Date.now()}`);
    fs.mkdirSync(where, { recursive: true });
    const run = (a, cwd) => { const r = spawnSync('git', a, { cwd, encoding: 'utf8' }); if (r.status !== 0) stop(r.stderr.trim()); };
    run(['clone', '--quiet', '--bare', ROOT, path.join(where, 'shared.git')], where);
    run(['clone', '--quiet', path.join(where, 'shared.git'), path.join(where, 'work')], where);
    const me = git(['config', '--get', 'dibon.role'], { ok: true }) || 'Project manager';
    run(['config', 'dibon.role', me], path.join(where, 'work'));
    say(`A practice copy, with its own pretend repository: ${path.join(where, 'work')}`);
    say('Nothing you do there reaches the real documents. Go there and try, in order:');
    for (const s of ['dibon status', 'dibon download', 'dibon start "Practice: a meeting"', 'dibon new "Practice: a second thing"', 'dibon resume', 'dibon resume 1', 'dibon answered roan-capital 25 "No Airtel Money"', 'dibon note "Practice note" --for team', 'dibon save "Practice: answer 25"', 'dibon undo', 'dibon save "Practice: answer 25, again"', 'dibon upload', 'dibon share', 'dibon help']) say(`  ${s}`);
    say('Delete the folder when you are done.');
  },
};

// My branch to the repository, with lease: a download may have rebased it
// since it was last uploaded (ways-of-working §6); never main.
function pushBranch() {
  const r = git(['push', '--force-with-lease', '-u', 'origin', branch()], { ok: true, full: true });
  if (r.status !== 0) stop(`Saved on your branch, but not uploaded: the repository refused it (${(r.stderr || '').split('\n')[0]}). Until the team is in Dibon's GitHub organisation, only the owner uploads: tell the owner your branch, ${branch()}, is ready to merge.`);
}

// FS-879, FS-881: a word that could mean either way is asked about, never
// mapped to one silently; an old word points to the one we say now.
const ASK = {
  update: 'Do you mean download (bring the latest from the repository into your copy) or upload (put your saved work on your branch in the repository)? Say dibon download or dibon upload.',
  pull: 'We say download: dibon download brings the latest from the repository into your copy.',
  push: 'We say upload (your branch to the repository, still yours) or share (before the team, for review): dibon upload or dibon share.',
  handoff: 'We say session: dibon session start gives you the team\'s handover and your own; dibon session end brings yours up to date.',
  ready: 'We say share: dibon share puts your uploaded work before the team, for review.',
  switch: 'We say resume: dibon resume lists what you have started and takes you back to one; your unsaved edits are parked, and come back when you return.',
  checkout: 'We say resume: dibon resume lists what you have started and takes you back to one; your unsaved edits are parked, and come back when you return.',
};

async function main() {
  const w = plain[0];
  if (ASK[w]) { say(ASK[w]); process.exitCode = 1; return; }
  if (!w || !word[w]) {
    if (w) say(`No word "${w}".`);
    return word.help();
  }
  await word[w]();
}

module.exports = { WORDS };

if (require.main === module) {
  main().catch((e) => {
    if (e instanceof Stop) say(e.message);
    else say(`Something went wrong: ${e.message}. Nothing more was done; ask for help.`);
    process.exitCode = 1;
  });
}
