#!/usr/bin/env node
// A document from its Markdown, in the house look, as a PDF (design-system
// §7, "What leaves Dibon"; FS-1237): a brief, a letter or a note for a
// partner or a customer, whose words are one Markdown file in git.
//
//   node design/system/brief.js docs/outreach/liquid-hosting-brief.md
//   node design/system/brief.js <copy.md> --for "Organisation" --client <folder>
//
// The copy's "**Number:** DC-FS-..." line names the document; its version,
// status and issue date are the document register's (numbered documents),
// never typed twice. What is printed lies between <!-- document --> and
// <!-- end -->; the rest is guidance for whoever writes it. In the document:
// "# " the title, "**Kicker:** ..." the line above it, "**Lead:** ..." the
// opening paragraph, "## " a section, "### " a subsection, "- " a bullet,
// "1. " a numbered item, "| " a table, "> " a note the reader must not miss,
// **bold** and *italic*. A register id, a capability id or a path into
// this repository refuses the build: none leaves Dibon.
//
// Every build carries its commit in the PDF's Title. A copy for someone
// (--for) is built only from a clean tree on origin/main, with a recorded
// review of its sources (node tools/issue.js reviewed <number> --version <v>
// --by "<name, role>" --source <copy.md>), is kept read-only in
// clients/<folder>/issued/, and prints the register rows to add. Output goes
// to build/briefs/, which git ignores.

'use strict';

const { execFileSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..', '..');
const OUT = path.join(ROOT, 'build', 'briefs');
const issue = require(path.join(ROOT, 'tools', 'issue.js'));
const CHROME = [
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
].find((p) => fs.existsSync(p));

const argv = process.argv.slice(2);
const opt = (n) => { const i = argv.indexOf(n); return i >= 0 ? (argv[i + 1] || '').trim() : ''; };
const copyPath = argv[0] && !argv[0].startsWith('--') ? path.resolve(argv[0]) : null;
if (!copyPath || !fs.existsSync(copyPath)) { console.error('usage: node design/system/brief.js <copy.md> [--for "Organisation" --client <folder>] [--html-only]'); process.exit(1); }
const recipient = opt('--for');
const client = opt('--client');
const htmlOnly = argv.includes('--html-only');

const raw = fs.readFileSync(copyPath, 'utf8').replace(/\r\n/g, '\n');
const number = (raw.match(/^\*\*Number:\*\* (DC-FS-[A-Z]{2}-[A-Z]{3}-\d{3})\s*$/m) || [])[1];
if (!number) throw new Error(`${copyPath}: no "**Number:** DC-FS-..." line`);
const doc = raw.match(/<!-- document -->\n([\s\S]*?)\n<!-- end -->/);
if (!doc) throw new Error(`${copyPath}: nothing between <!-- document --> and <!-- end -->`);
const REG = issue.numbered(ROOT, number);
const INTERNAL = /\b(FS|LQ|PT|DR|SD|CU)-\d{2,4}\b|\b[A-Z]{2}-\d{2}\b|REVIEW\.md|clients\/|sources\/|docs\/(modules|architecture|governance|customers)/;
doc[1].split('\n').forEach((l, i) => { const m = l.match(INTERNAL); if (m) throw new Error(`${path.relative(ROOT, copyPath)}: "${m[0]}" in the document (its line ${i + 1}): an internal reference never leaves Dibon`); });

if (recipient) {
  if (!client) throw new Error("--for needs --client <folder>: the party's folder in clients/, where the copy is kept");
  if (REG.status === 'draft') throw new Error(`${number} v${REG.version} is a draft in the register; issue it before preparing a copy for anyone`);
  const no = issue.refusals(ROOT, { number, version: REG.version });
  if (no.length) throw new Error(`not issuing a copy for ${recipient}:\n  ${no.join('\n  ')}`);
}

// ── Markdown to the design system's components ───────────────────────────
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const inline = (s) => esc(s).replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>').replace(/\*([^*]+)\*/g, '<em>$1</em>');
const lines = doc[1].split('\n');
let title = '';
let kicker = '';
let lead = '';
const body = [];
let para = [];
let list = null;
let table = null;
let note = null;
const flush = () => {
  if (para.length) { body.push(`<p>${inline(para.join(' '))}</p>`); para = []; }
  if (list) { body.push(`<${list.tag}>${list.items.map((x) => `<li>${inline(x)}</li>`).join('')}</${list.tag}>`); list = null; }
  if (table) {
    const rows = table.filter((r) => !/^\|[\s|:-]+\|$/.test(r)).map((r) => r.split('|').slice(1, -1).map((c) => c.trim()));
    const [head, ...rest] = rows;
    body.push(`<table><thead><tr>${head.map((c) => `<th>${inline(c)}</th>`).join('')}</tr></thead><tbody>${rest.map((r) => `<tr>${r.map((c) => `<td>${inline(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>`);
    table = null;
  }
  if (note) { body.push(`<div class="note"><p>${inline(note.join(' '))}</p></div>`); note = null; }
};
let inLead = false; // a lead may wrap onto the lines after it, until a blank line
for (const l of lines) {
  let m;
  if (inLead && l.trim() !== '' && !/^(#|\*\*|- |\d+\. |\||>)/.test(l)) { lead += ` ${l.trim()}`; continue; }
  inLead = false;
  if ((m = l.match(/^# (.+)$/))) { flush(); title = m[1]; }
  else if ((m = l.match(/^\*\*Kicker:\*\* (.+)$/))) { flush(); kicker = m[1]; }
  else if ((m = l.match(/^\*\*Lead:\*\* (.+)$/))) { flush(); lead = m[1]; inLead = true; }
  else if ((m = l.match(/^## (.+)$/))) { flush(); body.push(`<h2>${inline(m[1])}</h2>`); }
  else if ((m = l.match(/^### (.+)$/))) { flush(); body.push(`<h3>${inline(m[1])}</h3>`); }
  else if ((m = l.match(/^- (.+)$/))) { if (!list || list.tag !== 'ul') { flush(); list = { tag: 'ul', items: [] }; } list.items.push(m[1]); }
  else if ((m = l.match(/^\d+\. (.+)$/))) { if (!list || list.tag !== 'ol') { flush(); list = { tag: 'ol', items: [] }; } list.items.push(m[1]); }
  else if (/^\|/.test(l)) { if (!table) { flush(); table = []; } table.push(l.trim()); }
  else if ((m = l.match(/^> ?(.*)$/))) { if (!note) { flush(); note = []; } if (m[1]) note.push(m[1]); }
  else if (l.trim() === '') flush();
  else if (list && /^ {2,}\S/.test(l)) list.items[list.items.length - 1] += ` ${l.trim()}`;
  else para.push(l.trim());
}
flush();
if (!title) throw new Error(`${copyPath}: the document has no "# " title`);

const draft = REG.status === 'draft';
const issued = /^\d{4}-\d{2}-\d{2}$/.test(REG.issued) ? REG.issued : new Date().toISOString().slice(0, 10);
const longDate = new Date(`${issued}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
const docRef = `${number} · v${REG.version}${draft ? ' · draft' : ''}`;
const footer = `${docRef} · Dibon Consulting · ${longDate}${recipient ? ` · Prepared for ${recipient}` : ''}`;
const STAMP = issue.stamp(ROOT);
const css = fs.readFileSync(path.join(__dirname, 'dibon.css'), 'utf8');
const logo = `data:image/svg+xml;base64,${fs.readFileSync(path.join(ROOT, 'design', 'brand', 'dibon_logo_white.svg')).toString('base64')}`; // the vector logo, traced from the original (FS-1241)
const quoted = footer.replace(/\\/g, '\\\\').replace(/"/g, '\\"');
const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>${esc(title)}, ${esc(docRef)}, ${STAMP}</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Montserrat:wght@500;600;700;800&family=Source+Sans+3:ital,wght@0,400;0,600;1,400&display=swap">
<style>
${css}
@page { @bottom-left { content: "${quoted}"; } }
</style>
</head>
<body>
<header class="head">
  <svg class="corner" viewBox="0 0 70 40" aria-hidden="true" style="stroke: #fff2eb; opacity: .35"><path d="M18 0 C 24 18, 48 28, 70 26"/></svg>
  <div class="brand"><img alt="Dibon" src="${logo}"><span class="wordmark">Dibon<br>Consulting</span></div>
  ${kicker ? `<div class="kicker">${inline(kicker)}</div>` : ''}
  <h1>${inline(title)}</h1>
  <div class="meta">Dibon Company Limited · ${longDate}${recipient ? ` · Prepared for ${esc(recipient)}` : ''}${draft ? ' · Draft' : ''}</div>
</header>
<main>
${lead ? `  <p class="lead">${inline(lead)}</p>\n` : ''}${body.map((b) => `  ${b}`).join('\n')}
  <div class="colophon"><span><span class="spark"></span>Made in Nairobi</span><span>dibon.co.ke</span></div>
</main>
</body>
</html>`;

fs.mkdirSync(OUT, { recursive: true });
const slug = (s) => s.normalize('NFKD').replace(/[^\w\s.-]/g, '').trim().replace(/\s+/g, '-');
const base = `Dibon-${slug(path.basename(copyPath, '.md'))}-v${REG.version}${draft ? '-draft' : ''}-${issued}${recipient ? `-for-${slug(recipient)}` : ''}`;
const page = path.join(OUT, `${base}.html`);
fs.writeFileSync(page, html);
if (htmlOnly) { console.log(`built ${path.relative(ROOT, page)}`); process.exit(0); }
if (!CHROME) throw new Error('No Chrome or Edge found for headless printing');
const pdf = path.join(OUT, `${base}.pdf`);
execFileSync(CHROME, ['--headless=new', '--disable-gpu', '--no-pdf-header-footer', '--virtual-time-budget=8000', `--print-to-pdf=${pdf}`, `file:///${page.replace(/\\/g, '/')}`], { stdio: 'ignore' });
if (!fs.existsSync(pdf)) throw new Error('Chrome produced no PDF');
console.log(`built ${path.relative(ROOT, pdf)} (${fs.statSync(pdf).size} bytes; ${STAMP})`);
if (recipient) {
  const kept = issue.keep(ROOT, pdf, client);
  const r = issue.rows({ id: number, version: REG.version, date: issued, party: recipient, title, kind: 'letter', fingerprint: kept.fingerprint, client, commit: issue.source(ROOT).commit });
  console.log(`kept ${path.relative(ROOT, kept.dest)}, read-only, fingerprint ${kept.fingerprint}. Send that file.`);
  console.log(`document register, the party's table:\n${r.record}\ndistribution log, once sent:\n${r.distribution}`);
  const note = issue.holdersNote(ROOT, number);
  if (note) console.log(note);
}
