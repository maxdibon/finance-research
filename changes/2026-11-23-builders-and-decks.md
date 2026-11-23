---
kind: minor
for: everyone
rows: [FS-1234]
by: Claude for Eric (Assistant)
---
Every document builder now records the commit it was built from in the file's properties. A copy of the bank channel proposal for a bank is built only from main and kept, like the portfolio. For anything else that leaves, keep the file with `node tools/issue.js keep` before sending it. A deck's words now live in a Markdown copy beside it, starting from docs/marketing/deck-template.md; the deck script holds only the layout, and `Save-Deck -Pdf` saves the PDF.
