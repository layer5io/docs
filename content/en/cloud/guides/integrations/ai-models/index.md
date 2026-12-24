---
title: AI models
description: Connect your organization's own account with a model provider, check that it works, and choose who can use it.
categories: [workspaces]
tags: [integrations]
---

Connect your organization's own account with a model provider, and apps that work with your Layer5 Cloud organization can generate text through it. Cloud keeps the API key and calls the provider for you, so members never see or handle the key. The provider bills your account for what you generate.

A model connection belongs to an organization, not to the person who added it. An organization can have several.

## Supported providers

- OpenAI
- Anthropic
- Google Gemini
- xAI (Grok, Cursor)
- Meta
- Any OpenAI-compatible endpoint

Connections use an API key. Signing in to a provider account is not supported.

## Who can do what

| Permission | What it allows | Roles that hold it by default |
| --- | --- | --- |
| Configure Model Connections | Add, edit, test, and delete model connections. | Organization Admin, Workspace Admin |
| Use Model Connections | See the list, and generate text through a connection. | Organization Admin, Workspace Admin, Team Admin, and members |

You must also be a member of the organization that owns the connection. Opening the Integrations page needs the View Connections permission as well.

## Add a model connection

1. Select the organization that will own the connection.
1. Open the Integrations page, and on the **AI models** card, open the list of connections.
1. Select **Add model connection**.
1. Choose the **Provider**. You cannot change it later.
1. Enter a **Name**. It must be unique in the organization, and capital letters do not make a name different.
1. Enter the **API key** from your provider account.
1. Enter the **Default model**, the model used when a request names none. You can type any model name.
1. For an OpenAI-compatible endpoint, enter its **Base URL**.
1. Select **Save model connection**.

Cloud saves the connection and then tests it. If the test fails, the connection stays, so you can correct it and test again. After the key works, the **Default model** field suggests the provider's own models.

### Base URL rules

The base URL must start with `https`, use port 443 or 8443, and be reachable from the internet. Cloud refuses private and internal addresses.

If you change the base URL, enter the API key again. A stored key is never sent to a new address.

## Read the state of a connection

| Field | Values |
| --- | --- |
| Status | **Not tested**, **Connected**, or **Not working** with the reason. |
| API key | **Valid**, **Expires soon**, **Expired**, **Revoked**, or **Unknown**. |
| Quota | **Available**, **Running low**, **Used up**, or **Unknown**, with the time it resets when the provider gives one. |
| Last checked | When Cloud last tested the connection. |

**Unknown** means the provider did not say. Most providers do not report when a key expires, and some do not report quota, so **Unknown** is common on a connection that works. An OpenAI-compatible endpoint can show **Connected** with an **Unknown** key, because some endpoints list their models without checking it.

Select **Test connection** at any time to check again.

## Replace an API key

1. Select **Edit** on the connection.
1. Enter the new **API key**. Leave the field blank to keep the stored one.
1. Select **Save changes**.

## Delete a model connection

Select **Delete** on the connection, then confirm. Anything that uses the connection stops working, and Cloud deletes the stored API key. The key itself stays valid at the provider until you revoke it there.

## Limits

- By default, an organization can make 60 model calls a minute and run 5 at the same time. Past that, Cloud refuses the call and says how long to wait. Your provider's own limits apply as well.
- Cloud never switches to another connection, provider, or model when a call fails.
- Cloud does not record prompts or generated text in the event log.

## If a connection does not work

| Message | What to do |
| --- | --- |
| The provider did not accept the API key. | Check the key in your provider account, then replace it. A revoked or expired key can also show this message. |
| The API key is not allowed to do this. | Give the key access to the model in your provider account. |
| The provider account has no quota left. | Add credit or raise the limit in your provider account. |
| The provider does not know this model. | Correct the default model. |
| The provider is limiting requests. Try again shortly. | Wait, then test again. |
| The provider could not be reached. | For an OpenAI-compatible endpoint, check the base URL and that it is reachable from the internet. |
| Another model connection in this organization has this name. Choose a different name. | Use another name. |
