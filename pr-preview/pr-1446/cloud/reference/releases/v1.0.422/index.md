# v1.0.422

date: 2026-12-16



- feat(server): add Blowhorn desktop shell, activity and revision read routes @yi-nuo426 (#6695)
- fix(identity): let an admin add an existing user by exact email address @leecalcote (#6694)
- fix(events): store a signed-in caller's event in their own organization @leecalcote (#6693)
- fix(auth): return every sign-in to its own host, whatever ENVIRONMENT says @leecalcote (#6691)
- test(server): sign the integration tests in to staging on each run @leecalcote (#6683)
- test(ui): answer every outside host inside the mocked browser suite @leecalcote (#6682)
- fix(ui): explain a refused publish on the catalog publish form @leecalcote (#6681)
- fix(server): answer every request before the write timeout closes it @leecalcote (#6679)
- fix(email): paint the theme colors the Branding tab saves in mail @leecalcote (#6680)
- fix(github): report a failed repository check when GitHub does not answer @leecalcote (#6678)
- test(mcp): set the plan gate test's base URL before its first call @leecalcote (#6676)
- fix(email): make the copyright line readable on the default mail footer @leecalcote (#6677)
- fix(email): make every line of the themed mail footer readable @leecalcote (#6675)
- fix(ui): show each form validation message under its own field @leecalcote (#6669)
- build(ui): install, build and test ui/ with pnpm instead of npm @leecalcote (#6662)
- fix(server): bound the Stripe reads that answer a request @leecalcote (#6664)
- refactor(billing): remove the unused AttachPaymentMethod @leecalcote (#6668)
- test(media): always alter the relay signature that must be refused @leecalcote (#6665)
- fix(billing): report a failed Stripe customer lookup @leecalcote (#6666)
- fix(capabilities): never offer an extension package address without a version @leecalcote (#6667)
- fix(email): make the organization name readable on themed mail headers @leecalcote (#6663)
- fix(server): bound outbound HTTP calls with time limits @leecalcote (#6656)
- test(e2e): add a signed-in release smoke tier for the production sites @leecalcote (#6657)
- docs: production builds image, chart and values from the release tag @yi-nuo426 (#6661)
- fix(email): make the help line readable in unthemed verification and recovery mail @leecalcote (#6660)
- fix(organizations): save the description sent to the organization update @leecalcote (#6659)
- fix(ui): keep schema-declared min and max on RJSF number fields @leecalcote (#6652)
- test(e2e): give real provider sign-ins their own budget and send the ngrok header only to tunnels @leecalcote (#6654)
- fix(email): name a custom-domain organization with no logo in the mail footer @leecalcote (#6658)
- fix(email): keep the organization name in mail after a theme reset @leecalcote (#6653)
- test(kratos): run the Kratos-database tests armed against the pinned Kratos schema @leecalcote (#6655)
- docs(testing): map per-organization SMTP handler files to TP-011 @yi-nuo426 (#6651)
- fix(ui): center the passkey button's key icon on its label with a gap @leecalcote (#6650)
- fix(oidc): write identity_id on linked OIDC credential identifiers @leecalcote (#6649)

## ⬆️ Dependencies

- build(deps): bump golang.org/x/oauth2 from 0.37.0 to 0.38.0 @dependabot (#6674)

### 👨🏽‍💻 Contributors

Thank you to our contributors for making this release possible:
@chellej, @craig-hollis, @ddeanwhitaker, @dependabot, @dependabot[bot], @ellison-matt, @jamieplu, @leecalcote, @marblom007, @pontusringblom, @winkletinkle and @yi-nuo426

