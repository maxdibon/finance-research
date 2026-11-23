---
kind: minor
for: everyone
rows: [FS-1234]
by: Claude for Eric (Assistant)
---
Everything we send to a third party now takes one path, set out in the design system (§7, "What leaves Dibon"): words from one source, facts checked, reviewed, built from main, kept, and the kept file sent. The portfolio has every step. A named copy is built with `node design/portfolio-pdf/build.js --for "Organisation" --client <folder>`, which refuses changed files or a commit not yet merged, keeps the PDF in the party's folder, and prints the rows for the document register. A product module the portfolio leaves out now fails the checks.
