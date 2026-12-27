# v1.0.425

date: 2026-12-18



- feat(gdrive): connect Google Drive from a client with no browser session @leecalcote (#6821)
- chore(ci): match the staging CI runner manifests to what staging runs @leecalcote (#6820)
- feat(authz): only provider admins can award badges @leecalcote (#6816)
- fix(ui): show connection names as written and in full @leecalcote (#6818)
- fix(ui): hide table columns whose display option is false @leecalcote (#6819)
- fix(ui): upgrade Sistent to 0.25.0 and search user text as typed @yi-nuo426 (#6817)
- fix(server): grant a signup approval's role only to the account at that address @leecalcote (#6815)
- fix(catalog): leave the design as it was when a publish fails @leecalcote (#6809)
- fix(server): keep accounts marked deleted out of user directories and update mails @yi-nuo426 (#6814)
- fix(server): let Go build and tests pass with -trimpath @yi-nuo426 (#6813)
- fix(catalog): publish the chosen design from the My Designs table @yi-nuo426 (#6797)
- fix(ui): name the GitHub App by role in the wizard's repository step @leecalcote (#6811)
- feat(gdrive): return to the connections modal with a toast after connecting @leecalcote (#6812)
- fix(e2e): give each checkout its own e2e server port @major-blowhorn (#6807)
- fix(server): keep deleted and inactive accounts out of user search @yi-nuo426 (#6806)
- fix(lint): clear every golangci-lint finding so make server-lint passes @leecalcote (#6805)
- fix(ui): always search for the whole address in Add Existing User @leecalcote (#6804)
- chore: limit the AI attribution guard to git and GitHub text @suttonskate (#6630)
- feat(github)!: add a JSON install start and a camelCase repository list @leecalcote (#6802)
- fix(db): stop concurrent queries and creates racing on pop's connection @leecalcote (#6799)
- fix(invitations): bind create and update to InvitationPayload @leecalcote (#6796)
- fix(auth): answer the API's 401 with the MeshKit error body @leecalcote (#6801)
- refactor(ui): move the GitHub connect wizard onto Sistent GitHub primitives @leecalcote (#6800)
- fix(ui): title a failed list load "Error Loading" once @leecalcote (#6790)
- chore(deps): bump meshery/schemas to v1.3.156 @leecalcote (#6798)
- fix(ui): keep form dialogs open and say why when a save fails @yi-nuo426 (#6792)
- fix(server): reload config.env without racing settings reads @leecalcote (#6793)
- fix(github): limit repository access to what the connecting account reaches @leecalcote (#6795)
- feat(ui): show a drift badge when an imported design's source branch has moved on @leecalcote (#6794)
- fix(ui): title the invitation accept page and keep the Actions column whole @leecalcote (#6788)
- ci: run remaining workflow jobs on GitHub-hosted runners @yi-nuo426 (#6791)
- fix(server): switch pop's query logging without racing on pop.Debug @leecalcote (#6786)
- fix(server): answer client mistakes as 4xx and make the signed-in integration tests pass @leecalcote (#6789)
- merge 2 approved changes @leecalcote (#6787)
- fix(ui): name the teams and roles in the invitations table after a reload @leecalcote (#6785)
- fix(github): return structured errors from the repository listing and make its rate-limit check reachable @leecalcote (#6780)
- Failed invitation edits answer with an error code, and the warning toast icon matches its text @leecalcote (#6783)
- fix(billing): name the previous status in the webhook's audit event @leecalcote (#6784)
- fix(academy): gate curricula create, update and delete on the academy permission @leecalcote (#6782)
- fix(lint): run server-lint at a pinned golangci-lint version @leecalcote (#6781)
- fix(handlers): refuse an unknown design, filter or view id in the route middleware @leecalcote (#6779)
- fix(server): make the shared logger safe for concurrent use @yi-nuo426 (#6778)
- docs(organizations): name the schemas release with optional invitation lists @yi-nuo426 (#6777)
- fix(catalog): publish and unpublish by who may change the item @leecalcote (#6776)
- fix(db): remove the superseded migration that shared version 20260428000000 @leecalcote (#6775)
- fix(catalog): find search text that holds a space or special character @leecalcote (#6774)
- merge 10 approved changes @leecalcote (#6701)

### 👨🏽‍💻 Contributors

Thank you to our contributors for making this release possible:
@craig-hollis, @ddeanwhitaker, @ellison-matt, @jamieplu, @leecalcote, @major-blowhorn, @pontusringblom, @suttonskate and @yi-nuo426

