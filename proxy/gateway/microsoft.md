---
title: Microsoft
description: Setting up Microsoft Entra ID as a provider for Gateway.
---

To use Microsoft Entra ID, you will need to create an App Registration. You can do this by going to the [Entra Portal](https://entra.microsoft.com/).

## Create App Registration

1. Navigate to the [Microsoft Entra ID portal](https://entra.microsoft.com/) and select **App Registrations** under the sub-menu on the left.
2. To see existing registrations, select **All Applications**.
3. Click the **New Registration** toward the top left of the page.
4. For **Supported Account Types** select the **Any Entra ID Tenant + Personal Microsoft Accounts** option.
5. Under the **Redirect URI** section, select "Web" as the platform then enter `https://cirrusidentity.com`.
6. Click **Register** at the bottom.
7. Select the **Authentication** option under **Manage** on the left-hand menu.
8. Click **Add Redirect URI** option. Select "Web" as the platform option. 
9. Copy the below URL and add it as a second Redirect URI:    
  ```
  https://$ORGNAME-sk-$PROVIDERNICKNAME.cirrusidentity.com/idp/module.php/authwindowslive/linkback.php
  ```
10. Click **Configure**.
11. On the left-hand side, select **Branding & Properties**. Adding a logo, terms of service, and privacy policy URL will provide end-user feedback when consenting to the release of attributes. We recommend you add as much information as possible to convey trust. 
12. Find the **Publisher Domain** field and select one of the following options:
  - Select **Configure a Domain** if you haven't configured a domain already. 
  - Select **Update domain** if a domain has already been configured.
13. Click **Save**.

### Configure Client ID & Secret

1. Select the **Overview** option on the left-hand navigation menu.
2. Select the **Certificates & Secrets** option and click **New Client Secret** under the Client Secrets section. In the **Add a client secret** dialog box, provide a **Description** and select 730 Days (24 months) for the "Expires" setting.
3. Click **Add**.

## Cirrus Console Configuration

1. Copy the **Application ID** into the **API Key** field in the Cirrus Console.
2. After generating, copy the **Client Secret** into the **API Secret** field in the Cirrus Console.
4. Select one of the available options under **ePPN Configuration**.
5. Click **Save**.
