#!/usr/bin/env node
// Writes the portfolio's own line icons as SVG files for a slide deck (deck.ps1 beside this file),
// one file per icon and colour: <key>-<colour>.svg, in plum, amber, aub and cream.
//
//   node design/system/deck-icons.js              to build/deck/icons (git ignores build/)
//   node design/system/deck-icons.js <folder>     to a folder of your own, outside the tracked files
//
// The icons are read from the ICON map in design/portfolio-pdf/pages-rest.js, so a deck draws the
// same icons as the portfolio. deck.ps1's Start-Deck runs this when the icons are missing. The deck
// itself needs Microsoft PowerPoint on the machine; its file name and number follow design system
// section 7 (docs/company/design-system.md):
//
//   powershell -NoProfile -ExecutionPolicy Bypass -File design/system/deck-template.ps1 -Out build/deck/template.pptx -Render build/deck/png

'use strict';

const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..', '..');
const SRC = path.join(ROOT, 'design', 'portfolio-pdf', 'pages-rest.js');
const OUT = path.resolve(process.argv[2] || path.join(ROOT, 'build', 'deck', 'icons'));
const COL = { plum: '460d4d', amber: 'fbb236', aub: '280430', cream: 'fff2eb' };

// Never into the repository's tracked files: inside it, only under a folder git ignores.
const rel = path.relative(ROOT, OUT);
if (!rel.startsWith('..') && !path.isAbsolute(rel) && !['build', 'clients'].includes(rel.split(path.sep)[0])) {
  console.error(`not writing icons to ${OUT}: inside the repository, use a folder under build/ or clients/`);
  process.exit(1);
}

const src = fs.readFileSync(SRC, 'utf8');
const i = src.indexOf('const ICON = {');
const j = src.indexOf('\n};', i);
if (i < 0 || j < 0) { console.error(`ICON map not found in ${SRC}`); process.exit(1); }
const ICON = new Function('return ' + src.slice(i + 'const ICON = '.length, j + 2))();

fs.mkdirSync(OUT, { recursive: true });
let n = 0;
for (const [k, body] of Object.entries(ICON)) {
  for (const [c, hex] of Object.entries(COL)) {
    fs.writeFileSync(path.join(OUT, `${k}-${c}.svg`), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="96" height="96" fill="none" stroke="#${hex}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`);
    n++;
  }
}
console.log(`icons ${Object.keys(ICON).length}, files ${n}, in ${OUT}`);
