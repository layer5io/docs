---
title: Scheduled analytics reports
description: >
  Mail a monthly or quarterly analytics report, as a PDF and a CSV file, to up to ten addresses on a schedule, on the Blowhorn Team plan.
weight: 20
categories: [reference]
tags: [extensibility]
---

A report schedule is a standing order to mail one of your organization's analytics reports. Each time it is due, Layer5 Cloud builds the report for the period that just ended and mails it to the addresses you list. It is included with the Team tier of Blowhorn analytics reports.

| Setting | Values |
|---|---|
| `cadence` | `monthly`, or `quarterly` (the calendar quarter that just ended) |
| `sendDay` | The day of the month, 1 to 28, from which the send is due |
| `format` | `pdf`, `csv`, or `both` |
| `scope` | One profile, or the whole workspace (the workspace scope also needs the Team workspace rollup) |
| `recipients` | One to ten addresses, each once, compared without regard to case |

An organization can keep up to 20 schedules. A schedule that is switched off (`enabled: false`) sends nothing until you switch it on.

## Who can manage schedules

Creating, changing and deleting a schedule takes the **Manage report schedules** permission. It is held by Team Admin, Workspace Admin, Organization Admin and Provider Admin roles, and not by a plain User. The report is read as the person who last saved the schedule, so it never shows more than that person may see. If that person leaves the organization, the next send fails with a reason that says so; edit the schedule to take it over.

## How the mail is sent

The message leaves through your organization's own mail relay when you have set one up, and through the provider's relay otherwise. Each recipient gets a separate message with the report attached and a link to unsubscribe.

## Unsubscribing

The link in each message opens a short page of Layer5 Cloud, in your organization's branding, that unsubscribes that one address from that one schedule when the recipient presses its button. The address stays unsubscribed for the life of the schedule, even if you remove it and add it again. Anyone can use their own link, with no sign-in. The link carries a secret, so it cannot unsubscribe anyone else.

## Failed sends

Every send is recorded on the schedule as `sent` or `failed`, with the reason when it failed. A failed send is tried once more at the next hourly check, mailing only the addresses it did not reach. If that also fails, the schedule shows `failed` and waits for the next period.

## If your plan changes

If your organization moves to a plan without scheduled reports, its schedules pause. Nothing is deleted, and you can still list and delete them. When a plan that includes the feature returns, they resume from the next send day, without mailing the periods missed while paused.

## API

| Request | Purpose |
|---|---|
| `GET /api/analytics/report-schedules` | List the organization's schedules |
| `POST /api/analytics/report-schedules` | Create a schedule |
| `GET /api/analytics/report-schedules/{reportScheduleId}` | Read one schedule |
| `PUT /api/analytics/report-schedules/{reportScheduleId}` | Replace a schedule's settings |
| `DELETE /api/analytics/report-schedules/{reportScheduleId}` | Delete a schedule |

Creating or changing a schedule on a plan below the Team tier answers HTTP 403 with a plan requirement that names the plans that include it. Send the organization in the `X-Current-Orgid` header, as for other organization routes. The full field list is in the [REST API Reference]({{< ref "cloud/reference/api-reference/rest.md" >}}).
