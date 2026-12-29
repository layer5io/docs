---
title: YouTube
description: Connect a YouTube channel so Blowhorn can read its performance and analytics figures, and disconnect it again.
categories: [workspaces]
tags: [integrations]
---

Connect a YouTube channel so Blowhorn can read its figures, such as views, watch time and subscribers. The connection is personal and belongs to the organization you connected it in. Blowhorn only reads: it cannot post, edit or delete anything on your channel.

## Availability

While Google is still verifying Blowhorn's Google app, the connection is offered only to organizations an operator has enabled. If you do not see the option, or Cloud answers that authorization is unavailable, ask your organization's administrator.

## What Cloud can access

Cloud asks for two read-only permissions: `youtube.readonly` (view your YouTube account) and `yt-analytics.readonly` (view YouTube Analytics reports for your content). It does not ask for access to Google Drive. Google shows one Blowhorn app for both integrations, but each integration is authorized separately.

## Connect a channel

1. In Layer5 Cloud, open the Integrations page, or start from the Blowhorn desktop app.
1. On the **YouTube** card, select **Connect**. From the desktop app, open the address it shows and select **Continue**.
1. Choose the Google account that owns the channel and allow both permissions.

Both permissions are required. If you leave one unchecked, or the account has no YouTube channel, nothing is connected and you can try again. Cloud keeps your Google refresh token encrypted and hands Blowhorn only short-lived access tokens, and only to members who may use that channel's profile.

## Disconnect a channel

Disconnecting, deleting the connection or deleting your account revokes Blowhorn's access at Google and deletes the stored credential. Cloud also deletes the figures it holds for that channel, within seven days, and records the deletion on the connection.

## Consent is checked every 30 days

Cloud confirms with Google at least every 30 days that you still consent. If you removed Blowhorn's access in your Google Account, the connection becomes `disconnected` with the reason `consent-lapsed`, and the channel's figures are deleted within seven days. Reconnect the channel to start again; figures collected before are not restored.
