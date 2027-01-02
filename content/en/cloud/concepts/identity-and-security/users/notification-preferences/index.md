---
title: Notification Preferences
description: Manage your notifications on Layer5 Cloud
weight: 20
categories: [identity]
tags: [users]
aliases:
  - /cloud/identity/users/notification-preferences/
  - /cloud/guides/account/notification-preferences/

---

Layer5 Cloud sends email when something happens that involves you: you earn a badge, your role changes, someone comments on your design. Notification preferences decide which of those emails reach you. Preferences belong to your account, so they apply in every organization you belong to.

Email is the only channel. Layer5 Cloud has no per-event choice between email and another channel.

You need the **View Profile** permission, which the default user role holds. The preferences are on your own account, and you cannot set them for anyone else.

## To change the notification preferences

1. Sign into [Layer5 Cloud](https://cloud.layer5.io).
2. Open your account and the Preferences tab, at <https://cloud.layer5.io/account/preferences>.

How the controls behave:

- **Everything is on until you turn it off.** A new account receives every notification. You opt out of the ones you do not want, and a notification added later is on for you until you turn it off.
- **Preferences save themselves.** About one second after your last change, Layer5 Cloud saves it and confirms with "Notification preferences updated". There is no Save button.
- **Preferences are grouped.** The preferences appear under categories and sub-categories. Each category has a switch that turns every preference in it on or off at once. To opt out of all email, turn every category off and turn off the unread profile email switch under **Analytics**, which is not one of these categories.
- **A preference suppresses email, not the event.** The event still happens and still appears in the audit trail. Only the email is skipped.

The categories below are the ones the account page lists. Layer5 Cloud reads the list of available preferences from its own configuration, so a deployment can list more or fewer.

| Category | Preference | Emails you when |
| --- | --- | --- |
| Acknowledgment | Badge assignment and updates | A badge is awarded to you or changed. |
| Organization Activity | Organization update | An organization you belong to is updated. |
| Workspace Activity | Team, user, and organization management | A team you belong to is updated, or you are added to a team. |
| Workspace Activity | Role assignment and updates | Your roles change. |
| Workspace Activity | Comments on your designs | Someone comments on a design you own. Turning this off silences email about comments on your designs. |
| Workspace Activity | Participating and @mentions in comments | You are mentioned in a comment, or a thread you took part in gets a reply. |

To stop email from one thread without turning the preference off, mute that thread. See [Muting comment notifications]({{< ref "kanvas/designer/comments/index.md#muting-comment-notifications" >}}).

## Preferences that do nothing yet

Three preferences appear greyed out and unchecked, and cannot be changed: **Changes to designs**, **Deployments in environments**, and **Weekly summary**. Layer5 Cloud does not send those emails today. Do not rely on them.

There is no separate Approval Requests category, and there is no single switch that opts out of every email at once. Turn each category off to stop all email. The unread profile email is not in any category: to stop it as well, turn off its switch under **Analytics** (see [Unread profile email](#unread-profile-email)).

## Unread profile email

When nobody has read a profile's analytics for 3 days, the account that owns the profile can get one email. Some platforms keep their figures for a limited time only, so the days nobody read can be lost once that time runs out.

- **One email per organization.** The profile's owner gets one email for each organization, listing every profile of theirs in it that has gone unread. Each profile has one line with its platform and the date it was last read, followed by one line per date, naming the figures that share it, soonest first. Read the profile again by that date to keep the days you missed.
- **Sent once.** Nothing more follows while that warning stands, even if another profile goes unread meanwhile. When every profile has been read again, the warning resets, and the next time a profile goes unread you get one new email.
- **Only figures with a deadline.** Figures a platform keeps without a time limit, or does not keep at all, are never named. A profile that has only such figures sends no email.
- **Turning it off.** On the Preferences tab, under **Analytics**, turn off **Email me before figures of a profile nobody has read are lost** in the **Unread profiles** row. The switch saves at once and confirms with "Unread profile email turned off" (or "turned on" when you turn it back on). It is on until you turn it off. If saving fails, the page shows the reason and the switch returns to your saved setting. The switch stores the `unreadProfileEmail` account preference, which you can also set through the API; a value that is not `true` or `false` is refused when you save.

## Edge cases

- Anonymous accounts never receive organization update email.
- Layer5 Cloud checks the preference when it is about to send the email. Turning a preference back on does not resend email that was skipped while it was off.
- If saving fails, the page shows the reason, and your previous setting stays in force.

Who receives comment email is described in [Managing comment notifications]({{< ref "kanvas/designer/comments/index.md#managing-comment-notifications" >}}). Profile and sign-in settings are on [Setting up a Layer5 account]({{< ref "cloud/getting-started/getting-started-with-layer5-account.md" >}}).
