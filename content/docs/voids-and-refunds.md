# Voids and Refunds

<!-- status: publish, id 22397, parent 0, menu_order 0 -->

Note: In the Accept Blue Gateway, Refunds refer to previously batched transactions. Any amount up to the total charged can be refunded.

Voids refer to canceling a charge not yet batched and can only be for the exact amount that was charged.

## Voids

- To Void a payment, you must have the transaction ID stored in a record (usually, the Payment Record that was created at the time of the transaction).
- In your new void screenflow, get that ID using Flows’ Get Records component, or any other manner
- You may want to add a screen step where the user needs to confirm the amount or payment to be voided
- Access the **AcceptBlue - Void/Refund Transaction** Subflow
- Map the following fields
- **Info_DoRefund** = leave empty
- **Info_NamedCredential** = AcceptBlue
- **Info_TransactionID** = the transaction ID
- Check the Manually Assign Variables checkbox
- Create **text** variables for the **Error Message** and **Transaction ID** responses
- Create a **record** variable for the GatewayLogRecord that is created when the Void transaction is made
- Create a **boolean** variable for the WasError response. This is a true/false value that tells you if the transaction was successful or not.
- Use the WasError or Error Message to continue on to the next step (Marking the Payment Record as Void in Salesforce or deleting it) if there was no error, or displaying the error message if there was one.
!

## Refunds

- To Refund a payment, you must have the transaction ID stored in a record (usually, the Payment Record that was created at the time of the transaction).
- In your new refund screenflow, get that ID using Flows’ Get Records component, or any other manner
- You may want to add a screen step where the user needs to confirm the amount or payment to be voided, as well as the amount to Void (if different than the original transaction amount.
- Access the **AcceptBlue - Void/Refund Transaction** Subflow
- Map the following fields
- **Info_DoRefund** = true (Global Constant True)
- **Info_NamedCredential** = AcceptBlue
- **Info_TransactionID** = the transaction ID
- **Refund_Amount** = the amount to refund (it must be equal to or less than the original transaction amount.
- **Refund_Description** = optional
- Check the Manually Assign Variables checkbox
- Create **text** variables for the **Error Message** and **Transaction ID** responses
- Create a **record** variable for the GatewayLogRecord that is created when the charge card transaction is made
- Create a **boolean** variable for the WasError response. This is a true/false value that tells you if the transaction was successful or not.
- Use the WasError or Error Message to continue on to the next step (Marking the Payment Record as Refunded, or creating a new negative value record) if there was no error, or displaying the error message if there was one.
