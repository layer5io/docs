# Tokens


> API Tokens are used to authenticate to Layer5 Cloud's REST API. Generated on your user account's security tokens page or through the API. Tokens can be limited to keychains, given an expiry, and revoked at any time.



## What tokens are

An API token lets software act as you. Scripts, CI/CD pipelines, `mesheryctl`, and other Meshery clients present it to Layer5 Cloud instead of signing in through a browser. Because a token carries your full authority unless you limit it, and stays valid until you delete it unless you give it an expiry, deciding how many tokens to create, who holds them, and when to delete them is a security decision.

A token is a credential bound to your user account. A client sends it as a bearer token in the `Authorization` header of each request. The [Cloud API reference](https://docs.layer5.io/cloud/reference/api-reference/) shows the exact form.

A token reaches every organization you belong to unless you bind it to one when you create it. Each request chooses the organization it runs in, so a single pipeline token can act in several organizations if you are a member of each. See [Specifying Organization Context](https://docs.layer5.io/cloud/reference/api-reference/#specifying-organization-context).

Layer5 Cloud does not record permissions inside the token. It evaluates your roles at the moment of each call, in the organization of that request. A token created on the Tokens tab can do everything you can do. To give automation narrower authority, create its token through the API and limit it to one or more keychains, such as Content View for read-only access to content. Such a token holds only the keys of those keychains that you also hold. You can also bind it to one organization and give it an expiry. See [Limit a token](#limit-a-token).

<div class="alert alert-custom docs-alert docs-alert--custom" style="border-color: #3772ff;" role="alert">
  <h4 class="alert-heading" style="color: #3772ff;">API Tokens Belong to Your User Account</h4>
  Layer5 Cloud API tokens belong to your user account, not to a specific organization. Unless a token is bound to one organization, a single API token provides access to all organizations you are a member of, similar to how <a href="https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/managing-your-personal-access-tokens">GitHub Personal Access Tokens</a> work. For users who belong to multiple organizations, see <a href="https://docs.layer5.io/cloud/reference/api-reference/#specifying-organization-context">Specifying Organization Context</a> in the REST API documentation to learn how to control which organization your API requests operate on.
</div>


## Access tokens

Layer5 Cloud REST API uses [OAuth 2.0](https://oauth.net/2/) access tokens for authentication and authorization. Access tokens are opaque tokens that conform to the OAuth 2.0 framework. They are used to authenticate requests to Layer5 APIs and are associated with a user account.

A token remains valid until it is deleted, unless it was given an expiry when it was created. Layer5 Cloud checks the expiry on every request and refuses an expired token the same way it refuses a deleted one. Tokens created on the Tokens tab never expire. This differs from [sessions](https://docs.layer5.io/cloud/concepts/identity-and-security/sessions/), which Layer5 Cloud creates at each sign-in and which lapse on their own. A token is the right credential for unattended automation. A session is the right one for a person at a browser.

- **Role changes apply at once.** When an administrator grants or removes a role, the next request made with your token reflects the change.
- **Removing the user ends the token.** If your account is disabled or deleted, Layer5 Cloud refuses every request that presents your tokens.

## Privilege Scoping

API tokens in Layer5 are **identity-scoped**. A token carries the privileges, roles, and permissions of your user account within the organization and environment selected by the request context.

Users can have different roles and permissions in different organizations, meaning a token does not grant one uniform privilege set across every organization.

A **keychain-scoped** token carries less. In each organization, it holds your keys there that are also in one of its keychains. A scope only narrows: it never gives a token a key you do not hold. For example, a token limited to the Content View keychain can read content items, and only in the organizations where you can read them yourself. Creating a token with a scope is described in [Limit a token](#limit-a-token).

## Creating tokens

You can create a token for your user account at any time, and revoke it at any time. Every token has a name, which is required. The Tokens tab also asks for a purpose. Both are labels. They appear in your token list and help you recognize each token later, and they have no effect on what the token can do. Name the consumer (for example, `ci-snapshots`) and state what it does in the purpose.

The Tokens tab creates an unrestricted token for your user account: it carries your full authority and never expires. The tab has no keychain, organization, or expiry setting. To limit a token, create it through the API, as described in [Limit a token](#limit-a-token). The list shows the ID, name, purpose, and creation date. It does not show a token's keychains or expiry, and it never shows the token value. The list is searchable and sortable, and shows the newest tokens first by default.

See [Tokens](https://cloud.layer5.io/security/tokens) in Layer5 Cloud.

### Before you start

- You need the **Create Token** permission to create a token in the interface. User, Team Admin, Workspace Admin, Organization Admin, and Provider Admin hold it by default. A user without it sees the create control disabled.
- You need **View Tokens** to open the Tokens tab. Every default user role holds it.
- Decide which consumer gets this token. Create one token per consumer so you can revoke one without breaking the others.

Open the Tokens tab under Security and start a new token. Enter a name and a purpose.

## Limit a token

A token created through the API can carry limits that the Tokens tab does not offer. Send them as a JSON body with `POST /api/identity/tokens`. Each field is optional:

| Field | Effect | Layer5 Cloud |
| --- | --- | --- |
| `keychainIds` | Limits the token to these keychains. In each organization, the token holds only your keys there that are also in one of these keychains. | v1.0.398 and later |
| `organizationId` | Binds the token to this one organization. Requires `keychainIds`. | v1.0.413 and later |
| `expiresAt` | An RFC 3339 time in the future. From that time on, Layer5 Cloud refuses the token. | v1.0.398 and later |

This request creates a token that can only read content, only in one organization, until the end of June 2027:

```bash
curl -X POST \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{
        "keychainIds": ["8108fb73-4fb2-4b57-87e7-6e18cb540b4b"],
        "organizationId": "<organization-id>",
        "expiresAt": "2027-07-01T00:00:00Z"
      }' \
  "https://cloud.layer5.io/api/identity/tokens?name=content-reader"
```

The `<token>` that creates it must itself have no keychains. `8108fb73-4fb2-4b57-87e7-6e18cb540b4b` is the Content View keychain. Replace the `expiresAt` value with a time in the future: once that time has passed, Layer5 Cloud refuses the request with `400`.

The answer is `201` with the new token in `tokens[0]`. It carries the token value in `accessToken`, and `keychainScoped`, `keychainIds`, `organizationId`, and `expiresAt` as Layer5 Cloud stored them. The token list and the download return the same fields. The Tokens tab does not show them.

The limits are set once, when the token is created. No request changes a token's keychains, organization, or expiry later. To change them, create a new token with the limits you want and delete the old one.

### Choose keychains

Name any keychain you can see: a default keychain, or one you created. `GET /api/auth/keychains?search=<name>` returns a keychain's ID, and `GET /api/auth/keychains/{keychainId}/keys` lists the keys it holds. See [Keychains](https://docs.layer5.io/cloud/concepts/identity-and-security/keychains/).

Thirteen default keychains each hold the permissions of one access scope. Twelve of them exist only to limit tokens, and no role holds them. Platform Read is the exception: User, Team Admin, Workspace Admin, Organization Admin, and Provider Admin hold it as shipped, as described below the table.

| Keychain | ID | Access scope |
| --- | --- | --- |
| Account View | `d33444c0-59b2-42e2-9f14-e9ce9ead9206` | `account:read` |
| Analytics View | `1c6ab8f1-afae-4fb8-baec-ca6fb15e0118` | `analytics:read` |
| Connection View | `2c6d7797-aff8-431c-90aa-36971b871e88` | `connections:read` |
| Content View | `8108fb73-4fb2-4b57-87e7-6e18cb540b4b` | `content:read` |
| Content Edit | `f6f0a84a-29f5-4dd4-ba0c-b9c300429406` | `content:write` |
| Control Edit | `b026c428-9bfa-4610-9b02-6103b9044d14` | `controls:write` |
| Event View | `25b6fbbb-6f83-43f9-a2d6-d5b722113665` | `events:read` |
| Profile View | `1181c826-4de3-4356-a3d2-80710d73afce` | `profiles:read` |
| Profile Edit | `90b3317a-2ab7-4680-944c-2b70fc7c3513` | `profiles:write` |
| Request View | `50935dbb-be86-4d4e-9c11-26edfa9263ab` | `approvals:read` |
| Schedule View | `e3d90ac5-2bfa-4e5d-b7e8-356d3a258698` | `schedule:read` |
| Schedule Edit | `7d41ff30-4224-4724-a944-9f9b9d7bbe68` | `schedule:write` |
| Platform Read | `98cd7cf3-98b1-42b0-ad15-280fec13037b` | `platforms:read` |

Platform Read holds one key, Read Reddit, which lets a keyword watch read Reddit through your signed-in browser. Creating or arming a watch whose platform is `reddit`, `all`, or left out, and claiming one to run, needs that key. Watches on other platforms do not. Because those roles hold Platform Read as shipped, a token without keychains can run Reddit watches wherever you can. A keychain-scoped token can run them only if one of its keychains holds Read Reddit, as Platform Read does. A user keeps Read Reddit while any keychain of any role they hold in the organization carries it. Taking Platform Read off a role is a Provider Admin action, and because roles are global it changes that role for every user who holds it, in every organization. As shipped, Platform Read holds only Read Reddit, so removing it takes nothing else away, unless a Provider Admin has added keys to it. To stop one user from reading Reddit, give them only roles with no keychain that carries Read Reddit. A Provider Admin holds every key whatever their roles' keychains. Platform Read arrived in Layer5 Cloud v1.0.420.

A token holds its keychains' current keys. If a Provider Admin adds a key to one of them, the token can use that key wherever you hold it. If every keychain of a token is deleted, the token holds no keys.

To see what a token can do in an organization, call `GET /api/identity/orgs/{orgId}/users/keys` with it. The answer lists only the keys the token holds there.

### Bind to one organization

A keychain-scoped token without `organizationId` holds its keys in every organization where you hold them. With `organizationId`, it holds them in that organization only:

- Every permission check in another organization fails.
- Requests that answer across all your organizations, such as reading your profile, your events, or your connections, are refused.
- If the organization is deleted, the token holds no keys.

Layer5 Cloud creates a bound token only when you are a member of the organization, or a Provider Admin, and you hold every key of the named keychains there. Otherwise it answers `400` and creates nothing. The answer is the same whether or not the organization exists.

### Set an expiry

An expiry applies to any token, with or without keychains. Once `expiresAt` passes, Layer5 Cloud refuses the token with `401`, as it does a deleted token. The expired token stays in your token list, with its `expiresAt`, until you delete it.

### What Layer5 Cloud refuses

Layer5 Cloud answers `400` and creates no token when the body:

- sends `keychainIds` as an empty list
- names a keychain that does not exist, was deleted, or belongs to another account
- sends `organizationId` without `keychainIds`
- sends an `expiresAt` that is not in the future
- contains a field Layer5 Cloud does not recognize, so a misspelled field never produces a token without the limit you asked for

A keychain-scoped token is itself limited in what it can ask for:

- It cannot create tokens. `POST /api/identity/tokens` and `GET /api/identity/tokens/infinite` refuse it with `403`.
- It cannot create or change roles, keychains, or permission keys, or which keychains a role holds, so it cannot widen its own scope.
- A route that checks no permission key refuses it with `403` and the message `This token is restricted to keychains and cannot be used for this request`.
- Meshery Server does not support it, because it does not apply a token's keychains. Layer5 Cloud refuses to confirm a keychain-scoped token when asked (`POST /introspect` answers `401`), and refuses each request Meshery Server makes that the keychains do not cover. Give Meshery Server, and clients that connect through it such as `mesheryctl`, a token without keychains.

## Using tokens

To use a token to authenticate to Layer5 Cloud's REST API, pass the token as a Bearer token in the Authorization header of your HTTP request:

```bash
curl -H "Authorization: Bearer <token>" \
  -H "X-Current-Orgid: <organization-id>" \
  https://cloud.layer5.io/api/environments
```

The token authenticates you, not an organization. It reaches every organization you belong to, unless it is bound to one. Name the organization for each request with the `X-Current-Orgid` header. Layer5 Cloud reads that header name only. See [Specifying Organization Context](https://docs.layer5.io/cloud/reference/api-reference/#specifying-organization-context).

An unrestricted token can do what you can do in that organization. A keychain-scoped token can do only the part of that its keychains allow. If your role changes, the token's reach changes on the next request.

For GitHub Actions, store the token as a repository secret. See [Use GitHub Actions](https://docs.layer5.io/cloud/guides/integrations/github-actions/).

## Deleting tokens

Deleting a token is how you revoke it. Revocation takes effect immediately and cannot be undone. A deleted token cannot be downloaded again, and every request that presents it fails. There is no way to restore a deleted token. Anything still authenticating with it will start failing, so replace it with a newly created token first if it is in use.

Layer5 Cloud checks revocation on every request. If it cannot complete that check, it refuses the request rather than accept a token that might be revoked.

To delete a token:

1. Go to the [Tokens](https://cloud.layer5.io/security/tokens) page in Layer5 Cloud. Each row shows the token's **ID**, **Name**, **Purpose**, and **Creation Date**.
2. Find the token you want to remove. The list is searchable and sortable, and shows the newest tokens first by default.
3. Click the **trash can** icon in that row's **Actions** column.
4. Confirm in the **Delete Token** dialog, which names the token it is about to delete. Click **Proceed**.

A confirmation notification reports the deleted token by name. The deletion appears as an event in your audit log.

You can delete only your own tokens. The server does not let another user, including a Provider Admin, delete a token for its owner. The owner of a leaked token must revoke it.

<div class="alert alert-custom docs-alert docs-alert--custom" style="border-color: #3772ff;" role="alert">
  <h4 class="alert-heading" style="color: #3772ff;">Permissions Required</h4>
  Deleting a token in the interface requires the <strong>Delete Token</strong> key, which Organization Admin and Provider Admin hold by default. Without it the trash can icon is disabled. See <a href="https://docs.layer5.io/cloud/concepts/identity-and-security/keys/">Keys</a>.
</div>


<div class="alert alert-custom docs-alert docs-alert--custom" style="border-color: #3772ff;" role="alert">
  <h4 class="alert-heading" style="color: #3772ff;">Sessions Are Deleted the Same Way</h4>
  Your browser sign-ins are represented by their own tokens and are listed on the <a href="https://cloud.layer5.io/security/sessions">Sessions</a> page rather than here. There the same action is presented as <strong>Logout</strong> instead of Delete, and it ends that session. See <a href="https://docs.layer5.io/cloud/concepts/identity-and-security/sessions/">Sessions</a>.
</div>


<div class="alert alert-primary docs-alert docs-alert--primary" role="alert">
  <h4 class="alert-heading">Permissions are enforced by the interface</h4>
  The interface requires Create Token, Delete Token, and Download Token. The Layer5 Cloud server accepts requests to create and delete your own tokens without checking those keys. The restriction is current behavior, not a security boundary. See <a href="https://docs.layer5.io/cloud/reference/#permission-keys">security permission keys</a>.
</div>


## Get the token value

Download the token from its row in the list. This needs the **Download Token** permission, which User, Team Admin, Workspace Admin, Organization Admin, and Provider Admin hold by default.

The download is a JSON file named `token_<id>.json` in the format Meshery clients read:

```json
{
  "meshery-provider": "Layer5",
  "token": "<token>"
}
```

You can download a live token again at any time. A revoked token cannot be downloaded. Treat the file like a password: put the `token` value in your CI secret store and delete the file. Anyone who obtains the file can act as you.

The token list never shows a token's value. Creating, downloading, and deleting a token each write an audit event, so your organization's audit trail records who generated a token, who retrieved it, and who revoked it.

## List your tokens over the API

A script can list the tokens your account holds, for example to find old ones before rotating:

```bash
curl -H "Authorization: Bearer <token>" \
  "https://cloud.layer5.io/api/identity/tokens?purpose=ci-snapshots"
```

The answer lists each token's ID, name, purpose, and creation date, never its value. `purpose` keeps only tokens created with exactly that purpose, matched case-sensitively. Leave it out to list every token. `search` matches part of a name or purpose. The list holds API tokens unless you send `isOauth=true`, which lists sign-in sessions instead.

Desktop clients that sign in through Layer5 Cloud create their token with the client's name as its purpose, so the same filter lists the tokens a client created for itself.

A desktop client uses one token for every organization you use it with. Switching the client to another organization, or removing its device from one organization, leaves the token working for the organizations the device still uses. The token is revoked once the device is removed from the last of them, or when you sign the client out.

## Rotate a token

To rotate a token without downtime, create the replacement first, switch each consumer to it, then delete the old token.

Rotate on a schedule you set, and whenever a person with access to the secret leaves. Layer5 Cloud has no built-in rotation, so rotate in three steps:

1. Create a new token for the same consumer.
2. Update the consumer to use the new token and confirm it works.
3. Revoke the old token.

Revoking last keeps the consumer running the whole time. Revoke at once if a token value leaked.

To make sure a token stops working by a date, give it an expiry when you create it through the API. See [Set an expiry](#set-an-expiry). Layer5 Cloud does not create the replacement for you.

## Who can manage tokens by default

Each action on the Tokens tab is governed by a [key](https://docs.layer5.io/cloud/concepts/identity-and-security/keys/). Provider Admin holds every key. With the default roles:

- **View Tokens**, which opens the Tokens tab, is held by every default user role.
- **Download Token** is held by User, Team Admin, Workspace Admin, and Organization Admin.
- **Create Token** is held by User, Team Admin, Workspace Admin, Organization Admin, and Provider Admin.
- **Delete Token** is held by Organization Admin and Provider Admin only. For every other role, the interface disables the delete control.

Every token action applies only to your own tokens. You cannot list, download, or delete another user's token. The list shows your own tokens and never the token value.

Roles that hold the keys come from the default keychains: View Tokens sits in User View, Delete Token in Security Management, and Create Token and Download Token in Security Management and User Edit.

<div class="alert alert-custom docs-alert docs-alert--custom" style="border-color: #EBC017;" role="alert">
  <h4 class="alert-heading" style="color: #EBC017;">Current behavior: token create and delete requests are not checked against the keys</h4>
  The Layer5 Cloud server allows any signed-in user to create and delete their own tokens through the API. It does not check the Create Token or Delete Token keys on those requests. Withholding those keys hides the controls in the interface. It does not prevent a user from minting a token. Approving a desktop app or CLI sign-in is different: the server requires Create Token in at least one organization you belong to. The organization you have selected, or the one a custom domain belongs to, does not matter, so a member of a child organization can approve a sign-in on its parent&rsquo;s custom domain.
</div>


A Provider Admin can mint a token on behalf of another account. That token appears in the account holder's token list, and the account holder can revoke it.

## Troubleshooting

| Symptom | Cause | Fix |
| --- | --- | --- |
| The create control is disabled | You lack Create Token in the selected organization. | Ask an Organization Admin to create the token or to grant the key through a role. |
| `401` with "user must be logged in to perform this operation" | The token was revoked, has expired, is malformed, or the header is wrong. | Check the header reads `Authorization: Bearer <token>`. If it does, create a new token. |
| `403` on a specific action | You lack the permission for that action in the organization named by `X-Current-Orgid`. | Check your role in that organization. See [Default Permissions](https://docs.layer5.io/cloud/reference/default-permissions/). |
| A token worked before and now fails | The token was revoked, its expiry passed, or its owner account was removed. | Create a new token from an active account and replace it in the consumer. |
| `403` with "This token is restricted to keychains and cannot be used for this request" | The token is keychain-scoped, and the route checks no permission key its keychains could hold. | Use a token without keychains for this request. |
| Meshery Server fails with a token that works for your script | The token is keychain-scoped. Meshery Server does not apply a token's keychains, and Layer5 Cloud refuses the requests they do not cover. | Give Meshery Server a token without keychains. |

## Practices that limit risk

- **Create one token per consumer.** A separate token for each pipeline, script, or Meshery Server lets you revoke one without breaking the others.
- **Name each token after its consumer.** The name is the only way to tell tokens apart in the list.
- **Limit automation to what it needs.** For a consumer that calls the REST API directly, create the token through the API with only the keychains it needs, bound to its organization, with an expiry. See [Limit a token](#limit-a-token).
- **Delete a token when its consumer is retired.** A token without an expiry remains a live credential until you delete it.

Manage your tokens at [cloud.layer5.io/security/tokens](https://cloud.layer5.io/security/tokens).

## Token endpoints

Paths sit under `/api` unless noted. Success responses are JSON unless stated. A missing, revoked, or expired credential returns `401` with a JSON body such as `{"error": "user must be logged in to perform this operation", "code": "meshery_cloud-1162", "severity": "alert"}`. The `code` depends on the cause. See [Errors](https://docs.layer5.io/cloud/reference/api-reference/#errors). When Layer5 Cloud cannot read the revocation record, it refuses the request rather than accept a token it cannot check.

| Method and path | Who may call | Behavior |
| --- | --- | --- |
| `POST /identity/tokens?name=&purpose=` | Signed-in user | Creates a token for the caller. `name` is required: an empty name returns `400` with `Token name missing.` `purpose` is optional. An optional JSON body with `keychainIds`, `organizationId`, and `expiresAt` limits the token. An invalid body returns `400` and creates nothing. See [Limit a token](#limit-a-token). Answers `201` with the new token, including its value. A keychain-scoped token is refused with `403`. Writes a create event. |
| `GET /identity/tokens?isOauth=` | Signed-in user | Lists your tokens or sessions. Default order: newest first. `search` matches name and purpose. `purpose` matches exactly, case-sensitively. The response never contains token values. Each token's `keychainScoped`, `keychainIds`, `organizationId`, and `expiresAt` appear when they are set. `isOauth=false` selects API tokens. `isOauth=true` selects sessions. |
| `GET /identity/tokens/{id}` | Token owner | Returns the token for download, with the same limit fields as the list. Returns `404` for an unknown or revoked token and `400` for a malformed id. Writes a download event. |
| `DELETE /identity/tokens?tokenId=` | Token owner | Revokes the token or session. A malformed id returns `400` with `invalid token id`. An unknown or already-deleted id returns `400` with `tokens does not exist`. Writes a delete event. |
| `GET /identity/tokens/infinite?userId=&provider=` | Provider Admin | Issues a non-expiring token without keychains for another account. The token is listed under that account. Others, and any keychain-scoped token, receive `403`. |

## Audit events

| Action | Event |
| --- | --- |
| Create a token | `<email> generated token <name>` (category token, action create) |
| Download a token | `Token <name> downloaded` (category token, action download). A failed download is also recorded, with an error severity. |
| Delete a token or log out a session | `<email> revoked token <name>` (category token, action delete) |

