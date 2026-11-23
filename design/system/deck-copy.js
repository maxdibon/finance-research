#!/usr/bin/env node
// A deck's words, read from its Markdown copy for a deck script (design-system
// §7, "What leaves Dibon"; FS-1234). The copy is in the portfolio's format
// (design/portfolio-pdf/copy.js); its "## Deck" section holds the number,
// version, status, who it is for, the date, the classification and the
// title, and "{for}" anywhere is replaced by its For. Prints JSON:
//
//   { "deck": { "Number": ..., "Title": ... },
//     "slides": { "<slide title>": { "fields": { ... }, "items": [ { "title": ..., "fields": { ... } } ] } } }
//
//   node design/system/deck-copy.js <copy.md>
//
// deck.ps1's Read-DeckCopy runs it. A slide or field the script asks for and
// the copy lacks stops the build there, with the copy's name in the message.

'use strict';

const fs = require('fs');
const path = require('path');
const { parse } = require(path.join(__dirname, '..', 'portfolio-pdf', 'copy.js'));

const DECK_FIELDS = ['Number', 'Version', 'Status', 'For', 'Date', 'Classification', 'Title'];

function read(file) {
  const sections = parse(fs.readFileSync(file, 'utf8'), file);
  const deck = sections.find((s) => s.title === 'Deck');
  if (!deck) throw new Error(`${file}: no "## Deck" section with the deck's number, version and the rest`);
  for (const k of DECK_FIELDS) if (!(k in deck.fields)) throw new Error(`${file}: "## Deck" has no **${k}:**`);
  const who = deck.fields.For;
  const sub = (v) => (Array.isArray(v) ? v.map(sub) : String(v).split('{for}').join(who));
  const fields = (f) => Object.fromEntries(Object.entries(f).map(([k, v]) => [k, sub(v)]));
  const slides = {};
  for (const s of sections) {
    if (s.title === 'Deck') continue;
    if (slides[s.title]) throw new Error(`${file}:${s.line}: a second "## ${s.title}"`);
    slides[s.title] = { fields: fields(s.fields), items: s.items.map((it) => ({ title: sub(it.title), fields: fields(it.fields) })) };
  }
  return { deck: fields(deck.fields), slides };
}

module.exports = { read, DECK_FIELDS };

if (require.main === module) {
  const file = process.argv[2];
  if (!file) { console.error('usage: node design/system/deck-copy.js <copy.md>'); process.exit(1); }
  try { process.stdout.write(JSON.stringify(read(path.resolve(file)))); } catch (e) { console.error(e.message); process.exit(1); }
}
