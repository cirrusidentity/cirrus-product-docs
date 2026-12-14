---
title: ORCID
description: Setting up ORCID as a provider for Gateway.
---

To use ORCID OpenID Connect (OIDC), you will need to create **ORCID Client Credentials**. You must create an ORCID account before performing these steps. Log in to your ORCID account and access the [Developer Tools Dashboard](https://orcid.org/developer-tools) to begin.

## Create API Client

1. Register a **Public API Client**.
2. Click **Register For The Free ORCID Public API**.
3. Review & agree to the terms of service when prompted.
4. Register an **Application**.
5. After agreeing to the terms of service, you will be directed back to [Developer Tools](https://orcid.org/developer-tools). 
6. Complete the form presented to **Register a New Application**.

:::warning
The information from this section is displayed when a user is redirected to ORCID for authentication. We recommended that you add as much information as possible to convey trust.
:::

* **Name**: The name of your application. This will be displayed to users when they grant your application permission to use their ORCID, and it will be displayed in their "Trusted Organization" list. We recommend using the name of your organization and/or Proxy-integrated application.
*  **Application URL**: The website the user can visit to learn more about your app. This will be displayed in the user’s "Trusted Organization" list.
* **Description**: Information about the app and how you will use the user’s ORCID. This will be displayed to users on the login screen. 
7. Enter the Redirect URI:
   ```
   https://athena-institute-sk-default.cirrusidentity.com/idp/module.php/authoauth2/linkback.php
   ```
8. Click **Save** to generate your API credentials.
8. To view your API credentials, click **Show Details**. The Client ID and Client Secret are shown beneath your Redirect URIs.

## Cirrus Console Configuration

1. Enter the **ORCID Account** you used above into the **Registrant Account Name** field in the Cirrus Console.
2. Copy the **Client ID** into the **API Key** field in the Cirrus Console.
3. Copy the **Client Secret** into the **API Secret** field in the Cirrus Console.
4. Select one of the available options under **ePPN Configuration**
5. Click **Save**.
