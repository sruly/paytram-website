# Screenshots to retake

31 of 31 still needed. Take each one in a Salesforce org with Paytram and Accept Blue set up. Save it in this folder under the file name shown, then run `node tools/build-guide.js`.

## Connect Accept Blue

Page: mockup/guide/accept-blue.html

**accept-blue-01.png**

- Comes after: 1. Navigate to Setup > Named Credentials. / 2. Click the External Credentials tab.
- Followed by: 3. Click New.

**accept-blue-02.png**

- Comes after: 8. In the credential record, scroll down to locate the Principals section and click New to create a new Principal record. / Add the following values:
- Followed by: 9. Parameter name: blank

**accept-blue-03.png**

- Comes after: 1. Name: token / 2. Value: (Paste the value you copied earlier of the Tokenization Key)
- Followed by: 8. Click Save.

**accept-blue-04.png**

- Comes after: 5. Select all Callout Options. / 6. Allowed Namespaces for Callouts: ‘paytram’.
- Followed by: Click Save.

## Charge a card

Page: mockup/guide/charge-a-card.html

**charge-a-card-01.png**

- Comes after: Below is a sample Flow that illustrates getting an Opportunity record (which has an Amount field that can be used as the Amount to Charge), and displaying a screen with user inputs for the credit card number. This screen can also contain additional, optional info like Billing Name and Address, if desired, or a currency field to enter the Amount to Charge manually. The Paytram Charge Card Subflow is mapped with data, and will return a response with a success or error message. If successful, a payment record is created. If not, an error message is displayed on the Flow Screen.
- Followed by: Tip: You may want to add additional fields in your payment form such as Name, address, email, etc. You can add fields for that data and prefill the fields from a related Contact or Account record.

**charge-a-card-02.png**

- Comes after: The Paytram Process Card Button component is used in place of the default ‘Next’ or ‘Make Charge’ button so you will likely want to place it on the bottom of the screen. This button is responsible for securely trading the raw credit card information for the secure token, and then navigating to the next step of the Flow. / 1. Add both components to your Screen Flow.
- Followed by: 2. You must configure the Paytram Process Card Button component first.

**charge-a-card-03.png**

- Comes after: 5. Label: Credit Card field label (Optional) / 6. Using Sandbox: True or False depending on whether you are using a Sandbox.
- Followed by: 7. Because you will use the Paytram Process Card Button instead of the standard ‘Next’ or ‘Finish’ button, configure the Flow Footer to hide the standard button.

**charge-a-card-04.png**

- Comes after: 1. Add the Charge Card/ACH Subflow to your Flow canvas below your Screen Flow element. Map the Output fields as follows: / 2. CC_CreditCardToken: This is the output token of the Credit Card Input component you configured in the previous step. In this example, the API name is ‘credit_card_fields’, therefore the path is All Resources > creditcardscreen > credit_card_fields > Credit Card Token.
- Followed by: 3. Info_Amount: This maps the value for the amount you want to charge. This may be sourced from a previous step in the screenflow or directly from a record, depending on how you designed the Flow.

**charge-a-card-05.png**

- Comes after: 4. Info_CardorACHorAUTH: Enter ‘Card’ or ‘ACH’ or ‘AUTH, depending on whether you want to charge a Credit Card, charge an ACH method, or charge (capture) a previously made Credit Card Authorization. To make an AUTH transaction (Authorize) instead of a charge (Capture), [see here.]( / 5. Info_NamedCredential: Enter the API name of the Named credential. In this example, ‘AcceptBlue’.
- Followed by: 6. The other ‘Info_’ fields are self-explanatory and optional.

## Charge a bank account (ACH)

Page: mockup/guide/charge-ach.html

**charge-ach-01.png**

- Comes after: 2. This will place a Checking/Savings choice on your page with the correct values already set. / Once the 3 fields are on your page they will look something like this
- Followed by: Map these three fields to the corresponding ‘ACH’ fields in the Charge Card/ACH Subflow.

**charge-ach-02.png**

- Comes after: Map these three fields to the corresponding ‘ACH’ fields in the Charge Card/ACH Subflow. / Set the Info_CardorACHorAUTH value to ‘ACH’ and leave the CC_CreditCardToken blank.
- Followed by: Continue to map fields as you would in any scenario to process with ACH. The only differences are:

## Save a card

Page: mockup/guide/save-a-card.html

**save-a-card-01.png**

- Comes after: Cards – or more specifically a customer profile ID and payment profile ID that represent cards– are typically stored as records in an object. This enables multiple cards to be associated with a Contact or an Account. You can either use the Payment Method object that is included with Paytram or use your own object. If you choose to create your own object, you can see which fields are needed by referencing the Payment Method object. / Here is an example of a Payment Method record displaying the Gateway Info. This record is associated with the Contact record as a Related object.
- Followed by: ### Understanding Customers and Payment Profiles

**save-a-card-02.png**

- Comes after: ### Creating your Screen Flow
- Followed by: Note: While not absolutely necessary, payment methods will usually be saved under Salesforce Contacts or Accounts. In these instructions, we assume you are relating saved Payment Methods to Contacts in Salesforce. You can adapt these instructions to your unique use case.

**save-a-card-03.png**

- Comes after: Paytram includes a field called Customer Profile ID on the Contact object. This field is used to store the Customer Profile ID that is generated the first time a customer is created in the gateway. You will reference this field to determine if the Customer has already been created in the Gateway (in which case only the Payment Method needs to be created in the Gateway) or if both the Customer and the Payment Method need to be created in the Gateway.
- Followed by: Just as you would do if making a charge, design a Screen Flow with credit card input fields. You can pre-fill the fields for name, address, etc. from the Contact record to the Screen Flow fields, or choose to map those values directly to the Save Customer Subflow. You will also want to check if the Customer Profile ID field has a value. If so, you will want to use that value in your Flow when cr

**save-a-card-04.png**

- Comes after: Follow the 2 step instructions below to create a customer, then create the payment method separarely. This allows you to create multiple payments methods under a single customer. / When using the NMI gateway, you will create the customer and save the payment method using the Paytram - NMI - Save Payment Method subflow. This is because each payment method will be saved under a new customer in the gateway (even if is the same payor). We will indicate which areas to skip below.
- Followed by: 1. Add a Screen element to the canvas and configure it with your input fields like Name, (Amount to Charge - if you are saving and charging at the same time), etc.

**save-a-card-05.png**

- Comes after: 5. Label: Enter a label for the component or leave blank. / 6. Using Accept Blue Sandbox: As appropriate, set this Global Constant to ‘True’ or ‘False’.
- Followed by: 3. Add the Paytram Process Card Button to the Screen Flow and configure the fields.

**save-a-card-06.png**

- Comes after: 3. Navigate on Click: Set to ‘True’. / 4. Set Component Visibility: Always.
- Followed by: 5. Click Done.

**save-a-card-07.png**

- Comes after: 2. 1. If null, continue to update the Contact record and create a Customer Profile ID. (See Step 4.) / 2. If not null, store the value of the Customer Profile ID in a variable and proceed to creating the Payment Method.
- Followed by: 3. If the Contact does not have an Accept Blue Customer Profile ID, you can use Paytram components to update the Contract record and then save the card using the Save Card Flow using Paytram components. Under your ‘No’ Decision path, add the Paytram – AcceptBlue - Save Customer Subflow and map the following fields:

**save-a-card-08.png**

- Comes after: 3. Info_NamedCredential: ‘AcceptBlue’. / 4. The Contact’s Salesforce ID (optional).
- Followed by: 5. Check the Manually Assign Variables checkbox. Then:

**save-a-card-09.png**

- Comes after: 2. Create a record variable for the GatewayLogRecord that is created when the charge card transaction is made. / 7. Create a boolean variable for the WasError response. This is a true/false value that tells you if the transaction was successful or not.
- Followed by: Now that the Customer Profile ID is either created - or previously created and retrieved - you can move on to creating the Payment Method in Accept Blue.

**save-a-card-10.png**

- Comes after: 3. Info_NamedCredential: ‘AcceptBlue’ / 4. CC_CreditCardToken: The output Token of the Credit Card fields component. (Navigate to that Screen Flow component and you will see the Token value to select).
- Followed by: 5. Info_CustomerProfileID: The newly created or retrieved Customer Profile ID. (this is not needed for NMI)

**save-a-card-11.png**

- Comes after: In the Create Records element, assign the following field values: / 1. Payment method name: Input any value. Paytram installs a Flow that will rename the payment method with an appropriate name in the format {Contact Name} | Credit Card or ACH | Credit Card Type | Expiration Date. You can see this on the Payment Method record page:
- Followed by: 2. Active: True

## Charge a saved card

Page: mockup/guide/charge-a-saved-card.html

**charge-a-saved-card-01.png**

- Comes after: 4. Info_NamedCredential: ‘AcceptBlue’. / 5. Info_Description and info_Invoice: optional
- Followed by: 6. Check the Manually Assign Variables checkbox. Then create:

## Set up recurring payments

Page: mockup/guide/recurring-payments.html

**recurring-payments-01.png**

- Comes after: 1. Create a Flow called, for example, ‘Create Recurring Payments’. / 2. Configure the Screen with the Date to Start, Number of Payments, Frequency of Payments (if there is more than one option) and Total Amount to Charge fields.
- Followed by: 3. Add the Paytram - Tool - Schedule Payments Calculator Subflow to the canvas and (for general usage) map the following fields:

**recurring-payments-02.png**

- Comes after: 3. Start Date: Date to Start / 4. Total Amount: Total amount to charge
- Followed by: For our example of $1200, with the Number of iterations as 12 and a start date of 1/1/2025, the calculator will return values of $100 for AmountPerPayment, 1/1/2025 for FirstScheduledDate, 12/1/2025 for LastScheduledDate, and the following dates for the date collection variable: 1/1/2025, 2/1/2025, 3/1/2025, 4/1/2025, 5/1/2025…..12/1/2025.

## Void a payment

Page: mockup/guide/void-a-payment.html

**void-a-payment-01.png**

- Comes after: Tip: Although not required, you may want to add a step for the user to confirm the amount or the payment to be voided as we have done in our sample. / 1. In your Flow, use the Get Records component to retrieve the payment record ID.
- Followed by: 2. Add the Void/Refund Transaction Subflow to the canvas.

**void-a-payment-02.png**

- Comes after: The instructions below demonstrate a common scenario of Voiding a payment record. / 2. Add a Decision element as the next step in your Flow. Use the ‘WasError’ resource in your Decision configuration to determine if the transaction (Void) was successful.
- Followed by: 3. Next add the Update Records element to your Flow. You might opt to mark the Payment Record as Void in Salesforce or choose to delete the record. In our example, we have updated the record to mark the payment as Void.

**void-a-payment-03.png**

- Comes after: 3. Next add the Update Records element to your Flow. You might opt to mark the Payment Record as Void in Salesforce or choose to delete the record. In our example, we have updated the record to mark the payment as Void.
- Followed by: If there was no transaction error, you may also choose to display a successful operation message to the user or to display the error message if the transaction was unsuccessful.

**void-a-payment-04.png**

- Comes after: 3. Next add the Update Records element to your Flow. You might opt to mark the Payment Record as Void in Salesforce or choose to delete the record. In our example, we have updated the record to mark the payment as Void. / If there was no transaction error, you may also choose to display a successful operation message to the user or to display the error message if the transaction was unsuccessful.
- Followed by: 4. Save the Flow.

**void-a-payment-05.png**

- Comes after: 4. Save the Flow. / When complete, your Flow might look something like this:
- Followed by: (end of page)

## Refund a payment

Page: mockup/guide/refund-a-payment.html

**refund-a-payment-01.png**

- Comes after: 2. Info_NamedCredential: Type ‘AcceptBlue’ or the name of the External Credential / 3. Info_TransactionID: Select Transaction ID for the payment from the Get Records component.
- Followed by: 4. Refund_Amount: The amount to refund (it must be equal to or less than the original transaction amount.
