# Accept Blue Initial Configuration

<!-- status: publish, id 22392, parent 0, menu_order 0 -->

## Licensing

- Navigate to the Paytram Plus app > Paytram Settings tab
- Run the license check
- If the license is found, continue on to creating Named Credentials. If not, contact us.
!

## Named Credentials

You will be creating two named/external credentials.

Use the **exact spelling and capitalization **as we have indicated here when creating your credentials, so that you'll have an easier time following the documentation.

However, if you are using Paytram with multiple AcceptBlue gateway accounts, each one would need a different Name so that you can identify which is which.

### External Credentials

- External Credential
Search for or navigate to **Named Credentials** in Setup

!

First, navigate to **External Credential** in the** 2nd tab** of the Named Credentials page and press New.

!

- Create a new External Credential with the following values
- Label and name: noauth
- Authentication Protocol: No Authentication
!

- Go to the Principals section and click 'New'
- Parameter name: blank
- Sequence Number: 1

- Navigate back to the External Credential tab to create another new external credential
- Use the following values for the 2nd external credential
- Label and name: AcceptBlueExternal

!

- Authentication Protocol: Custom
- Principals > New
- Parameter name: keys
- Sequence Number: 1
- Add a new Authentication Parameter
- Name: token
- Value: your AcceptBlue API Key for tokenization (copy and paste from the gateway- screenshot below)

!

- Click Save

!

### Named Credentials

Before creating your Accept Blue named credential you will need to run the Flow:
Paytram - AcceptBlue - Authorization Token Generator.
This flow is available on the Flow setup page, or more conveniently, on the Paytram Accept Blue Settings page which is found in the Paytram Plus App.

Note: you must click the drop down menu next to the flow > View Details and Versions > then click to run the Flow. It will not open by clicking the Flow name like ordinary Flows do.

!

- Copy and paste your Accept Blue API Key and Pin from the Gateway settings page and click the generate button.

!

- Copy and paste the text that appears - it starts with ‘Basic’ and a string of characters.
You are now ready to proceed creating named credentials.

- Create new Named Credential
- Label and Name: AcceptBlue
- URL:
- Production: [https://api.accept.blue/api/v2](https://api.develop.accept.blie/api/v2)
- Sandbox: [https://api.develop.accept.blue/api/v2](https://api.develop.accept.blie/api/v2)
- Enable for Callouts = true
- External Credential = select the noauth external credential previously created.
- Callout options = check all the options
- Allowed Namespaces for Callouts: paytram
- Go the Custom Headers section and click new
- Fill the following values
- Name = Authorization
- Value = paste the Basic … string that you copied from the Token Generator Flow earlier
- Sequence Number = 1
- Create a 2nd Named credential
- Label and Name: AcceptBluePaytram
- URL: https://gateway.paytram.io
- Enable for Callouts = true
- External Credential = select the AcceptBlueExternal external credential previously created.
- Callout options = check all the options
- Allowed Namespaces for Callouts: paytram
!

## Permissions

- Assign the **Paytram**, **Paytram Plus,** and **Paytram Accept Blue** permission sets to all users who are to use the Paytram components and make payments, refunds etc.
- Assign the Enabled External Credential Principal Access permissions for both the noauth and AcceptBlueExternal credentials to the Paytram Plus permissions set, or set it directly on the profiles that will be using Paytram
!
