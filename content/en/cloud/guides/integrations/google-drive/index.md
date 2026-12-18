---
title: Google Drive
description: Connect a Google account so Layer5 Cloud can use the files you choose in Google Drive, and disconnect it again.
categories: [workspaces]
tags: [integrations]
---

Connect a Google account so Layer5 Cloud can use files in your Google Drive. You can connect more than one account. Each connection is personal and belongs to the organization you connected it in.

## What Cloud can access

Cloud asks for the `drive.file` permission, which limits it to the files you select or create through the integration. It cannot see the rest of your Drive. Cloud also reads the account's email address, which becomes the connection's name.

## Connect an account

1. In Layer5 Cloud, open the Integrations page.
1. On the **Google Drive** card, select **Connect**.
1. Choose the Google account on Google's consent screen, and allow access to Drive files.

Google then returns you to the Integrations page. The **Google Drive Connections** window opens with the account you connected highlighted and scrolled into view, and a message says whether it connected. A success message closes by itself. A failure message stays until you close it.

Connecting an account that is already connected updates the existing connection rather than adding a second one. To reconnect an account, for example when its status is `disconnected`, select the edit icon on its row and choose the same Google account.

## If the account does not connect

| Message | What to do |
| --- | --- |
| The Google account could not be identified, so it was not connected. | Connect the account again. |
| Google Drive authorization could not be completed, so the account was not connected. | Connect the account again. This also appears if you cancel on Google's screen. |
| This Google Drive connection was not started from this session, took too long, or was already used, so the account was not connected. | Start again from the Integrations page, and finish within five minutes. |
| Google Drive authorization is not configured for this environment, so an account cannot be connected. | Contact support. On a self-hosted installation, an administrator needs to configure the Google Drive OAuth client. |
| The Google Drive connection could not be saved. | Try again. |
| Access to Google Drive files was not granted, so the account was not connected. | Connect again, and allow access to Drive files on Google's consent screen. |
| Select an organization before connecting a Google Drive account. | Switch to an organization you belong to, then connect again. |

## Disconnect an account

1. On the Integrations page, open the Google Drive connections from the **Google Drive** card.
1. Select the check box on the connection's row.
1. Select the delete icon above the table.

Deleting a connection needs the Delete a connection permission, and you can delete only connections you own.

Cloud removes the connection and its stored tokens. It also asks Google to revoke access, unless the same Google account still has another Google Drive connection in Cloud. If Google cannot be reached to revoke access, the connection stays, so that you can try again.
