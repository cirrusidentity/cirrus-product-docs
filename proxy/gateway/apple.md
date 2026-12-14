---
title: Apple
description: Setting up Apple as a provider for Gateway.
---

To use Sign in with Apple, you will need to have access to an Apple Developer account.

## Before You Begin

An Apple Developer account is created via the **Apple Developer Program**. This developer account needs to be associated with your institution. If you are not the primary account holder, make sure you have the correct permissions. You will need access to Certificates, Identifiers & Profiles.

Once you have secured access to your Apple Developer account, sign-in to the [Apple Developer site](https://developer.apple.com/account) and on the top right click **Account**.

## Create Application

1. Navigate to the  **Certificates, IDs & Profiles** section of the Apple Developer site.
2. Click **Identifiers**, then click the "add" button.
3. Select **App IDs** from the list under **Register A New Identifier**.
4. Select "App" as the new identifier type.
5. In the **Register An App ID** dialog, complete the following:

* **Description**: enter a title for the **App ID** (e.g., "Athena Institute Apple Login").
* **Bundle ID**: Ensure the **Explicit** option is selected, and enter a reverse-domain string to uniquely identify the bundle. We suggest a format like `edu.institution.idpproxy`.
* **Capabilities**: enable **Sign In with Apple**. Ensure **Enable As A Primary App ID** is displayed. If not, click the **Edit** button and choose this option.

### Create Service ID

1. Return to **Certificates, IDs & Profiles**.
2. Click **Identifiers** on the sidebar, then add a new one.
3. Select **Service IDs** from the list under **Register A New Identifier**, then **Continue**.
4. In the **Register An App ID** dialog, complete the following:
* Description: enter a title for the **Service ID** (e.g. *Athena Institute*). 
:::warning
What you enter will be displayed on the Apple ID authentication dialog, as part of the text "Use your Apple ID to sign in to `Description`".
:::
* Identifier: enter a unique identifier for the **Service ID**. We suggest using a reverse-domain style string which extends the Bundle ID value of the App ID, such as `edu.institution.idpproxy.apple`.
* Record the value you specify for the Service ID identifier.
* Click **Continue**, then **Register**.
5. Click on the name of your new **Service ID** (displayed in list of identifiers).
6. Under the **Edit Your Services ID Configuration** dialog, check the **Enabled** checkbox next to **Sign In with Apple** (under the Description & Identifier), then **Configure**.
7. Under the **Web Authentication Configuration** dialog, you will:
* Select the App ID you created in the **Create an App ID** section above.
* Under **Domains and Subdomains** enter one or more (comma-separated) domain names (without `https://`) of your application(s).
  * Always add `cirrusidentity.com`.
* Under Return URLs add: 
  ```
  https://$ORGNAME-sk-$PROVIDERNICKNAME.cirrusidentity.com/idp/module.php/authoauth2/linkback.php
  ```
8. Click **Continue** on upper right of the **Edit Your Services ID Configuration**, then **Save** on the following page.
	
### Create Private Key

1. Return to **Certificates, Identifiers & Profiles** on the Apple Developer console.
2. Click **Keys**, then add a new one.
3. Under **Key Name**, enter a unique name for the key (e.g. Apple Login).
4. Select the checkbox next to **Sign in with Apple** then click the **Configure** button.
5. In the **Configure Key** dialog, select the **App ID** created above from the **Primary App ID** selection dropdown.
6. Click **Save**.
7. Click **Continue** on the **Register a New Key** dialog.
8. Review the key name, ensure that **Sign in with Apple** is enabled, then click **Register**.
9. You will be presented with a **Download Your Key** dialog. Ensure you:
  * Record the **Key ID** value (a 10-character, alphanumeric value).
  * Click **Download** to download your private key.
:::danger Important
You must store this key in a secure location, and treat it as you would a password. If it is lost or compromised, you must revoke it via the Apple Developer console & create a new one.
:::
10. Click **Done** once you have downloaded your private key.
	
## Cirrus Console Configuration

1. Enter the **email address** associated with your Apple Developer account in the **Account Name** field.
2. Enter the **Service ID** identifier (see **Create a Service ID** above) in the "API Key" field.
3. Enter your **Apple Team ID** in the "Apple Team ID" field. This identifier (10-character alphanumeric) can be located in the “Membership Details” panel.
4. Enter your **Private Key ID** (see above) in the **Private Key ID** field.
5. Enter the contents of your downloaded private key file into the "Private Key Contents" field. The contents should resemble the following:
```
-----BEGIN PRIVATE KEY-----
<base64-encoded key contents>
-----END PRIVATE KEY-----
```
6. Select one of the available options under **ePPN Configuration**.
7. Click **Save**.
