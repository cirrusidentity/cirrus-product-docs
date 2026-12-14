---
title: LinkedIn
description: Setting up LinkedIn as a provider for Gateway.
---

To use LinkedIn, you will need to create a LinkedIn application. To create one, start at [Applications](https://www.linkedin.com/developers/apps) in the LinkedIn Developer Network.

:::info
You must connect your LinkedIn Application to a company or university defined within LinkedIn. You may [review the current list](https://www.linkedin.com/directory/companies) or you can [create a new one](https://www.linkedin.com/company/setup/new/) if needed. Once attached to an application, this value cannot be changed.
:::

## Create Application

1. Click the **Create App** button.
2. Provide a user-friendly name for the "App Name".
3. Select the **Company** to attach to your integration. Note this **cannot be changed**.
4. Upload an **App Logo**. This is required and must be a square at least `100px` wide.
5. Read & accept the "API Terms of Use" & click **Create App**.
6. Select the **Products** tab and add additional products by selecting the **Sign In with LinkedIn using OpenID Connect** and the **Share on LinkedIn** products.
7. Click **Request Access**. Close the pop-up window. 
8. Before leaving your LinkedIn app, make sure the permissions `email` and `profile` are displayed on the **Permissions** panel of the **Auth** tab (you may have to refresh the page).
:::tip
If they are not displaying, navigate to the **Products** tab and verify **Added Products** shows **Sign in with LinkedIn** and **Share on LinkedIn**. If they don’t appear, wait five minutes; LinkedIn processes these requests in the background. Return to the **Auth** tab and verify you have the permissions `email` and `profile`.
:::
9. Add a **Redirect URL** by clicking on the pencil icon in the "OAuth 2.0 Settings" panel on the "Auth" tab of your LinkedIn App, and add the following URL:
  ```
  https://$ORGNAME-sk-$PROVIDERNICKNAME.cirrusidentity.com/idp/module.php/authlinkedin/linkback.php
  ```
10. Click the **Update** button in the lower right of "OAuth 2.0 Settings" panel to save the Redirect URL.

## Cirrus Console Configuration

1. Enter the Linkedin developer account name you used into the **Registrant Account Name** field in the Cirrus Console.
2. From the LinkedIn Developer "Auth" tab, copy the **Client ID** value and enter it into the **API Key** field in the Cirrus Console.
3. Copy the **Client Secret** (to display the secret, click the eye icon) and paste it into the **API Secret** field in the Cirrus Console.
4. Click **Save**.
