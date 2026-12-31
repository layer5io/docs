---
title: Schedules
description: >
  How organization schedules run an action on a set time, and the YouTube subscribe action that subscribes a set of channels.
categories: [reference]
tags: [schedules]
---

A schedule is an organization's instruction to run one action at a set time, on a set recurrence, or as soon as it is armed. Schedules belong to an organization, can be linked to a workspace, and are read and written through the [REST API]({{< ref "cloud/reference/api-reference/rest.md" >}}).

## Fields

| Field | Meaning |
|---|---|
| `name` | Required. A label for the schedule. |
| `action` | Required. The action to run, such as `subscribe`. |
| `params` | The action's arguments, with `profile`, `platform` and `args` as typed members. |
| `runAt` or `recurrence` | When it runs once, or how often it repeats. `recurrence` is `once`, `hourly`, `daily`, `weekly`, `monthly` (a calendar month in `timezone`) or `every:N` (every N minutes). `timezone` is an IANA name and defaults to `UTC`. |
| `dryRun` | When `true`, the engine runs the action without engaging the platform. |
| `status` | `pending`, `scheduled` or `cancelled`. Cancelling keeps the schedule readable. Deleting removes it. |

A `PUT` changes only the members it sends. An explicit `null` clears a member.

## YouTube subscribe

The `subscribe` action subscribes to YouTube channels.

- **Platform:** `youtube`, or `all`, as one profile.
- **Target:** `target` is required. It takes channel IDs or channel URLs, and `@handle` URLs are accepted. A missing or whitespace-only target is refused with `400`.
- **Verbose:** `verbose` is an optional boolean the action takes.

Example body for `POST /api/schedules`:

```json
{
  "name": "Subscribe to the release channels",
  "action": "subscribe",
  "params": {
    "profile": "youtube-release-team",
    "platform": "youtube",
    "args": {
      "target": "https://www.youtube.com/@meshery"
    }
  },
  "recurrence": "once",
  "runAt": "2027-01-05T15:00:00Z"
}
```

Set `dryRun` to `true` to check what the schedule would do before it engages a channel.

### Approval

Subscribe is an ad-hoc engagement action. When the organization's plan requires publish approval, arming a subscribe schedule that is not a dry run needs the **Decide Content Item Approvals** key. Without it, the request is refused with `403` and nothing is stored. Pausing, cancelling or renaming a schedule never needs approval.

## Limits

The organization's plan sets how many schedules it can create each day, counted from UTC midnight. Schedules deleted during the day still count. A create past the limit is refused with `429` and a `Retry-After` header that gives the seconds until the next UTC midnight.
