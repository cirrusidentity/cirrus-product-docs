---
title: Amazon
description: Setting up Amazon as a provider for Gateway.
---

To use Amazon as an authentication provider, you will need to create a "Login with Amazon" integration called a Security Profile.

## Before You Begin

You'll need to have an Amazon developer console account. To create one, go to the [Login with Amazon Console](https://developer.amazon.com/loginwithamazon/console/site/lwa/overview.html) and select **Create your Amazon Developer account** from the bottom of the dialog. You will need to fill out at minimum: first name, last name, company name/developer, and contact details.

## Create Security Profile

1. From the [Login with Amazon Console](https://developer.amazon.com/loginwithamazon/console/site/lwa/overview.html) select **Create  New Security Profile**.
2. This security profile will need to be relevant to your use case. The values you choose will impact what end users see when they chose Amazon to log in. You will need to provide an application name, a description, and a URL to a privacy policy.
3. Once you have filled out the security profile details, press **Save**. You should be redirected back to a screen listing your security profiles.

### Configure Web Settings

1. At the [Login with Amazon Console](https://developer.amazon.com/loginwithamazon/console/site/lwa/overview.html), hover over the cog icon to the right and select **Web Settings**.
2. To add the **Allowed Return URLs**, you will need to edit the security profile. Press **Edit** in the lower right. 
3. Add `https://cirrusidentity.com` as an **Allowed Return URL**.
4. Click **Add Another** to enter a second **Allowed Return URL** and add the URL below:
```
https://$ORGNAME-sk-$PROVIDERNICKNAME.cirrusidentity.com/idp/module.php/authoauth2/linkback.php
```
5. Press **Save** in the lower right to save your changes.

## Cirrus Console Configuration

1. Leave the [Login with Amazon Console](https://developer.amazon.com/loginwithamazon/console/site/lwa/overview.html) open from the previous step. You should be on the **Security Profile Management** dialog. 
2. Select and copy the **Client ID** value.
3. Go back to the Cirrus Console.
4. Update the Cirrus Console Account Name field with the Amazon account used to create the Security Profile. 
5. Paste the **Client ID** from the Amazon Console into the Cirrus Console **API Key** field.
6. Go back to the Amazon Console and press the **Show Secret** button on the Security Profile Management dialog.
7. Select and copy the **Client Secret** value from the Amazon Console.
8. Go back to the Cirrus Console and paste the **Client Secret** from the Amazon Console into the Cirrus Console **API Secret** field.
9. Press the **Save** button in the Cirrus Console.
