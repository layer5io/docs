# v1.0.426

date: 2026-12-19



- fix(auth): mail a command-line signup its code with no link @leecalcote (#6828)
- fix(content-items): normalize data.platform on write and migrate stored rows @leecalcote (#6827)
- fix(entitlement): limit the Blowhorn service organization by no plan @leecalcote (#6825)
- fix(deps): import Docker Compose files on a server without ~/.meshery @leecalcote (#6823)
- fix: make git-hooks verify commit-msg behavior instead of comparing config @suttonskate (#6631)
- [Chore]: Update to Sistent v0.25.2 @l5io (#6822)
- [Auth] Resend code skips HTML5 validation; mail scanners can no longer redeem verification links @leecalcote (#6618)

## ⬆️ Dependencies

<details>
<summary>4 changes</summary>

- build(deps): bump github.com/oapi-codegen/runtime from 1.8.0 to 1.10.0 @dependabot (#6672)
- build(deps): bump github.com/mattn/go-sqlite3 from 1.14.53 to 1.14.55 @dependabot (#6670)
- build(deps): bump go.opentelemetry.io/otel/trace from 1.47.0 to 1.48.0 @dependabot (#6671)
- build(deps): bump golang.org/x/text from 0.44.0 to 0.45.0 @dependabot (#6673)
</details>

### 👨🏽‍💻 Contributors

Thank you to our contributors for making this release possible:
@dependabot, @l5io, @leecalcote and @suttonskate

