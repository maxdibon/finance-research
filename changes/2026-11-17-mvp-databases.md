---
kind: minor
for: team
rows: [FS-1218]
by: Claude for Eric (Assistant)
---
The MVP's trial cluster gets its databases: PostgreSQL 17, one each for Keycloak, Fineract and Odoo, kept on the machines' own disks, the owner's choice for his trial. This is the trial's shape, not an institution's: production's databases are five clusters, each with a standby, on disks that outlive a machine.
