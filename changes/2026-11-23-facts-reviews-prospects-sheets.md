---
kind: minor
for: team
rows: [FS-1235]
by: Claude for Eric (Assistant)
---
What leaves Dibon is now checked for its facts: product names, "coming soon", and integrations never called live unless they are. It also needs a review recorded with `node tools/issue.js reviewed` before a copy leaves, and is refused if its sources change after the review. `node tools/issue.js holders <number>` lists who holds older versions. Prospects (SBM Bank, HFCB) now appear in the customers register, and Onit Bank, NBK and Standard Investment Bank have customer pages. Product sheets build from the portfolio with `--edition sheet`.
