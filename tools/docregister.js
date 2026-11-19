#!/usr/bin/env node
// The document register's table (docs/governance/document-register.md; FS-835,
// FS-857), read by its header, so a column added or moved changes this file
// only, and an older register (at an earlier release's tag) still reads.
// Every tool that reads or writes the register comes here.
//
// Each customer's delivery map shows its own documents, in §6, as a table
// generated from the register: never typed, so it cannot drift. The check
// fails a stale one; this refreshes them:
//
//   node tools/docregister.js            every customer page
//   node tools/docregister.js <customer> one

'use strict';

const fs = require('fs');
const path = require('path');

const COLUMNS = [
  ['id', 'Id'], ['party', 'Party'], ['title', 'Title'], ['type', 'Type'], ['summary', 'Summary'], ['kind', 'Kind'],
  ['version', 'Version'], ['status', 'Status'], ['date', 'Date'], ['from', 'From'], ['where', 'Where'],
  ['print', 'Fingerprint'], ['rows', 'Rows'],
];
// FS-1231: what a document is, in one word from a short list.
const TYPES = ["agreement","certificate","letter","email","form","questionnaire","meeting","review","requirements","specification","proposal","policy","template","submission","statement","deck","portfolio","note"];
// FS-1231: a summary is one sentence; a link's text counts, not its address.
const SUMMARY_MAX = 200;
const summaryLength = (s) => String(s || '').replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').length;
const norm = (s) => s.replace(/\r\n/g, '\n');
const cells = (l) => l.split('|').slice(1, -1).map((s) => s.trim());

// { header: [names], rows: [{ line, cells, id, party, title, … }] }
function parse(text) {
  const lines = norm(text).split('\n');
  const h = lines.findIndex((l) => /^\| Id \| Party \|/.test(l));
  const header = h < 0 ? [] : cells(lines[h]);
  const rows = [];
  lines.forEach((l, i) => {
    if (!/^\| DR-\d{3} \|/.test(l)) return;
    const c = cells(l);
    const r = { line: i + 1, cells: c };
    header.forEach((name, k) => {
      const col = COLUMNS.find(([, n]) => n === name);
      if (col) r[col[0]] = c[k];
    });
    rows.push(r);
  });
  return { header, rows };
}

// One row of the register, in its column order.
const row = (o) => `| ${COLUMNS.map(([k]) => String(o[k] ?? '—').replace(/\|/g, '/')).join(' | ')} |`;

// FS-1231: a new row goes at the end of its party's table, under "### <party>";
// a party new to the register gets its own section, after the last party's.
function insert(text, o) {
  const lines = norm(text).split('\n');
  const head = lines.findIndex((l) => /^\| Id \| Party \|/.test(l));
  if (head < 0) throw new Error('the register has no table header');
  const newRow = row(o);
  const at = lines.findIndex((l) => l === `### ${o.party}`);
  if (at >= 0) {
    let last = -1;
    for (let i = at + 1; i < lines.length && !/^#{2,3} /.test(lines[i]); i++) if (/^\| DR-\d{3} \|/.test(lines[i])) last = i;
    if (last < 0) throw new Error(`the section for ${o.party} has no table`);
    lines.splice(last + 1, 0, newRow);
  } else {
    const lastRow = lines.reduce((a, l, i) => (/^\| DR-\d{3} \|/.test(l) ? i : a), -1);
    lines.splice(lastRow + 1, 0, '', `### ${o.party}`, '', lines[head], lines[head + 1], newRow);
  }
  return lines.join('\n');
}

// ── each customer's documents ────────────────────────────────────────────
const MARK = '*Generated from the [document register](../governance/document-register.md) by tools/docregister.js: edit the register, never this table.*';
const SHOWN = [['id', 'Id'], ['title', 'Title'], ['type', 'Type'], ['summary', 'Summary'], ['kind', 'Kind'], ['status', 'Status'], ['date', 'Date'], ['from', 'From']];
// FS-1053: the documents in force first; those replaced or withdrawn
// after, in a table of their own under EARLIER, so the page leads with
// what is current.
const EARLIER = '**Earlier versions,** replaced or withdrawn';
const GONE = ['superseded', 'withdrawn'];
function table(registerText, party) {
  const mine = parse(registerText).rows.filter((r) => r.party === party);
  if (!mine.length) return 'No documents registered yet.';
  const rows = (list) => [`| ${SHOWN.map(([, n]) => n).join(' | ')} |`, `|${SHOWN.map(() => '---').join('|')}|`, ...list.map((r) => `| ${SHOWN.map(([k]) => r[k] || '—').join(' | ')} |`)].join('\n');
  const now = mine.filter((r) => !GONE.includes(r.status));
  const then = mine.filter((r) => GONE.includes(r.status));
  return [now.length ? rows(now) : 'Nothing in force.', ...(then.length ? [`${EARLIER} (${then.length}):`, rows(then)] : [])].join('\n\n');
}
// The party a customer page is for: its front matter's name, before " —".
const partyOf = (page) => (norm(page).match(/^name: *(.+?) —/m) || [])[1];
// The page's block: the mark, a blank line, then the table (or the one
// line saying there is none). null when the page has no mark.
function block(page) {
  const t = norm(page);
  const at = t.indexOf(`${MARK}\n\n`);
  if (at < 0) return null;
  const from = at + MARK.length + 2;
  let end = t.indexOf('\n\n', from);
  // The earlier versions' line and table belong to the block too.
  if (end >= 0 && t.startsWith(`\n\n${EARLIER}`, end)) end = t.indexOf('\n\n', t.indexOf('\n\n', end + 2) + 2);
  return { from, to: end < 0 ? t.length : end, text: t.slice(from, end < 0 ? t.length : end) };
}
// Refreshes one customer page in place; true when it changed.
function refresh(root, id) {
  const p = path.join(root, 'docs', 'customers', `${id}.md`);
  const raw = fs.readFileSync(p, 'utf8');
  const b = block(raw);
  if (!b) return false;
  const want = table(fs.readFileSync(path.join(root, 'docs', 'governance', 'document-register.md'), 'utf8'), partyOf(raw));
  if (b.text === want) return false;
  const t = norm(raw);
  const out = t.slice(0, b.from) + want + t.slice(b.to);
  fs.writeFileSync(p, raw.includes('\r\n') ? out.replace(/\n/g, '\r\n') : out);
  return true;
}
const customers = (root) => fs.readdirSync(path.join(root, 'docs', 'customers')).filter((f) => f.endsWith('.md') && !f.startsWith('_')).map((f) => f.slice(0, -3));

module.exports = { TYPES, SUMMARY_MAX, summaryLength, insert, COLUMNS, parse, row, MARK, table, partyOf, block, refresh, customers };

if (require.main === module) {
  const root = path.join(__dirname, '..');
  const ids = process.argv[2] ? [process.argv[2]] : customers(root);
  for (const id of ids) console.log(`${id}: ${refresh(root, id) ? 'refreshed' : 'already current'}`);
}
