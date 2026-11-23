#!/usr/bin/env node
// A scope of work, in Word: the template every scope starts from. A scope
// is a joint document: the customer edits it with us, in tracked changes,
// and it is agreed when both sides sign (docs/company/design-system.md §7).
// So it is Word, built through docx.js in the house look.
//
//   DOCX_MODULE=<folder of an installed docx> node design/system/scope-template.js --out <file.docx> [--date 2026-11-19] [--track]
//
// The repository installs no packages: install docx anywhere
// (`npm install docx`) and point DOCX_MODULE at it if Node cannot find it.
// --track turns on tracked changes in the file, for the copy that goes to
// the customer. Every line of text is a placeholder that says what goes
// there; replace each one, keep the headings. Render the result and look at
// every page before it goes.

'use strict';

const fs = require('fs');
const path = require('path');

let docx;
try { docx = require(process.env.DOCX_MODULE || 'docx'); } catch (e) {
  console.error('The docx package was not found: `npm install docx` somewhere, then set DOCX_MODULE to its folder.');
  process.exit(1);
}
const ds = require(path.join(__dirname, 'docx.js'))(docx);
const { Document, Packer, Paragraph, Table, TableRow, TableCell, WidthType, ShadingType, BorderStyle, VerticalAlign } = docx;
const C = ds.COLOURS;

const args = process.argv.slice(2);
const opt = (name, dflt) => { const i = args.indexOf(name); return i >= 0 ? args[i + 1] : dflt; };
const out = opt('--out');
if (!out) { console.error('Say where to write it: node design/system/scope-template.js --out <file.docx>'); process.exit(1); }
const date = opt('--date', new Date().toISOString().slice(0, 10));
const longDate = new Date(`${date}T12:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

// The document's number, version and status (§7): the placeholder number
// until the register gives this scope its own.
const NUMBER = 'DC-FS-AG-SOW-000';
const VERSION = 'v1.0';
const STATUS = 'draft';

// ── Pieces beyond docx.js ─────────────────────────────────────────────
const NONE = { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' };
const LINE = { style: BorderStyle.SINGLE, size: 4, color: C.line };
// A placeholder: muted italic, so the writer sees what is still to replace.
const hint = (text, o = {}) => ds.p(text, { italics: true, color: C.muted, ...o });
const hli = (text) => new Paragraph({ children: ds.rich(text, { italics: true, color: C.muted }), numbering: { reference: 'dots', level: 0 }, spacing: { after: 60, line: 264 } });
const small = (text, o = {}) => new Paragraph({ children: ds.rich(text, { size: 19, ...o }), spacing: { after: o.after ?? 0, line: 252 } });

// The cover block: the header band's look, as the HTML pages open.
const cover = () => new Table({
  width: { size: ds.WIDTH, type: WidthType.DXA },
  columnWidths: [7826, 1200],
  rows: [new TableRow({
    children: [
      new TableCell({
        width: { size: 7826, type: WidthType.DXA },
        shading: { type: ShadingType.CLEAR, color: 'auto', fill: C.aubergine },
        margins: { top: 300, bottom: 260, left: 300, right: 240 },
        borders: { top: NONE, bottom: NONE, left: NONE, right: NONE },
        children: [
          new Paragraph({ children: [ds.run('SCOPE OF WORK', { bold: true, color: C.amber, size: 16 })], spacing: { after: 100 } }),
          new Paragraph({ children: [ds.run('<What the work is, in a line>', { bold: true, color: 'FFFFFF', size: 36 })], spacing: { after: 120, line: 300 } }),
          new Paragraph({ children: [ds.run('Prepared for <Organisation>', { color: C.cream, size: 22 })], spacing: { after: 140 } }),
          new Paragraph({ children: [ds.run(`${NUMBER} · ${VERSION} ${STATUS.toUpperCase()} · ${longDate.toUpperCase()}`, { bold: true, color: C.onDark, size: 15 })], spacing: { after: 0 } }),
        ],
      }),
      new TableCell({
        width: { size: 1200, type: WidthType.DXA },
        shading: { type: ShadingType.CLEAR, color: 'auto', fill: C.amber },
        borders: { top: NONE, bottom: NONE, left: NONE, right: NONE },
        children: [new Paragraph({ children: [] })],
      }),
    ],
  })],
});

// A note: cream, with the amber edge, as .note in dibon.css.
const note = (paras) => new Table({
  width: { size: ds.WIDTH, type: WidthType.DXA },
  columnWidths: [ds.WIDTH],
  rows: [new TableRow({
    cantSplit: true,
    children: [new TableCell({
      width: { size: ds.WIDTH, type: WidthType.DXA },
      shading: { type: ShadingType.CLEAR, color: 'auto', fill: C.cream },
      margins: { top: 100, bottom: 100, left: 200, right: 200 },
      borders: { top: NONE, bottom: NONE, right: NONE, left: { style: BorderStyle.SINGLE, size: 24, color: C.amber } },
      children: paras,
    })],
  })],
});

// Two lists side by side: in scope, out of scope.
const sideBySide = (left, right) => {
  const col = (title, items) => new TableCell({
    width: { size: ds.WIDTH / 2, type: WidthType.DXA },
    margins: { top: 70, bottom: 90, left: 100, right: 100 },
    borders: { top: LINE, bottom: LINE, left: LINE, right: LINE },
    children: items.map(hli),
  });
  const head = (t) => new TableCell({
    width: { size: ds.WIDTH / 2, type: WidthType.DXA },
    shading: { type: ShadingType.CLEAR, color: 'auto', fill: C.headFill },
    margins: { top: 70, bottom: 70, left: 100, right: 100 },
    borders: { top: LINE, bottom: LINE, left: LINE, right: LINE },
    children: [small(`**${t}**`, { color: C.plum })],
  });
  return new Table({
    width: { size: ds.WIDTH, type: WidthType.DXA },
    columnWidths: [ds.WIDTH / 2, ds.WIDTH / 2],
    rows: [
      new TableRow({ tableHeader: true, cantSplit: true, children: [head(left.title), head(right.title)] }),
      new TableRow({ cantSplit: true, children: [col(left.title, left.items), col(right.title, right.items)] }),
    ],
  });
};

// The sign-off: each side by role, with a signature line and a date line.
const signOff = () => {
  const side = (who) => new TableCell({
    width: { size: 4513, type: WidthType.DXA },
    margins: { top: 0, bottom: 0, left: 0, right: 360 },
    borders: { top: NONE, bottom: NONE, left: NONE, right: NONE },
    children: [
      small(`**${who}**`, { after: 520 }),
      new Paragraph({ children: [], border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: C.ink, space: 1 } }, spacing: { after: 60 } }),
      small('Signature', { color: C.muted, after: 220 }),
      small('Role: <the role signing>', { after: 420 }),
      new Paragraph({ children: [], border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: C.ink, space: 1 } }, spacing: { after: 60 } }),
      small('Date', { color: C.muted }),
    ],
  });
  return new Table({
    width: { size: ds.WIDTH, type: WidthType.DXA },
    columnWidths: [4513, 4513],
    rows: [new TableRow({ cantSplit: true, children: [side('For Dibon Company Limited'), side('For <Organisation>')] })],
  });
};

const gap = (after = 120) => new Paragraph({ children: [], spacing: { after } });

// ── The document ──────────────────────────────────────────────────────
const children = [
  cover(),
  gap(200),
  note([
    small('**How to use this template.** Each line in grey italics says what goes there: replace it in plain words, from the customer\'s side, and keep the headings. Roles, never names. Where a figure is still to agree, leave its blank, such as [__] days, for both sides to settle in tracked changes. The fees are not set here; they sit in the proposal.', { after: 0 }),
  ]),

  ds.h('1 · Purpose'),
  hint('<Organisation> wants to <what it is working towards, in its own words>. Say in two or three sentences what the work is for and what will be different for <Organisation> when it is done. Quote the customer where you can; say what they are building towards, never what is wrong today.'),

  ds.h('2 · Objectives'),
  hint('Three to five, each one measurable, so both sides can tell when it is met.', { after: 80 }),
  hli('<Objective one>: <what changes>, measured by <the measure>, by <when>.'),
  hli('<Objective two>: <what changes>, measured by <the measure>, by <when>.'),
  hli('<Objective three>: <what changes>, measured by <the measure>, by <when>.'),

  ds.h('3 · In scope, and out of scope'),
  hint('What the work covers, and what it does not, so neither side assumes. Anything in neither list is out of scope until a change adds it (section 10).', { after: 100 }),
  sideBySide(
    { title: 'In scope', items: ['<A piece of work we will do>', '<Another, as specific as it can be>', '<The systems, products or sites it covers>'] },
    { title: 'Out of scope', items: ['<Work a reader might expect, which this does not include>', '<Work that <Organisation> or another party does>', '<Anything left for a later phase>'] },
  ),
  gap(60),

  ds.h('4 · Deliverables'),
  hint('Each thing we hand over, what it is, and the role on <Organisation>\'s side that accepts it.', { after: 100 }),
  ds.table([
    ['Deliverable', 'What it is', 'Who accepts it'],
    ['<Deliverable one>', '<What it is, and in what form: a document, a configured system, a report>', '<Their role>'],
    ['<Deliverable two>', '<What it is, and in what form>', '<Their role>'],
    ['<Deliverable three>', '<What it is, and in what form>', '<Their role>'],
  ], [2300, 4526, 2200]),

  ds.h('5 · Gated steps'),
  hint('The work in steps. Each step closes on a stated gate: the next step starts only when the gate is met and the accepting role says so.', { after: 100 }),
  ds.table([
    ['Step', 'What happens', 'Roughly when', 'The gate that closes it'],
    ['1 · <Discover>', '<What we do together>', 'Weeks [__] to [__]', '<What must be true, and who confirms it>'],
    ['2 · <Build>', '<What we do together>', 'Weeks [__] to [__]', '<What must be true, and who confirms it>'],
    ['3 · <Test>', '<What we do together>', 'Weeks [__] to [__]', '<What must be true, and who confirms it>'],
    ['4 · <Go live>', '<What we do together>', 'Week [__]', '<What must be true, and who confirms it>'],
  ], [1500, 2926, 1900, 2700]),

  ds.h('6 · Acceptance conditions'),
  hint('How a deliverable is accepted. The standard is proposed here; a blank in brackets is a figure both sides agree before signing.', { after: 100 }),
  ds.table([
    ['Condition', 'The standard proposed'],
    ['Time to review a deliverable', '<Their role> reviews within [__] working days of receiving it.'],
    ['What counts as accepted', 'Accepted when <their role> confirms in writing, or when [__] working days pass with no objection.'],
    ['Faults found in review', 'We correct a fault within [__] working days; the review starts again for that part only.'],
    ['<Another condition>', '<The standard proposed, with [__] for any figure still to agree>'],
  ], [3200, 5826]),

  ds.h('7 · Roles'),
  hint('Both sides, by role, never by name. Names sit on the signed copy only.', { after: 100 }),
  ds.table([
    ['Role', 'Ours or theirs', 'What they do'],
    ['Delivery lead', 'Ours', '<Runs the work day to day; the first call for any question>'],
    ['<Our specialist role>', 'Ours', '<What they do in this work>'],
    ['Sponsor', 'Theirs', '<Owns the purpose; settles what the team cannot>'],
    ['<Their accepting role>', 'Theirs', '<Accepts deliverables and closes each gate>'],
    ['<Their subject expert>', 'Theirs', '<Answers questions on how things run today>'],
  ], [2600, 1500, 4926]),

  ds.h('8 · Assumptions and dependencies'),
  hint('What this scope takes as true, and what it waits on. If one turns out otherwise, it is a change (section 10).', { after: 80 }),
  hli('<An assumption: something this plan takes as true, such as access to a test system by week [__]>.'),
  hli('<A dependency: something another party provides, and by when>.'),
  hli('<What <Organisation> provides: people\'s time, data, decisions, and by when>.'),

  ds.h('9 · Data and hosting'),
  hint('Say where <Organisation>\'s data is processed and stored: in which country, with which provider, and under which agreement (the data processing agreement of <date>, or the one signed with this scope). Say who may see it, what data the work uses, and that testing uses made-up data unless both sides agree otherwise.'),

  ds.h('10 · Changes to the scope'),
  hint('How a change is asked for and agreed. Either side may ask, in writing, to the other\'s delivery lead. We reply within [__] working days with what the change means for the deliverables, the steps and the dates. Nothing changes until both sides agree it in writing, and the agreed change becomes a new version of this scope.'),

  ds.h('11 · Commercials'),
  hint('The fees and how they are paid are in our proposal <DC-FS-PR-XXX-000 vX.X>, which this scope sits beside; no figures appear here.'),

  ds.h('12 · Agreement'),
  hint('Both sides sign by role. When both have signed, this scope is agreed, and the signed copy is kept as the record.', { after: 240 }),
  signOff(),
];

const label = `${NUMBER} ${VERSION} ${STATUS} · Dibon Consulting · Scope of work · <Organisation> · ${longDate}`;
const doc = new Document({
  creator: 'Dibon Company Limited',
  title: 'Scope of work for <Organisation>',
  subject: `${NUMBER} ${VERSION} ${STATUS}`,
  // The commit it was built from, carried into its PDF (design-system §7, FS-1234).
  keywords: require(path.join(__dirname, '..', '..', 'tools', 'issue.js')).stamp(path.join(__dirname, '..', '..')),
  styles: ds.styles,
  numbering: ds.numbering,
  features: args.includes('--track') ? { trackRevisions: true } : undefined,
  sections: [{
    properties: ds.page,
    headers: { default: ds.header(`Scope of work · ${STATUS}`) },
    footers: { default: ds.footer(label) },
    children,
  }],
});

Packer.toBuffer(doc).then((buf) => {
  const file = path.resolve(out);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, buf);
  console.log(`wrote ${file}`);
});
