---
kind: minor
for: team
rows: [FS-1235]
by: Claude for Eric (Assistant)
---
An open row in the review register now stays under 2,000 characters. `node tools/register.js trim` moves its earlier dated notes to review/history/, and the row keeps its references and where it stands. The register shrank from 197 KB to 151 KB. `node tools/issue.js waiting` shows what waits on the owner's merge, and the ways of working now ask for a merge at least every two working days. start-here says how a document leaves Dibon and where its sending is recorded.
