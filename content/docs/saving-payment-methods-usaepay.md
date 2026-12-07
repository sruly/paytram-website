# Saving Payment Methods (USAePay)

<!-- status: publish, id 22244, parent 0, menu_order 0 -->

### Saving Payment Methods

- When saving a card as a record Salesforce, you will likely want to use an object called “Payment Methods” or similar. We include an object called “Payment Methods” for you to use, but you can use any object that you’d like.
- Typically you would want to relate a payment method to an Account or Contact, but you can relate it to any object.
- Typically, you’ll want fields such as card brand, last 4 digits, expiration date, and name on card on the object, so that you can correctly reference the card later. You can create and name whichever fields you’d like.

#### Understanding the process

- Saving a payment method in Salesforce for use later involves multiple steps. Understanding these components is critical for successful implementation.
- There are 5 parts to the process
- Entering the Card or ACH info
- Make a $1 auth (credit card only)
- Getting or setting the Customer ID (in USAePay, cards must be saved with a customer ID)
- Creating a Saving the Payment Method Profile in USAePpaythe Gateway
- Creating a Salesforce record that represents the stored card in the Gateway.
- Each step should have a decision check after it to ensure that the previous step completed correctly and did not error.
- Below is a sample screenflow, each part as documented below.

###
!

Below, we’ll walk you through a typical case of saving a card or ACH method to the payment method object, and relating it to a contact. Start by creating a new screen flow, and adding a screen as the first step.

Credit Card and ACH methods require slightly different setups. If you want to work with both methods, the first step is to decide which payment method will be used. If you will only work with one method, you can follow the steps below for the desired method, and not make any decision elements.

#### Choice for Credit Card/ACH

- Make a screen to allow the user to choose Credit Card or ACH
!

- Make a decision to route the user to the correct next screen depending on whether Credit Card or ACH was selected.
!

#### Setup of Credit Card Screen

- Add Screen
- Configure Header = **Unclick show header**
- Configure Footer = **Unclick Show Footer **(we’ll use our own custom component to navigate)
- In the components section on the left side of the Flow, type **Usaepay Credit Card Input** and drag it onto the screen - this is the secure component for the credit card numbers to be input into.
- Note that the actual fields do not display in the flow builder, only when the flow is run or debugged.
!

- Then drag in the **Paytram Process Card Button** component as well
!

- Select the **USAePay Credit Card Input** component so that the values can be edited on the right side of the flow builder screen.
!

- Use the values:
| **API Name** | Set to anything (e.g. USAePayCreditCardInput**)**
| **Named Credential** | This needs to be the name of the named credential created earlier- in our suggested naming- we chose ‘**usaepay’.**While you can type this value (‘usaepay’**) **directly in this field, we recommend creating a Flow Constant Resource to store it, since you will need to reference it later as welleach time a component is used in this Flow.
| **Action** | {!PaytramProcessCardButton.action} the output of the Paytram Process Card Button
!

| **Label** | Optional text that will apear above the credit card formAny friendly name- or leave blank
| **Using Usaepay Sandbox** | Set to{!$GlobalConstant.False} or tTrue when using a sandbox USAePay Account
- Select the **Paytram Process Card Button** component so that the values can be edited on the right side of the flow builder screen. Use these values
| **API Name** | Set to anything (e.g. PaytramProcessCardButton**)**
| **Label** | Text to override the button label. Defaults to next or finishAny friendly name- or leave blank
| **Navigate on Click** | {!$GlobalConstant.True}When set to false the button will just process the card without going to the next screen

#### Add billing or customer information fields

You will likely want to save the credit card with additional information, such as name, billing address and zip code. This is optional, but we suggest including it for clear referencing.

Note how we added standard fields for First and Last Name, Street, and Zip Code.

!

- Make sure to move the **Paytram Process Card Button** to the bottom of the screen, as this component contains the final button to press in order to process the information.
- Click **Done**

#### Setting up the ACH Screen

Unlike the Credit Card screen, the screen to enter ACH info does not require the Usaepay Credit Card input or Processing Button. Instead, standard text fields can be used to collect the routing number, bank account number and banking type.

As with the credit card screen, you will likely want to add fields for name, address, and zip here as well.

Create a screen similar to the below:

!

Your screen flow should now look something like the below, where the user will select a payment method (Credit Card or ACH) and then be brought to the appropriate screen to enter the payment method information

!

#### For Credit Cards: Create a $1 authorization so that the card can be saved

Usaepay requires a $1 authorization on the payment method in order to save it.

- Drag a Subflow Element from the left side of the Flow Builder and choose “Usaepay - Authorize Card”
- Map your text fields (Name, Street, etc) to the appropriate fields.
- Map the Info_CreditCardToken to the secure token generated by the Credit Card Input Component
- Map the Info_Named_Credential flow to ‘usaepay’ or to the constant resource used to store that value.
| **Info_Amount ** | 1
| **Info_CreditCardToken** | USAepayCreditCardInput>Credit Card Token
!

| **Info_FirstName** | Credit Card Screen>First_Name
| **Info_LastName** | Credit Card Screen>Last_Name
| **Info_NamedCredential** | ‘uUsaepay’ or the constant that stores the named credentialat value
| **Info_Street** | Credit Card Screen>Street
| **Info_Zip** | Credit Card Screen>Zip_Code
- Click **Manually Assign Variables **and start creating variable resources for each of the 4 outputs as per the below
- Error Message
- New Resource
- Resource Type = **Variable**
- API Name = **ErrorMessage**
- Data Type = **Text**
- Click **Done**
- GatewayLogRecord
- New Resource
- Resource Type = **Variable**
- API Name = **GatewayLogRecord**
- Data Type = **Record**
- Object = **Gateway Log**
- Transaction ID
- New Resource
- Resource Type = **Variable**
- API Name = **Transactionid **(case sensitive)
- Data Type = **Text**
- Click **Done**
- Was Error
- New Resource
- Resource Type = **Variable**
- API Name = **WasError**
- Data Type = **Boolean**
- Default Value =** {!$GlobalConstant.False}**
- Click **Done**
!

**Click done.**

Your Flow should now look like this

!

#### Error checking the $1 Authorization

Before moving on to the next step, it is a good idea to ensure that no errors occurred in the previous step. Specifically, that there was no error in the $1 auth attempted in the previous step. This will avoid running into errors later.

- Earlier you mapped a boolean output ‘WasError’ that will be true if the Authorization errored.
- Let’s add a decision element to check if that boolean is true or false.
- If it did not error, the flow can proceed to the next step
- If it did error out, you may want to display the error message to the user.
- In our example we are sending the user back to the credit card screen if there was an error, with the error message shown on top of the screen (this element was present before the Authorization was attempted as well, but since there was no error - after all the transaction had not occurred yet - the area would remain blank).
!

!

#### Setting/Getting the Customer ID

- USAePay requires that all payment methods be stored under an entry in their gateway for a ‘Customer’. Therefore we will create a customer in the gateway with the info that was already entered in previous screens.
- Since you may be saving more than one payment method for a given ‘customer’ (represented in Salesforce as an Account, Contact or some other record), we will store the USAePay Customer Profile ID in that record in Salesforce, so that on subsequent attempts to add a new payment method, the same customer ID can be used, and a new one need not be created.
- A field called ‘Customer Profile ID’ is included in this package on the contact object.
- If using a different object, create the field in that object.
- You can name the field anything- we recommend ‘Customer Profile IdD - Usaepay’
- We will now check if the related account/contact has a customer id. If there is one, one does not need to create it anew. However, if there isn’t one, we will want to create one now and store the ID in the contact record.
!

- Make a decision to check if the related contact has a null value for the ‘USAePay Customer ID
- If it is **not** null - assign that value in the Flow, and skip to the next step ‘Save Payment Method’
- If it **is** null, drag a Subflow element onto the canvas and choose the ‘Usaepay - Save Customer’ flow. Map the following values.
| Info_FirstName | Recordid>First_Name
| Info_LastName | Recordid>Last_Name
| Info_NamedCredential | ‘Usaepay’ or the constant that stores that value
| Info_SalesforceID | {!Recordid.id} (ie the contact or account id)
- Click **Manually Assign Variables**
- CustomerProfileId
- New Resource
- Resource Type = **Variable**
- API Name = **CustomerProfileId**
- Data Type = **Text**
- Click **Done**
- ErrorMessage
- Type **ErrorMessage ({!ErrorMessage})**
- GatewayLogRecord
- Type **Gateway Log Record ({!GatewayLogRecord})**
- Was Error
- Type **WasError ({!WasError})**
- Click **Done**
- **Save Flow**
!

#### Error checking the Customer Profile ID

Before moving on to the next step, it is a good idea to ensure that no errors occurred in the previous step. Specifically, that there was no error when creating the profile ID in the previous step. This will avoid running into errors later.

- Earlier you mapped a boolean output ‘WasError’ that will be true if the Authorization errored.
- Let’s add a decision element to check if that boolean is true or false.
- If it did not error, the flow can proceed to the next step
- If it did error, you may want to display the error message to the user in a new screen.

#### Saving the Customer Profile ID

- Select Update Record
- Update the related contact/account record as below.
!

#### Save Payment Method

Once the credit card has been authorized and the customer ID is created in Usaepay and saved in/referenced from the contact (or other object) record, the final step is to save the payment method in USAePay.

- Drag a Subflow Element from the left side of the Flow Builder and choose “Usaepay - Save Payment Method”
- Map the following fields:
| ACH_AccountNumber | From the ACH Screen | Only if this will be used for ACH
| ACH_AccountType | From the ACH Screen | Only if this will be used for ACH
| ACH_RoutingNumber | From the ACH Screen | Only if this will be used for ACH
| ACH_FirstName | ACH Screen>First_Name_ACH | Only if this will be used for ACH
| ACH_LastName | ACH Screen>Last_Name_ACH | Only if this will be used for ACH
| Auth_Transactionid | **TransactionId (**thisis the translation ID of the $1 auth that was created) | Only if this will be used for Credit Card
| Info_CustomerProfileId | **CustomerProfileid **(this is the customerprofileid that was saved to the contact) | Always used
| Info_NamedCredential | ‘Usaepay’ or the constant that stores that value | Always used
| Info_SaveACH | **New Resource (see below) **This is a boolean that should be TRUE if the method being stored is an ACH method. If it is a credit card it should be false. You can adapt this to your own circumstance (i.e. if you are only dealing with Credit Cards, you can hardcode this as FALSE) and not use a variable. | Always used
!

Map the following output values

!

#### Error checking the Payment Method

Before moving on to the next step, it is a good idea to ensure that no errors occurred in the previous step. Specifically, that there was no error when creating the payment method from the previous step. This will avoid running into errors later.

- Earlier you mapped a boolean output ‘WasError’ that will be true if the Authorization errored.
- Let’s add a decision element to check if that boolean is true or false.
- If it did not error, the flow can proceed to the next step
- If it did error, you may want to display the error message to the user in a new screen.
!

- Click **Done**

#### Creating a Salesforce Record for the Saved Payment Method

Create an assignment to set the values that will be used in the Payment Method record in Salesforce. We have set values for commonly used fields, but you can choose the fields that are important for you. We are also using the Payment Method object that is included with this package, but you are free to use any object you wish.

We also reference the Gateway Log object. That object is included in the package, and each callout to USAePay will create a Gateway Log record automatically. For data integrity, some values should be taken from the Gateway log record, and not from the assignments in this flow.

| **Variable** (using the included Payment Method object fields) | **Value** | **Description**
| Account Type | GatewayLogRecord>Paytram_Account_Type_C | Set if it is ACH Checking or Savings account
| Active | True | Set if this is an active payment method. If you’ve just created it, it likely is
| Contact | Recordid>Contact ID | The contact/account to relate the payment method to.
| Customer ID | CustomerProfileId | The customer profile ID from the contact
| Expiration Date | GatewayLogRecord>Paytram_Expiration_Date_c | Expiration date of the Credit Card
| First Name | You will want to use a formula field for this, since there are different first name fields depending if ACH or Card was used
IF({!formulaIsACH}, {!First_Name_ACH}, {!First_Name}) | Customer First Name
| Gateway Log | GatewayLogRecord>GatewayLogRecord.Record ID | The related gateway log that was created for this payment method
| Last 4 | You will want to use a formula field for this
RIGHT({!GatewayLogRecord.paytram__Card_Account_Number__c}, 4) | The last 4 digits of the card or bank account saved
| Last Name | You will want to use a formula field for this, since there are different last name fields depending if ACH or Card was used
IF({!formulaIsACH}, {!Last_Name_ACH}, {!Last_Name}) | Customer Last Name
| Payment Gateway | Gateway Log > Gateway | Which Gateway was this card saved for (this is helpful if you will use multiple gateway accounts in the future.
| Payment Profile | {!PaymentProfileId} | The ID of the saved payment method in USAePay
| Type | You will want to use a formula field for this
IF({!formulaIsACH}, "ACH", "Credit Card") | ACH or Credit Card
