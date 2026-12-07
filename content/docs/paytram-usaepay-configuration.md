# USAePay Initial Configuration

<!-- status: publish, id 22236, parent 0, menu_order 0 -->

The following set-up is necessary for the initial configuration only.

## Licensing

- Navigate to the Paytram Plus app > Paytram Settings tab
- Run the license check
- If the license is found, continue on to creating Named Credentials. If not, contact us.
!

## Named Credentials

You will be creating two named/external credentials.

Use the **exact spelling and capitalization **as we have indicated here when creating your credentials, so that you'll have an easier time following the documentation.

However, if you are using Paytram with multiple AcceptBlue gateway accounts, each one would need a different Name so that you can identify which is which.

### External Credential

- Search for or navigate to **Named Credentials** in Setup
!

- First, navigate to **External Credential** in the** 2nd tab** of the Named Credentials page and press New.
!

- Create a new External Credential with the following values
- Label - **noauth**
- Name - **noauth**
- Authentication Protocol - **No Authentication**
Once complete, press **Save**.

!

- View the Principal area on the newly created External Credential
- Create a Principal
!

- Select New to create a new Principal.
- Parameter Name = **noauth**
- Sequence Number = 1
- Click **save**
- The following screen will appear. Click on **Named Credentials** on the top of the page (Red Arrow)

### Named Credential

!

- Create a Named Credential by navigating to the first tab of the Named Credential settings page and click New.
!

- Complete the following values
- Label - **usaepay**
- Name - **usaepay**
- URL
- - [**https://usaepay.com/api/v2/**](https://usaepay.com/api/v2/)** (for production)**
- -[**https://sandbox.usaepay.com/api/v2/**](https://sandbox.usaepay.com/api/v2/)** (for sandbox)**
- Enabled for callouts - Keep **enabled**
- External Credential - **noauth** (this is the external credential you just created in the previous step. If you named it something else, choose the external credential that you just created).
- Generate Authorization Header = keep **enabled**
- Allowed Namespaces for Callouts = **paytram**
!

Click **Save**

### Entering your USAePay API Key

Navigate to the AppLauncher and find **Paytram USAePaySettings**.

- Insert your gateway API Key and Pin into the form - you need to get this api key and pin from Usaepay in the API section of the gateway (See screenshot)
!

- Click **Generate **and a special token will display on your screen
!

- Copy the token generated (do not adjust or modify the token in any way) - you will use this in the next step

### Create Custom Header

Navigate back to Named Credential and click New in Custom Headers

!

- Name = **Authorization** (name is specific and must be spelled exactly like this)
- Value = **Paste the copied Token from the previous step**
- Sequence Number = **1**
- Click **Save**
!

### Create a Permission Set for the Named Credential

In order to give users access to this Named Credential they must be granted access through a permission set or through the user’s profile. You only need to give users this permission if they will be processing cards with Paytram.

- In Setup, search/navigate to **Permission Sets**
- New
- Create a New Permission Set and call it something descriptive like “Paytram Named Credential”.
Click **Save**

- Scroll down and Select External Credential Principal Access
!

- Select **Edit**
!

- Add **noauth **- keys to the Enabled External Credential Principals
- **Save**
!

### Assigning all Permissions Sets

- You must assign 4 permission sets to users for them to be able to process cards. You can create a permissions set group to encompass all the Paytram components if you prefer..
- Paytram Named Credential that you just created in the previous step
- Paytram Permissions - Base (included in Paytram installation)
- Paytram Permissions - Expansion Pack (included in Paytram installation)
- Paytram Permissions - Usaepay (included in Paytram installation)
!
