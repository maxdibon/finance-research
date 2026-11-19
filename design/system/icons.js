// Dibon's line icons: the one source of them. Each icon is the inside of an SVG drawn
// on a 24x24 grid, stroked, never filled; the stroke colour and width come from whoever draws it
// (the page's CSS, or the deck's SVG files).
//
// Read by:
//   design/portfolio-pdf/pages-rest.js   the portfolio's pages 6 and 8-22 (its ico() helper)
//   design/portfolio-pdf/build.js        {{icon:<name>}} in pages.html (Who we are: mission, vision, values)
//   design/system/deck-icons.js          one SVG file per icon and colour for the PowerPoint decks
//
// Add or change an icon here, never in a page: a deck and the portfolio then draw the same one.
'use strict';

const ICON = {
  collect: '<path d="M4 13v6h16v-6"/><path d="M12 3v11M8 10l4 4 4-4"/>',
  gateway: '<path d="M3 6h6l4 6M3 12h10M3 18h6l4-6M13 12h8M18 9l3 3-3 3"/>',
  escrow: '<rect x="5" y="10" width="14" height="10" rx="1.5"/><path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v2.5"/>',
  mfi: '<circle cx="9" cy="9" r="5"/><path d="M9 6.5v5M7.2 8h3a1.2 1.2 0 0 1 0 2.4H7.6M14 15l3 3 4-5"/>',
  sacco: '<circle cx="8" cy="8" r="3"/><circle cx="16" cy="8" r="3"/><path d="M2.5 19c.6-3 2.8-4.5 5.5-4.5s4.9 1.5 5.5 4.5M13.6 14.7c.8-.2 1.6-.2 2.4-.2 2.7 0 4.9 1.5 5.5 4.5"/>',
  recon: '<rect x="3" y="4" width="7.5" height="16" rx="1.2"/><rect x="13.5" y="4" width="7.5" height="16" rx="1.2"/><path d="M5.5 9h3M16 9h3M5.5 12.5h3M16 12.5h3"/>',
  sme: '<path d="M4 20V8l8-4 8 4v12"/><path d="M9 20v-6h6v6M8 10h.01M12 10h.01M16 10h.01"/>',
  omni: '<rect x="7" y="2.5" width="10" height="19" rx="2"/><path d="M10.5 18.5h3M3 9v6M21 9v6"/>',
  suite: '<rect x="4" y="4" width="7" height="7" rx="1"/><rect x="13" y="4" width="7" height="7" rx="1"/><rect x="4" y="13" width="7" height="7" rx="1"/><rect x="13" y="13" width="7" height="7" rx="1"/>',
  approvals: '<path d="M5 4h14v16H5z"/><path d="m8 9 1.5 1.5L12 8M8 14l1.5 1.5L12 13M14 9.5h2.5M14 14.5h2.5"/>',
  messaging: '<path d="M4 5h16v10H10l-4 4v-4H4z"/><path d="M8 9h8M8 12h5"/>',
  identity: '<circle cx="9" cy="9" r="4"/><path d="M3 20c.8-3.4 3.2-5 6-5s5.2 1.6 6 5M15 11l2 2 4-4"/>',
  route: '<circle cx="5" cy="18" r="2"/><circle cx="19" cy="6" r="2"/><path d="M7 18h6a3 3 0 0 0 0-6h-2a3 3 0 0 1 0-6h6"/>',
  server: '<rect x="4" y="4" width="16" height="6" rx="1.5"/><rect x="4" y="14" width="16" height="6" rx="1.5"/><path d="M8 7h.01M8 17h.01"/>',
  compass: '<circle cx="12" cy="12" r="8.5"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>',
  evidence: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 20 20M7.8 10.6l1.9 1.9 3.4-3.6"/>',
  chat: '<path d="M4 5h16v11H9l-4 3.5V16H4z"/><path d="M8 9.5h8M8 12.5h5"/>',
  layers: '<path d="M12 3 21 8l-9 5-9-5z"/><path d="M3 12.5l9 5 9-5M3 16.5l9 5 9-5"/>',
  bureau: '<path d="M6 3h9l3 3v15H6z"/><path d="M9 16v-3M12 16v-6M15 16v-4"/>',
  rails: '<path d="M3 7h14M13 3l4 4-4 4M21 17H7M11 13l-4 4 4 4"/>',
  insights: '<path d="M4 20V4M4 20h16"/><path d="m7 15 4-4 3 3 5-6"/>',
  bank: '<path d="M3 9.5 12 4l9 5.5M4.5 9.5h15M6 10v7M10 10v7M14 10v7M18 10v7M3.5 20h17"/>',
  shield: '<path d="M12 3 4.5 6v5.5c0 4.6 3.2 8.4 7.5 9.5 4.3-1.1 7.5-4.9 7.5-9.5V6z"/><path d="m9 12 2 2 4-4"/>',
  pin: '<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>',
  cube: '<path d="M12 3 20 7.5v9L12 21l-8-4.5v-9z"/><path d="M12 12 20 7.5M12 12v9M12 12 4 7.5"/>',
  key: '<circle cx="8" cy="12" r="3.5"/><path d="M11.5 12H21M17 12v3M20 12v2"/>',
  log: '<path d="M6 3h12v18H6z"/><path d="M9 7h6M9 11h6M9 15h4"/>',
  pulse: '<path d="M3 12h4l2.5-6 4 12 2.5-6H21"/>',
  people: '<circle cx="12" cy="8" r="3.5"/><path d="M5 20c1-3.6 3.8-5.5 7-5.5s6 1.9 7 5.5"/>',
  store: '<path d="M4 9h16l-1.5-5h-13zM5 9v11h14V9M9 20v-6h6v6"/>',
  phone: '<rect x="7" y="2.5" width="10" height="19" rx="2"/><path d="M10.5 18.5h3"/>',
  plug: '<path d="M9 3v5M15 3v5M7 8h10v3a5 5 0 0 1-10 0zM12 16v5"/>',
  // Who we are: mission, vision and values.
  mission: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3.5"/><path d="M12 12l6.5-6.5M15.5 4.5h3v3"/>',
  vision: '<path d="M3 17h18M7 17a5 5 0 0 1 10 0M12 9V6.5M6.3 11.3 4.6 9.8M17.7 11.3l1.7-1.5M7.5 20.5h9"/>',
  values: '<path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6z"/><path d="M8.8 12.2l2.2 2.2 4.4-4.6"/>',
};

// One icon as an inline <svg>: decorative, so hidden from screen readers. Without a class, the
// svg has none, and the page's CSS styles it by where it sits.
function icon(name, cls) {
  if (!Object.prototype.hasOwnProperty.call(ICON, name)) throw new Error(`no icon "${name}" in design/system/icons.js`);
  return `<svg${cls ? ` class="${cls}"` : ''} viewBox="0 0 24 24" aria-hidden="true">${ICON[name]}</svg>`;
}

module.exports = { ICON, icon };
