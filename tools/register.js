#!/usr/bin/env node
// The review register, across its files (FS-866). REVIEW.md holds the
// register's rules and every open row; a row that closes moves to
// review/, a file for each hundred ids (review/FS-100-199.md), so no file
// grows past what a Markdown preview will render (one file of 414 KB
// showed as raw text). The check, the reader, dibon and the Master read
// the register from here, as one.
//
//   node tools/register.js tidy    closed rows to review/, open rows back
//
// Run tidy after closing or reopening a row; dibon save runs it, and the
// register check fails a row in the wrong file and says to.

'use strict';

const fs = require('fs');
const path = require('path');

const MAIN = 'REVIEW.md';
const DIR = 'review';
// FS-882: With, who has the row, by first name (the team: ways-of-working §1).
const HEADER = '| Id | Raised by | Point | Status | Criticality | With | Notes |';
const RULE = '|---|---|---|---|---|---|---|';
const ROW = /^\| FS-(\d{3,4}) \|/;
const norm = (s) => s.replace(/\r\n/g, '\n');
const pad = (n) => String(n).padStart(3, '0');

// The file for a row's hundred: review/FS-001-099.md, review/FS-100-199.md.
const fileFor = (n) => {
  const h = Math.floor(n / 100) * 100;
  return `${DIR}/FS-${pad(Math.max(1, h))}-${pad(h + 99)}.md`;
};

// Every register file, REVIEW.md first, then review/ in id order.
function files(root) {
  const dir = path.join(root, DIR);
  const more = fs.existsSync(dir) ? fs.readdirSync(dir).filter((f) => /^FS-\d{3,4}-\d{3,4}\.md$/.test(f)).sort((a, b) => parseInt(a.slice(3), 10) - parseInt(b.slice(3), 10)).map((f) => `${DIR}/${f}`) : [];
  return [MAIN, ...more].filter((f) => fs.existsSync(path.join(root, f)));
}

// Every row: { file, line, text, id, n, raisedBy, point, status, criticality, notes, cellCount }.
function rows(root) {
  const out = [];
  for (const file of files(root)) {
    norm(fs.readFileSync(path.join(root, file), 'utf8')).split('\n').forEach((text, i) => {
      const m = text.match(ROW);
      if (!m) return;
      const c = text.split('|').slice(1, -1).map((s) => s.trim());
      out.push({ file, line: i + 1, text, id: c[0], n: +m[1], raisedBy: c[1], point: c[2], status: c[3], criticality: c[4], with: c[5], notes: c[6], cellCount: c.length });
    });
  }
  return out;
}

const nextId = (root) => `FS-${pad(Math.max(0, ...rows(root).map((r) => r.n)) + 1)}`;

// A new file for a hundred: a title, what it holds, the table's header.
function newFile(n) {
  const h = Math.floor(n / 100) * 100;
  const span = `ids ${pad(Math.max(1, h))} to ${pad(h + 99)}`; // not FS ids: a range's end may not exist yet
  return `# Review register: ${span}, closed\n\nThe closed rows of the review register, ${span} (FS-866). The open\nrows, and the register's rules, are in REVIEW.md; tools/register.js\nmoves a row here when it closes, and back when it reopens.\n\n${HEADER}\n${RULE}\n`;
}

// Moves each row to where its status puts it, keeping every file in id
// order. Returns the rows moved, as "FS-123 to review/FS-100-199.md".
function tidy(root) {
  const all = rows(root);
  const want = (r) => (r.status === 'OPEN' ? MAIN : fileFor(r.n));
  const moving = all.filter((r) => want(r) !== r.file);
  if (!moving.length) return [];
  // Each file's text, its rows taken out, then the rows it should hold
  // put back in id order after its table's header.
  const texts = new Map();
  const load = (f) => {
    if (!texts.has(f)) {
      const p = path.join(root, f);
      texts.set(f, fs.existsSync(p) ? norm(fs.readFileSync(p, 'utf8')) : newFile(+f.match(/FS-(\d{3,4})/)[1]));
    }
    return texts.get(f);
  };
  const touched = new Set([...moving.map((r) => r.file), ...moving.map(want)]);
  for (const f of touched) {
    const lines = load(f).split('\n');
    const head = lines.indexOf(HEADER);
    if (head < 0) throw new Error(`${f}: no register table header`);
    const kept = all.filter((r) => want(r) === f).sort((a, b) => a.n - b.n).map((r) => r.text);
    const rest = lines.filter((l, i) => i <= head + 1 || !ROW.test(l));
    rest.splice(head + 2, 0, ...kept);
    texts.set(f, rest.join('\n'));
  }
  fs.mkdirSync(path.join(root, DIR), { recursive: true });
  for (const f of touched) fs.writeFileSync(path.join(root, f), texts.get(f));
  return moving.map((r) => `${r.id} to ${want(r)}`);
}

// The team, from ways-of-working §1's "The team today": name → { role,
// holds, confirmed, handle, team }. Read by the table's header (FS-905),
// so a column added does not move the others. A name or handle twice is
// kept in out.repeated, for the register check to refuse: a name must
// mean one person (an initial where first names collide), and a handle,
// the work email's local part, names Claude's identity for that person.
function team(root) {
  const p = path.join(root, 'docs', 'service-management', 'ways-of-working.md');
  const out = new Map();
  out.repeated = [];
  if (!fs.existsSync(p)) return out;
  const t = norm(fs.readFileSync(p, 'utf8'));
  const at = t.indexOf('**The team today**');
  if (at < 0) return out;
  let head = null;
  const handles = new Set();
  for (const l of t.slice(at).split('\n').slice(1)) {
    if (/^\*\*/.test(l)) break;
    if (!l.startsWith('|')) continue;
    const c = l.split('|').slice(1, -1).map((s) => s.trim());
    if (!head) { head = c.map((h) => h.toLowerCase()); continue; }
    if (c.every((x) => /^-+$/.test(x))) continue;
    const get = (name) => (head.indexOf(name) >= 0 ? c[head.indexOf(name)] || '' : '');
    const name = get('name');
    if (!name) continue;
    // FS-885: Confirmed says whether the person has confirmed their row.
    const row = { role: get('role'), holds: get('holds today'), confirmed: /^yes/i.test(get('confirmed')), handle: get('handle'), team: get('team') };
    if (out.has(name)) out.repeated.push(`name "${name}"`);
    if (row.handle && handles.has(row.handle)) out.repeated.push(`handle "${row.handle}"`);
    if (row.handle) handles.add(row.handle);
    out.set(name, row);
  }
  return out;
}

// FS-1235: an open row says where it stands, not all it has been through.
// One over ROW_LIMIT characters keeps what precedes its first dated note
// (its references) and its latest dated note; the earlier dated notes move,
// unchanged and in order, to its hundred's history file,
// review/history/FS-1200-1299.md, under "## FS-1224", and the row links there.
const ROW_LIMIT = 2000;
const HISTORY = `${DIR}/history`;
const historyFor = (n) => fileFor(n).replace(`${DIR}/`, `${HISTORY}/`);
const DATED = / (?=\*\*(?:[A-Z][a-z]+ )?20\d\d-\d\d-\d\d)/;

function trim(root, ids) {
  const all = rows(root).filter((r) => r.file === MAIN && r.status === 'OPEN');
  const pick = all.filter((r) => (ids && ids.length ? ids.includes(r.id) : r.text.length > ROW_LIMIT));
  const done = [];
  const still = [];
  const main = path.join(root, MAIN);
  let text = norm(fs.readFileSync(main, 'utf8'));
  for (const r of pick) {
    const cells = r.text.split(' | ');
    const notes = cells.slice(6).join(' | ').replace(/ \|$/, '');
    const parts = notes.split(DATED);
    if (parts.length < 3) { if (r.text.length > ROW_LIMIT) still.push(r.id); continue; }
    const head = parts[0];
    const moved = parts.slice(1, -1);
    const last = parts[parts.length - 1];
    const hist = historyFor(r.n);
    const anchor = r.id.toLowerCase();
    const link = `**Earlier notes:** [${hist}](${hist}#${anchor}).`;
    const newNotes = `${head.includes('**Earlier notes:**') ? head : `${head} ${link}`} ${last}`;
    const newRow = `${cells.slice(0, 6).join(' | ')} | ${newNotes} |`;
    // Links in the moved notes are written from the repository's root; the history file is two folders down.
    const relink = (s) => s.replace(/\]\((?!https?:|#|\.\.\/)([^)]+)\)/g, '](../../$1)');
    const p = path.join(root, hist);
    let h = fs.existsSync(p) ? norm(fs.readFileSync(p, 'utf8')) : `# Review register: earlier notes, ${hist.match(/FS-[\d-]+/)[0]}\n\nThe earlier dated notes of open rows in REVIEW.md, moved here when a row\ngrew past ${ROW_LIMIT} characters (FS-1235), so the register keeps each\nrow's references and where it stands now. Oldest first, each under its\nrow's id; node tools/register.js trim moves them.\n`;
    const block = moved.map((m) => relink(m.trim())).join('\n\n');
    const heading = `## ${r.id}`;
    const at = h.indexOf(`\n${heading}\n`);
    if (at < 0) h = `${h.replace(/\n*$/, '\n')}\n${heading}\n\n${block}\n`;
    else {
      const next = h.indexOf('\n## ', at + heading.length + 2);
      const end = next < 0 ? h.length : next;
      h = `${h.slice(0, end).replace(/\n*$/, '\n')}\n${block}\n${h.slice(end)}`;
    }
    fs.mkdirSync(path.dirname(p), { recursive: true });
    fs.writeFileSync(p, h.replace(/\n*$/, '\n'));
    text = text.replace(r.text, () => newRow);
    done.push(`${r.id}: ${moved.length} note(s) to ${hist}${newRow.length > ROW_LIMIT ? ` (still ${newRow.length} characters: shorten its latest note by hand)` : ''}`);
    if (newRow.length > ROW_LIMIT) still.push(r.id);
  }
  fs.writeFileSync(main, text);
  return { done, still };
}

module.exports = { MAIN, DIR, HEADER, files, rows, nextId, fileFor, tidy, team, trim, ROW_LIMIT, historyFor };

if (require.main === module) {
  const root = path.join(__dirname, '..');
  const cmd = process.argv[2];
  if (cmd === 'trim') {
    const { done, still } = trim(root, process.argv.slice(3));
    console.log(done.length ? done.join('\n') : 'no row to trim');
    if (still.length) console.log(`still over ${ROW_LIMIT} characters, to shorten by hand: ${still.join(', ')}`);
    process.exit(0);
  }
  if (cmd !== 'tidy') { console.log('usage: node tools/register.js tidy | trim [FS-id ...]'); process.exit(1); }
  const moved = tidy(root);
  console.log(moved.length ? `moved ${moved.length}: ${moved.length > 8 ? `${moved.slice(0, 8).join('; ')}; …` : moved.join('; ')}` : 'the register is tidy');
}
