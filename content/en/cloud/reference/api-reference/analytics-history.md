---
title: Analytics history
description: >
  Six read-only Layer5 Cloud API endpoints that return your organization's analytics history, their filters and cursor paging, and how far back the history goes.
weight: 10
categories: [reference]
tags: [extensibility]
---

Layer5 Cloud keeps a history of the figures Blowhorn collects for your organization's pages and profiles, such as followers, impressions and reactions. Six read-only endpoints return that history. Use them to draw a chart, rank posts or copy the figures into your own reports. They are available in Layer5 Cloud v1.0.430 and later.

## Endpoints

| Endpoint | Returns | Array in the response | Order |
|---|---|---|---|
| `GET /api/analytics/metric-subjects` | The pages and profiles whose figures are kept | `metricSubjects` | `platform`, `kind`, `externalRef` |
| `GET /api/analytics/metric-definitions` | The catalog of figures each platform can report | `metricDefinitions` | `platform`, `subjectKind`, `scope`, `key` |
| `GET /api/analytics/metric-daily` | Each subject's figures for each day | `metricDaily` | `subjectId`, `day` |
| `GET /api/analytics/activities` | Posts, videos, submissions, comments and releases with their latest figures | `activities` | Newest first, or by `rankBy` |
| `GET /api/analytics/activity-readings` | One activity's figures on each day it was read | `activityReadings` | `readingDate`, oldest first |
| `GET /api/analytics/metric-rollups` | Stored figures for weeks, months, quarters, years and windows a platform reports | `metricRollups` | `subjectId`, `periodStart`, `origin`, `windowDays` |

Start with `metric-subjects`. The `id` of a subject is the `subjectId` that the other reads take. The `id` of an activity is the `activityId` that `activity-readings` takes.

Figures are in `values`, or in `latestValues` on an activity. Both are keyed by the `key` of a `metric-definitions` row. A figure that was not reported is absent, never zero.

A definition whose `shape` is `topList` is a ranked list of at most 10 entries, such as the sites that send visitors to a repository. A daily row carries it in `topLists` and not in `values`.

The `kind` of the definition says how to combine a figure over time:

| `kind` | Meaning | Over several days |
|---|---|---|
| `flow` | A day's amount | Add the days |
| `stock` | A level at one moment | Do not add |
| `cumulative` | A running total | Use the latest reading |
| `window` | A period as the platform measured it, such as a distinct count or a rate | Do not add |

The endpoints are described field by field in the [REST API Reference]({{< ref "cloud/reference/api-reference/rest.md" >}}).

## Access

Send a [token]({{< ref "cloud/concepts/identity-and-security/tokens.md" >}}) in the `Authorization` header and the organization in the `X-Current-Orgid` header. See [Specifying Organization Context]({{< ref "cloud/reference/api-reference/_index.md#specifying-organization-context" >}}).

Every read except `metric-definitions` returns only the rows of that organization and needs the View Ledger Entries permission there. The catalog is the same for every organization, so any signed-in caller can read `metric-definitions`.

A [keychain-scoped token]({{< ref "cloud/concepts/identity-and-security/tokens.md#limit-a-token" >}}) needs a keychain that holds View Ledger Entries for all six reads, `metric-definitions` included. The Analytics View keychain holds it.

| Request | Response |
|---|---|
| The token is missing or invalid | HTTP 401 |
| You do not hold View Ledger Entries in the organization | HTTP 403 |
| The organization is not one of yours, or `activityId` is not an activity of the organization | HTTP 404 |
| No organization is named or selected, and you belong to more than one | HTTP 409 with code `organization_selection_required`. Send the `id` of one of the `choices` in `X-Current-Orgid`. |

## Filters

| Endpoint | Required | Optional |
|---|---|---|
| `metric-subjects` | None | `platform`, `kind` (`page` or `profile`), `profileId` |
| `metric-definitions` | None | `platform`, `subjectKind` (`page` or `profile`), `scope` (`account` or `activity`) |
| `metric-daily` | None | `subjectId`, `platform`, `since`, `until` |
| `activities` | None | `subjectId`, `platform`, `kind` (`post`, `video`, `submission`, `comment` or `release`), `contentItemId`, `platformRef`, `since`, `until`, `rankBy` |
| `activity-readings` | `activityId` | `since`, `until` |
| `metric-rollups` | `grain` (`week`, `month`, `quarter`, `year` or `window`) | `subjectId`, `platform`, `origin` (`computed` or `reported`), `since`, `until`, `allRevisions` |

- `platform` takes the lower case name of a platform, such as `linkedin`, `github` or `hn`.
- `subjectId` can be repeated to name up to 200 subjects, as in `?subjectId=<id>&subjectId=<id>`.
- `rankBy` takes the key of a figure, such as `impressions`, and sorts activities by its latest value, highest first. It requires `since`. It never filters: activities without the figure come last.
- `metric-rollups` returns only the latest revision of each period. Send `allRevisions=true` to get every revision.

### Dates

`since` and `until` are days in the form `YYYY-MM-DD`. Both are inclusive. What they compare depends on the endpoint:

| Endpoint | Compared with | Which day it is |
|---|---|---|
| `metric-daily` | `day` | The platform's reporting day, which can be ahead of UTC |
| `activities` | `publishedAt` | The UTC calendar day |
| `activity-readings` | `readingDate` | The day the figures were true as of |
| `metric-rollups` | `periodStart` | The first day of the period. Weeks start on Monday. |

- A post published late in the evening in New York belongs to the next day in UTC. Convert your local day before you filter `activities`.
- `metric-rollups` returns the periods that start in the range. With `grain=month` and `since=2026-12-15`, December 2026 is left out.

## Paging

All six endpoints page by cursor. They do not take `page` or `pageSize`.

| Parameter | Rule |
|---|---|
| `limit` | Optional, 1 to 500. The default is 100. |
| `cursor` | The `nextCursor` of the previous page. Omit it for the first page. |

This script prints every daily row of December 2026 for your LinkedIn pages and profiles. It needs `curl` and `jq`.

```bash
next=()
while true; do
  page=$(curl -sS --fail-with-body -G "https://cloud.layer5.io/api/analytics/metric-daily" \
    -H "Authorization: Bearer <token>" \
    -H "X-Current-Orgid: <organization-id>" \
    --data-urlencode "platform=linkedin" \
    --data-urlencode "since=2026-12-01" \
    --data-urlencode "until=2026-12-31" \
    --data-urlencode "limit=500" \
    "${next[@]}") || { printf '%s\n' "$page" >&2; break; }

  printf '%s\n' "$page" | jq -c '.metricDaily[]'

  cursor=$(printf '%s\n' "$page" | jq -r '.nextCursor // empty')
  [ -n "$cursor" ] || break
  next=(--data-urlencode "cursor=$cursor")
done
```

A page looks like this:

```json
{
  "metricDaily": [
    {
      "organizationId": "5f0c2a52-6c0b-4a53-9d5e-0c8f4a1f7b10",
      "subjectId": "a3d1f6de-2b64-4a0e-8c1f-6f0f3c9f2e77",
      "day": "2026-12-01",
      "values": {
        "newTotal": 14,
        "impressions": 2310,
        "clicks": 87
      },
      "source": "export",
      "readAt": "2026-12-03T09:12:44Z",
      "createdAt": "2026-12-03T09:12:45Z",
      "updatedAt": "2026-12-03T09:12:45Z"
    }
  ],
  "historyWindow": {
    "days": 730,
    "earliestShown": "2025-01-01",
    "earliestKept": "2026-03-14",
    "narrowed": false,
    "followersAtStart": null
  },
  "nextCursor": null
}
```

- Stop only when `nextCursor` is `null`. A page can hold fewer rows than `limit` and still have more after it.
- Send the cursor back unchanged and with the same filters. Do not build or parse one.
- A cursor the server did not issue, or one sent with different filters, is refused with HTTP 400. Start again without `cursor` to change a filter.
- A row recorded while you page is never skipped or read twice. The exception is `rankBy`. A ranked list follows figures that change, which means a row can be skipped or read twice. Take the top rows from one page or read the unranked order.

## Retention

Layer5 Cloud keeps the rows of `metric-daily` and `activity-readings` for the current month and the 24 months before it. A daily job deletes older rows one whole month at a time. In January 2027, the oldest month kept is January 2025.

Copy the figures out if you need them for longer.

### The history window

Your organization's plan also sets how many days back a read can show. From Layer5 Cloud v1.0.433, `metric-daily`, `activities`, `activity-readings` and `metric-rollups` enforce it and describe it in `historyWindow`:

| Field | Meaning |
|---|---|
| `days` | How many days back from today (UTC) the plan lets a read show. With `0`, nothing before today is shown. `999999999999` means unlimited. |
| `earliestShown` | The first day the read can show: today (UTC) minus `days`, and never before 1970-01-01. |
| `earliestKept` | The earliest day kept for what the read selects, whether the plan shows it or not. `null` when nothing is kept. |
| `narrowed` | `true` when the plan hid kept rows that are in your date range. |
| `followersAtStart` | The follower count as of `earliestShown`, summed over the subjects the read selects. `null` when there is none. Use it as the starting point of a chart. |

Read `days` from the response. Do not build a number of days into your client.

### What you see past the window

A date before the window is not an error. The rows are left out and the response is still HTTP 200.

| Request | What you get |
|---|---|
| `since` is before `earliestShown` | The rows from `earliestShown` on |
| The whole range is before `earliestShown` | An empty array |
| A rollup period that starts before `earliestShown` | The period is left out whole, never trimmed |
| An activity with no `publishedAt` | It is shown or hidden by the UTC day of its `createdAt` |

When a range comes back short or empty, check `narrowed`. If it is `true`, older rows are kept but your plan does not show them. If it is `false`, the plan hid nothing in your range. Compare `since` with `earliestKept` to see where the kept history begins.

## Follower and content metrics

`GET /api/analytics/follower-metrics` and `GET /api/analytics/content-metrics` no longer return `sourceFile`, the name of the export file a row was read from. Remove the field from any client that reads it. The REST API Reference still lists it as an optional field of both.
