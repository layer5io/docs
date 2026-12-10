# v1.0.418

date: 2026-12-10



- fix(mcp): answer every create cap as cap_reached and guard limit codes via the error registry @major-blowhorn (#6623)
- test(mcp): dispatch-test every hosted MCP catalog tool in-process @major-blowhorn (#6622)
- fix(dao): isolate DAO tests, add MeshKit ErrLiveOrganizationNotFound, invalidate org cache after commit @major-blowhorn (#6621)
- feat(server): serve hosted analytics reads and explain plan-miss refusals @leecalcote (#6616)
- fix(identity): serialise organization updates with preference writes on one row lock @leecalcote (#6620)

### 👨🏽‍💻 Contributors

Thank you to our contributors for making this release possible:
@leecalcote, @major-blowhorn and @yi-nuo426


- perf(dao): add live-row indexes and remove N+1 queries behind desktop reads (#6625) @yi-nuo426

