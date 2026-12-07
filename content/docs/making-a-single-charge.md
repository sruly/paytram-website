# Making a single charge

<!-- status: publish, id 22395, parent 0, menu_order 0 -->

## Making a Single Charge

- Start by creating a new screen with a currency field for amount to charge.
- You may want to prefill the amount from a field on a record. You can do that using standard flow Get Record and Default Value functions.
- You may want to add additional fields in your payment form such as Name, address, email etc. You can add appropriate fields for those, and prefill them as well from a related Contact or Account Record.
- You will need to add 2 special components to this screen flow. Both are found in the Custom Components section of the Flow components area (the left side of every Flow Screen page)
- The **Accept Blue Credit Card Input** component
- This will display the secure credit card, expiration, and CVV fields on the page. These fields will not display on the Screen Flow builder, but will display in debug or when the Flow runs.
- The **Paytram Process Card Button** component
- This is to be used as the ‘next’ or make charge’ button so you will likely want to place it on the bottom of the screen
- Configure the Flow footer to hide the standard next or finish button, since this button will be used instead.
- Add **both** of those components to your screenflow.

!

- Configure the **Paytram Process Card Button** component first
- **API** name can be whatever you want (we use ‘processbtn’)
- **Label** will be the text of the button- something like Process Card or Next or Make Charge is usually suitable, but it can be labeled whatever you prefer. Or leave blank and it will be automatically named Next or Finish (is it is the last screen of the flow)
- **Navigate on Click - **this is almost always set to True and sets the behavior of the Flow to move to the next Flow Component when clicked

!

- Configure the **Accept Blue Credit Card Input** component next
**Important note: You may want to store the values used as Flow Variables or Constants so they can be reused in future components in the Flow. In the examples below, we are indicating the correct Values for these fields.**

- **API** name can be whatever you want
- **External Named Credential = **AcceptBlueExternal
- **Named Credential Paytram = **AcceptBluePaytram
- **Action = **The process card button component.Action (this first part of this will be the API name of the process card button - for example ‘processbtn.action’
- **Label = **Credit Card fields (optional)
- **Using Accept Blue Sandbox **= Global constant true/false depending on whether you are using the Sandbox

!

- Create a charge by adding the **Accept Blue Charge Card/ACH Subflow **as the next step of the Flow

!

- Map the Fields
- **CC_CreditCardToken** = the output Token of the Credit Card fields component (navigate to that Screen Flow component and you will see the Token value to select)
- **Info_Amount** = the amount to charge
- **Info_CardorACHorAUTH** = ‘Card’, or ‘ACH’ or ‘AUTH, depending on whether you want to charge a Card, charge an ACH method, or charge a previous AUTH transaction.
- **Info_NamedCredential** = AcceptBlue (or wherever the API name of the named credential is.
- The other **‘Info_’** fields are self explanatory and optional- map name, address, phone, email etc as desired to pass those fields to the gateway. Some of these fields are mandatory for ACH transactions.

!

- Check the Manually assign variables checkbox
- Create **text** variables for the **Error Message** and **Transaction ID** responses
- Create a **record** variable for the GatewayLogRecord that is created when the charge card transaction is made
- Create a **boolean** variable for the WasError response. This is a true/false value that tells you if the transaction was successful or not.

!

You will likely want to add additional functions to the Flow, for example to Create a Salesforce Payment Record if the payment was successful, or display Error Text on a Screen Component if it wasn’t. Refer to the Videos to examples of how that can be implemented.

## Capturing an Existing Authorization

- If you’ve previously created an Auth only transaction that you’d like to capture/charge, all you need to do is pass the Transaction ID of that transaction (which should have been stored in a Salesforce Record o the Gateway Log that was created at the time of the Auth) to the **Accept Blue Charge Card/ACH Subflow **‘**Auth_TransactionId’ **field.
You do not need to map all of the other fields except for the below
- Map the info_amount field with the amount to charge.
- Map the **Info_CardorACHorAUTH field **to Card

## Making an ACH payment method

- ACH Payments are created largely the same as Card payments.
- Instead of the **Accept Blue Credit Card Input **and** Paytram Process Card Button** components, add 3 fields on your own for Account Number, Routing Number, and a Checking or Savings Picklist or Radio buttons.
- Map those 3 fields to the corresponding ‘ACH_’ fields in the **Accept Blue Charge Card/ACH Subflow**
- The **Info_CardorACHorAUTH **valueshouldbe** ‘ACH’ **and the** CC_CreditCardToken **is left blank.
