---
title: Google Drive
description: Connect a Google account so Layer5 Cloud can use the files you choose in Google Drive, and disconnect it again.
categories: [workspaces]
tags: [integrations]
---

Connect a Google account so Layer5 Cloud can use files in your Google Drive, from the Integrations page or from the Blowhorn desktop app. You can connect more than one account. Each connection is personal and belongs to the organization you connected it in.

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

## Connect from the Blowhorn desktop app

The Blowhorn desktop app signs in to Cloud with a token, so your browser may have no Cloud session, or a session for a different account. The app therefore connects Google Drive through a link that opens in your browser and needs no sign-in.

1. In the desktop app, choose to connect Google Drive. The app asks Cloud for a connection link and opens it in your default browser.
1. The browser shows a **Connect Google Drive** page. It names the **Account** that will receive the Drive connection, with the email address partly hidden, and the **Organization** it will belong to.
1. Check both, then select **Continue**. Nothing is sent to Google until you do.
1. Choose the Google account on Google's consent screen, and allow access to Drive files.
1. The browser shows a **Google Drive connected** page. Close the tab and go back to the app.

The page also warns you to continue only if you just started this from your own app. If someone else sent you the link, close the page: they would receive your Google address and could add files to your Drive.

### The link works once, for about a minute

Each link can be opened one time and stops working after about 60 seconds. Cloud never stores the link, and the app receives it only when it asks. Asking again replaces the earlier attempt, so only the newest link works. Finish the connection in the same browser where you opened the link. A link that you have already opened cannot be opened again, so reopening it or sending it to someone else does not work. Never send a link you have not opened: whoever opens it first can continue, and the connection then goes to the account that started it (see the warning above).

If the link has already been used or has timed out, the browser shows **This link has expired**. Go back to the app and connect again. An attempt you start and then leave unfinished is removed within a few minutes.

### If the account does not connect

The result page shows **Google Drive was not connected** with a message. These match the messages above, with the instruction to return to the app.

| Message | What to do |
| --- | --- |
| The Google account could not be identified, so it was not connected. | Go back to the app and connect again. |
| Google Drive authorization was not completed, so the account was not connected. | Go back to the app and connect again. This also appears if you cancel on Google's screen. |
| This connection link expired, was already used, or was opened in another browser. | Go back to the app and connect again. |
| Google Drive authorization is not configured for this environment, so an account cannot be connected. | Contact support. |
| The Google Drive connection could not be saved. | Go back to the app and try again. |
| Access to Google Drive files was not granted, so the account was not connected. | Connect again, and allow access to Drive files on Google's screen. |
| No organization could be chosen for this connection. | Select an organization in the app, then connect again. |

If the Google account is already connected in that organization, Cloud adds the new access to the existing connection and keeps its name.
