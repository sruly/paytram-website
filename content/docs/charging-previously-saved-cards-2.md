# Charging Previously Saved Cards

<!-- status: publish, id 22433, parent 0, menu_order 0 -->

- Create a new screenflow, you will likely want to have a field for amount to charge, or retrieve the amount from a record (for example Amount on Opportunity)
- You will want to allow the user to select the payment method to charge, since each contact could have multiple saved payment methods
- Get the Payment Methods that are related to the contact you wish to charge
- Display the retrieved payment methods in a picklist, datatable, or any other component that allows the user to view and select the desired payment method. Store the values of the selected payment method.
- Add the Paytram - AcceptBlue- Charge Payment Method subflow to your flow.
- Map the following fields
- **Info_amount**= the amount to charge
- **Info_customerprofileid** = the customer profile id from the selected payment method
- **Info_paymentprofileid** = the payment profile id of the selected payment method
- **Info_namedcredential** = AcceptBlue
- **Info_Description** and **info_Invoice** = optional
- Check the Manually Assign Variables checkbox
- Create **text** variables for the **Error Message** and **Transction ID **responses
- Create a **record** variable for the GatewayLogRecord that is created when the charge card transaction is made
- Create a **boolean** variable for the WasError response. This is a true/false value that tells you if the transaction was successful or not.
- Use a decision element to determine whether to display the error message (if applicable) or create a payment record in Salesforce if the payment was successful.
!
