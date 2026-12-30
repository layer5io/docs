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

## Pick a Drive file

Because Cloud has only the `drive.file` permission, it cannot browse your Drive. You choose a file with the Google Picker, and Cloud uses only that file.

1. In the app or in Cloud, choose to add a file from Google Drive and select the Drive connection to use.
1. Cloud opens a Picker page in your browser. The page is for one pick only, and its address is signed, so it works only for the session that started it.
1. In Google's Picker, choose a file. If the organization allows shared drives, the Picker shows a **My Drive** view and a shared drives view. Otherwise it shows only My Drive.
1. Cloud imports the file. When the import finishes, the file is a ready media asset.

Choosing a file never gives Cloud access to the rest of your Drive. The Picker page holds a short-lived `drive.file` token for that one session. Cloud does not store it.

## Where imported files go

Cloud does not use the picked file in place. It copies the file into your own My Drive and uses the copy. Blowhorn keeps its own copy of each media file, so removing media never touches your original file.

- While no content item uses the file, the copy goes in `Blowhorn/drafts/`. Once a content item uses it, Cloud moves the copy to `Blowhorn/activity/<content item id>/media/`.
- Cloud creates these folders when they are missing. If you already have a `Blowhorn` folder, Cloud uses the oldest one.
- Cloud copies every picked or uploaded file, even a file that is already in that folder. Importing the same file again makes another copy and another media asset. Cloud does not replace the earlier one.
- Cloud checks the copy, not the original: its type, its size for the kind of media, and its checksum. If any check fails, or the organization is over its storage limit, Cloud moves the copy to the Drive trash. An organization already over its limit is refused before anything is copied.
- Cloud does not change a file's location metadata. It keeps what the file already had.

Files you upload through Cloud go in the same folders.

## When copies are removed

Cloud moves Blowhorn's copy to the Drive trash, and never your original file, when:

- You delete the media asset.
- A content item stops using the file and you can delete content items. Without that permission, the copy moves back to `Blowhorn/drafts/` and is removed after the default retention period, 30 days unless your installation sets another, or later if the asset was given a later retention date.
- A file in `Blowhorn/drafts/` reaches the end of its retention period.
- The content item is posted, according to the organization's remove-media-after-posting setting (below).
- A posted content item is retracted. Its media is removed after the default retention period, or later if the asset was given a later retention date.

Unless you delete the media asset, a file stays as long as a content item that is not yet posted still uses it. Cloud checks for files due for removal every 15 minutes.

### Remove media after posting

Each organization chooses what happens to a content item's media once the item is posted:

| Setting | What happens |
| --- | --- |
| Right after posting | Cloud removes the media as soon as the item is posted. |
| After 30 days | Cloud removes the media 30 days after the item is posted. This is the default. |
| Never | Posting does not remove the media. The other removal moments above, such as deleting the asset or retracting the item, still apply. |

Media that another unposted content item still uses is kept. A change to the setting applies to items posted afterward; media already scheduled for removal keeps its date. Only an organization owner or administrator who can edit content items can change the setting.

## Set up the Picker on a self-hosted installation

An administrator needs two settings in the Google Cloud console, in the same Google Cloud project as the Google Drive OAuth client:

1. **Enable the Google Picker API** for the project, under **APIs & Services**, **Library**.
1. **Create a browser API key** for the project, under **APIs & Services**, **Credentials**. Restrict it to the Google Picker API and to the HTTP referrers of your Cloud address. Set it in the deployment as the `GDRIVE_PICKER_API_KEY` environment variable, which the Helm chart exposes as `env.gdrivePickerApiKey`.

The Picker also needs the app ID, which is the project number of the Google Cloud project that holds the Drive OAuth client. Cloud derives it from that client. You do not set it separately.

The key is empty by default. Until it is set, the Picker page cannot open Google's Picker, so picking a file fails and the file is not imported. Connecting an account and the rest of the integration keep working.
