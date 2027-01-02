# v1.0.436

date: 2027-01-02



## What's Changed
* fix(internal-site): keep the saved Mailchimp campaign copies out of the build by @leecalcote in https://github.com/layer5io/meshery-cloud/pull/6908
* feat(analytics): window the ledger reads and the activity result by plan by @leecalcote in https://github.com/layer5io/meshery-cloud/pull/6875
* fix(analytics): refuse a report CSV past the contract's 4 MiB limit by @leecalcote in https://github.com/layer5io/meshery-cloud/pull/6911
* fix(analytics): embed Unicode fonts so report PDFs print non-Latin names by @leecalcote in https://github.com/layer5io/meshery-cloud/pull/6912
* fix(internal-site): build only the Markdown write-ups of the Mailchimp research folder by @leecalcote in https://github.com/layer5io/meshery-cloud/pull/6913
* feat(server): connect YouTube through Blowhorn's own Google OAuth client by @leecalcote in https://github.com/layer5io/meshery-cloud/pull/6878
* fix(internal-site): refuse a built file that is not a page or allowed by @leecalcote in https://github.com/layer5io/meshery-cloud/pull/6915
* test(connection): pin that an ended YouTube connection holds no sign-in by @leecalcote in https://github.com/layer5io/meshery-cloud/pull/6917
* docs(ci): name the public guard jobs and Helm-only chart release as live by @leecalcote in https://github.com/layer5io/meshery-cloud/pull/6909
* fix(internal-site): name every sidebar entry and fail the pages check on a cut sidebar by @leecalcote in https://github.com/layer5io/meshery-cloud/pull/6916
* refactor(support): read the support organization once per case alert by @leecalcote in https://github.com/layer5io/meshery-cloud/pull/6918
* fix(internal-site): keep every navbar link in the window, Archive included by @leecalcote in https://github.com/layer5io/meshery-cloud/pull/6922
* feat(runner): serve hosted account runs from the account server by @leecalcote in https://github.com/layer5io/meshery-cloud/pull/6923
* feat(ledgers): hold the analytics ledgers' generic reads to the plan window by @leecalcote in https://github.com/layer5io/meshery-cloud/pull/6925
* fix(server): enforce organization membership on reads that name an organization by @leecalcote in https://github.com/layer5io/meshery-cloud/pull/6926
* fix(internal-site): make the meshery-extensions mount filter behave as written by @leecalcote in https://github.com/layer5io/meshery-cloud/pull/6907
* feat(analytics): rank each subject's top posts in the analytics report by @leecalcote in https://github.com/layer5io/meshery-cloud/pull/6924
* fix(internal-site): leave README files out of the docs section mounts by @leecalcote in https://github.com/layer5io/meshery-cloud/pull/6932
* fix(server): clear server-lint findings and use MeshKit errors for YouTube sign-ins by @leecalcote in https://github.com/layer5io/meshery-cloud/pull/6933
* fix(server): replace standard-library errors.New in server/handlers with MeshKit errors by @leecalcote in https://github.com/layer5io/meshery-cloud/pull/6934
* fix(server): finish MeshKit JSON error answers and flatten nested causes by @leecalcote in https://github.com/layer5io/meshery-cloud/pull/6935
* fix(support): give the archive-count refusal its own error code by @leecalcote in https://github.com/layer5io/meshery-cloud/pull/6898
* feat(analytics): email an account once when a profile has gone unread by @leecalcote in https://github.com/layer5io/meshery-cloud/pull/6890
* fix(errors): give eleven error codes constructors errorutil can read by @leecalcote in https://github.com/layer5io/meshery-cloud/pull/6937
* fix(analytics): draw bold Chinese and Japanese bold in report PDFs by @leecalcote in https://github.com/layer5io/meshery-cloud/pull/6939
* fix(analytics): reset only the unread warning a check read by @leecalcote in https://github.com/layer5io/meshery-cloud/pull/6941
* refactor(server): share one unknown-outcome check across the mail senders by @leecalcote in https://github.com/layer5io/meshery-cloud/pull/6940
* perf(analytics): bound the daily unread read by the longest real lookback by @leecalcote in https://github.com/layer5io/meshery-cloud/pull/6942
* fix(analytics): keep the unread warning when retention drops a profile's rows by @leecalcote in https://github.com/layer5io/meshery-cloud/pull/6943
* fix(analytics): record a profile unread past the read floor under its warning by @leecalcote in https://github.com/layer5io/meshery-cloud/pull/6944
* feat(preferences): add a switch for the unread-profile email by @leecalcote in https://github.com/layer5io/meshery-cloud/pull/6945
* feat(analytics): advertise the history write window on the capabilities document by @leecalcote in https://github.com/layer5io/meshery-cloud/pull/6892
* fix(ui): read the signed-in user's id, not userId, from getUser by @leecalcote in https://github.com/layer5io/meshery-cloud/pull/6946
* chore(deps): bump github.com/srwiley/oksvg from 0.0.0-20221011165216-be6e8873101c to 0.1.0 by @dependabot[bot] in https://github.com/layer5io/meshery-cloud/pull/6927
* chore(deps): bump github.com/fatih/color from 1.18.0 to 1.19.0 by @dependabot[bot] in https://github.com/layer5io/meshery-cloud/pull/6928
* chore(deps): bump golang.org/x/image from 0.34.0 to 0.49.0 by @dependabot[bot] in https://github.com/layer5io/meshery-cloud/pull/6929
* chore(deps): bump github.com/oapi-codegen/runtime from 1.10.0 to 1.10.1 by @dependabot[bot] in https://github.com/layer5io/meshery-cloud/pull/6931
* chore(deps): bump golang.org/x/net from 0.62.0 to 0.65.0 by @dependabot[bot] in https://github.com/layer5io/meshery-cloud/pull/6930
* refactor(server): read the report CSV limit through the schema compiler by @yi-nuo426 in https://github.com/layer5io/meshery-cloud/pull/6947
* fix(analytics): give the unread-profile email error its own code by @leecalcote in https://github.com/layer5io/meshery-cloud/pull/6948
* feat(support): accept an optional screenshot.jpg in a support package by @leecalcote in https://github.com/layer5io/meshery-cloud/pull/6882
* feat(analytics): store and return the credential kind of a daily figures row by @leecalcote in https://github.com/layer5io/meshery-cloud/pull/6949
* fix(server): revoke YouTube at Google by Google account, not channel by @leecalcote in https://github.com/layer5io/meshery-cloud/pull/6920
* fix(auth): keep the return address when a stale sign-in restarts by @leecalcote in https://github.com/layer5io/meshery-cloud/pull/6952
* test(schedules): pin recordProof on browser action schedules by @leecalcote in https://github.com/layer5io/meshery-cloud/pull/6951
* test(handlers): send subType from the connection registration test helper by @leecalcote in https://github.com/layer5io/meshery-cloud/pull/6954
* test(internal-site): guard the navbar fit with a headless Chrome check by @leecalcote in https://github.com/layer5io/meshery-cloud/pull/6953
* feat(analytics): serve the subject, activity and activity reading writes by @leecalcote in https://github.com/layer5io/meshery-cloud/pull/6910
* test(handlers): assert the stored sub-type in the connection registration suite by @leecalcote in https://github.com/layer5io/meshery-cloud/pull/6956
* feat(entitlement): show Blowhorn Free its last 30 days of history by @yi-nuo426 in https://github.com/layer5io/meshery-cloud/pull/6950
* test(internal-site): find Chrome through playwright-core for the navbar check by @leecalcote in https://github.com/layer5io/meshery-cloud/pull/6957
* fix(server): take the Google account lock when a YouTube consent lapses by @leecalcote in https://github.com/layer5io/meshery-cloud/pull/6958
* fix(server): keep a connection deleted when a re-register races its delete by @leecalcote in https://github.com/layer5io/meshery-cloud/pull/6962
* refactor(analytics): read the top-activity ranking from the schemas module by @leecalcote in https://github.com/layer5io/meshery-cloud/pull/6961
* fix(server): keep a re-register from reverting a status or name, or losing a revive race by @leecalcote in https://github.com/layer5io/meshery-cloud/pull/6963
* fix(entitlement): put an ended trial on its domain's free plan by @leecalcote in https://github.com/layer5io/meshery-cloud/pull/6964


**Full Changelog**: https://github.com/layer5io/meshery-cloud/compare/v1.0.435...v1.0.436

