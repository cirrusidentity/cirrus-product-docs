---
title: Google
description: Setting up Google as a provider for Gateway.
---

To use Google, you will need to create a Google API Client ID. You can do this using the [Google Cloud Console](https://console.cloud.google.com). 

:::info
If your campus uses Google Workspace for Education, you may not be able to access this site with your campus Google account. If you do not see the `Create Project` button, ask your campus Google Workspace adminstrator.
:::

## Create Project

1.  For new integrations, select the dropdown menu that says **Select A Project** from the project menu. Then click **New Project** in the upper right. Select the existing Cirrus project integration if you are making updates.
2. Give your project a name, and click the **Create** button.
3. Once the project has been created (this can take a few seconds), select your project from the list. You should now be on the project dashboard.

## Create Credentials

1. From the Dashboard, select "Go To APIs Overview” and choose **Credentials**.
2. Choose **Create Credentials** and select **OAuth Client ID**.

### Complete Consent Screen Information

1. Click the "Configure Consent Screen" button to the right.
2. Provide a name and a support email. 
3. For Audience, select “External”.
4. Provide a contact email address.
5. Review & agree to the Google API Services User Data Policy. Click **Continue** then **Create**.
6. Return to the Audience section using the left menu. 
7. Under the “Test Users” section add users that should have access to the app. This will only apply while the app is in “Testing” state.
8. Go to “Data Access” using the left menu. 
9. Click **Add or Remove Scopes**. Select the first three scopes: `/auth/userinfo.email`, `/auth/userinfo.profile`, and `openid`.
10. Once you have selected the scopes, click **Update**.

### Create Client

1. Click on “Clients” using the left menu. 
2. Click **Create Client**. 
3. Choose "Web Application" for application type.
4. The name for your application should be filled in. If not, provide it.
5. Leave **Authorized Javascript Origins** blank. (Ensure no default value is saved).
6. For **Authorized Redirect URI** , click **Add URI** and enter the full URL:
   ```
   https://$ORGNAME-sk-$PROVIDERNICKNAME.cirrusidentity.com/idp/module.php/authgoogle/linkback.php
   ```
7. Cick **Create**.

## Cirrus Console Configuration

1. Enter the Google developer email address and project name into the **Registrant Account Name** text field in the Cirrus Console. (Recommended)
2. Copy the **Client ID** into the **API Key** field in the Cirrus Console.
3. Copy the **Client Secret** into the **API Secret** field in the Cirrus Console.
4. Click **Done** or **OK** in the Google Cloud Console.
5. Select one of the available options under **ePPN Configuration**.
6. Click **Save**.
