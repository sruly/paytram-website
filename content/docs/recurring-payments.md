# Recurring payments

<!-- status: publish, id 22403, parent 0, menu_order 0 -->

In Paytram any record that has an amount value and is able to be related to a payment method can be charged by using the Charge Payment Method subflow.

Recurring payments are simply dated records with amounts and a reference to the payment method to charge. A daily scheduled flow can run to retrieve the records with the current date and process the charge.

There are therefore two separate parts of handling recurring payments.

- Creating multiple records at the desired recurring schedule (i.e. monthly, weekly, annually, etc)
- Processing the charges on the correct dates

## Creating multiple records according to a recurring schedule

Paytram includes a subflow calculator to help split and calculate dates for recurring schedules.

For example, a payment of $1200 split over 12 months would equal 12 payments of $100 each.

Creating those 12 payment records, each dated with the correct date, would be time consuming.

Our subflow helps with that.

You will need fields for (or retrieve these values from existing records data)

- Date to start
- Number of payments
- Total amount to charge (which will be split by the number of payments for each instance of the charge)
In your create recurring payments flow, add the Paytram - Tool - Schedule Payments Calculator

For general usage map these fields

- **Frequency** (appropriate values are Monthly, Weekly, Quarterly, or Annually
- **# of iterations** = number of payments
- **Start Date **= date to start
- **Total Amount** = total amount
- Check the Manually Assign Variables checkbox
- Create a **currency** variables for **AmountPerPayment** field
- Create a **date collection** variable for the **ScheduledDates** field
For example if the total amount was $1200, # of iterations was 12, and start date was 1/1/2025, the calculator will return values of $100 for AmountPerPayment, 1/1/2025 for FirstScheduledDate, 1/1/2026 for LastScheduledDate, and the following dates for the date collection variable: 1/1/2025, 2/1/2025, 3/1/2025, 4/1/2025, 5/1/2025…..12/1/2025.

You can then loop that date collection and create payment records with those future dates and the computed amount. You will likely want to add some flag in the record to indicate that this record was not paid (i.e. have a Paid checkbox that is unchecked, or a checkbox that indicates that this is a future scheduled credit card payment).

Additionally you will likely want to reference the payment method to charge. This can be done as a step in the flow similarly to the Charging Previously Saved Cards above. Store the selected card as a lookup in the payment record you will be creating.

### Advanced usage

- Custom months between payments can be used instead of frequency. For example 8 would create a date collection like 1/1/2025, 9/1/2025, 5/1/2026, etc.
- If you would like to charge the last day of the calendar month (which is not constant; months can have 28-31 days), enable use last day of month
- If UseStartDateForFirstPayment is enabled and has a value, then the first date in the collection would be the date specified, and the second payment would be the last day of the following month. This can be useful if you would like to charge most payments on the last day of the month, but the first payment is to be made earlier.
- In these cases, you may want to map the following Output variables as well
- Create a **date** variable for the **FirstScheduledDate** field
- Create a **date** variable for the **LastScheduledDate **field

## Creating open ended recurring payments (i.e. subscription)

If you would like to charge the same amount on a schedule (commonly used for subscription fees), then you would not be using the Flow calculator tool. Instead you’d just need a record with the following fields

- Amount to charge
- Day of month to charge
- Payment method lookup
- Alternatively you can create a checkbox field on a payment method ‘Default’, and get the default payment method of the contact each time the recurring payment is to run.
- Then, follow the instructions below to lean how to charge the amount on the correct day

## Processing the charges on the correct dates

Note: this process can be used for any future dated payment, for example a one time future payment. It is not exclusive to a set of recurring payments.

To charge payment records that have a date, amount, and lookup to a payment method, create a scheduled flow that runs daily at a specific time (ie 6am daily).

- Get all records that match the criteria. For example, get all payment records dated today that have a related payment method lookup, that are unpaid or have some other flag indicating that they are to be charged.
- Insert a Wait element on the scheduled flow- the minimum amount of time to wait is 1 minute. This is not a feature of Paytram but a limitation of Salesforce. Add the Paytram - Accept Blue - Charge Payment Method Recurring subflow
- Map the following fields
- **Info_amount**= the amount to charge
- **Info_customerprofileid** = the customer profile id from the looked up payment method
- **Info_paymentprofileid** = the payment profile id of the looked up payment method
- **Info_namedcredential** = AcceptBlue
- **Info_Description** and **info_Invoice** = optional
- Check the Manually Assign Variables checkbox
- Create **text** variables for the **Error Message** and **Transaction ID **responses
- Create a **record** variable for the GatewayLogRecord that is created when the charge card transaction is made
- Create a **boolean** variable for the WasError response. This is a true/false value that tells you if the transaction was successful or not.
- Use a decision element to determine whether to log an error message to a field on the payment record or update the payment record in Salesforce if the payment was successful to indicate that it was paid (i.e. check a Paid checkbox).
