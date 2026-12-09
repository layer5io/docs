# v1.0.404

date: 2026-11-30



## What's Changed

- Sign unbranded (canonical-host) mail with the built-in product name \Layer5\ for the From display name and footer copyright, instead of the Provider Organization's live or internal name (#6569).
- Keep `OrganizationVars.Name` empty on the provider path so verification subjects stay \Verify your email address\.
- Clear `Name` when the reader organization is the Provider Organization itself, so a live internal name cannot reach the subject.
- Custom-domain tenant branding is unchanged and still uses the tenant organization's own name.
- Docs: AGENTS.md, the organization SMTP configuration, and the email runbook now describe this built-in product-name contract.

fix(email): sign provider-path mail with the built-in product name @yi-nuo426 (#6569)

### Contributors

Thank you to our contributors for making this release possible:
@leecalcote and @yi-nuo426


