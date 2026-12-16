---
title: Blowhorn desktop reads
description: >
  Three read-only Layer5 Cloud API routes that give the Blowhorn desktop app its start-up view, its posts and routines, and a token that says when to refresh.
weight: 10
categories: [reference]
tags: [extensibility]
---

The Blowhorn desktop app reads what it shows from three routes. Each answer comes from one consistent snapshot of your organization's data, so its parts always agree with each other.

| Route | Returns |
|---|---|
| `GET /api/blowhorn/desktop/shell` | Your organization's profiles and their linked accounts, members, preferences, the schedule pause, and counts |
| `GET /api/blowhorn/desktop/activity?view=posts` | One page of posts, each with its schedule and its live claim |
| `GET /api/blowhorn/desktop/activity?view=routines` | One page of routines (schedules), most recently updated first |
| `GET /api/blowhorn/desktop/revision` | Only the `revision` token |

The routes are described field by field in the [REST API Reference]({{< ref "cloud/reference/api-reference/rest.md" >}}).

## Organization

Send the organization in the `X-Current-Orgid` header. See [Specifying Organization Context]({{< ref "cloud/reference/api-reference/_index.md#specifying-organization-context" >}}).

| Request | Response |
|---|---|
| The header is not an organization ID | HTTP 400 with code `meshery_cloud-3985` |
| No header, and you belong to more than one organization | HTTP 409 `organization_selection_required` |
| An organization you do not belong to, or one that does not exist | HTTP 404 with code `meshery_cloud-3986`. The response is the same in every case. |

## Permissions

The shell is never refused for a missing permission. Instead, it leaves out the part that permission guards and names it in `withheld`:

| Part | Needs | If missing, `withheld` includes |
|---|---|---|
| Schedule pause, routines count | View Schedules | `stop`, `routines` |
| Posts count | View Content Items, and a plan with Blowhorn browser automation | `posts` |

Without View Profiles, the shell lists only your own profiles and the profile that represents you. A profile's accounts are listed when you may see them, and its `accountsVisible` field says so. Accounts never include a credential.

The activity route needs View Content Items and the plan feature for `view=posts`, and View Schedules for `view=routines`. A post's schedule is included only with View Schedules, and its claim only with View Claims. A left-out part is named in `withheld`.

## Paging the activity

| Parameter | Rule |
|---|---|
| `view` | Required, once: `posts` or `routines` |
| `limit` | Optional, 1 to 500. The default is 100. |
| `cursor` | The `nextCursor` from the previous page of the same view |

A page that has more after it carries `nextCursor`. Any other value is refused with HTTP 400 and code `meshery_cloud-3985`.

## Knowing when to refresh

Every answer carries a `revision` token. It changes when anything these routes return changes: a profile, an account, a member, a post, a routine, a preference, or a claim being taken, renewed, released or expiring.

Poll `GET /api/blowhorn/desktop/revision`, which is cheap. Read the shell and activity again only when the token changes. The token does not change when your permissions change, so your client still needs to read the shell when it starts.

Responses are sent with `Cache-Control: private, no-store`.

## Rate limit

All three routes share the `blowhorn_desktop` family. See [Rate limits]({{< ref "cloud/reference/api-reference/rate-limits.md" >}}).
