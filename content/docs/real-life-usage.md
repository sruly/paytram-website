# Real Life Usage

<!-- status: publish, id 22405, parent 0, menu_order 0 -->

When using Paytram, you will likely not be creating entirely separate Flows for each of the processes mentioned above.

For example, when making a payment, you may want to give the user the option to save the card as well. You can add a checkbox ‘save payment method’ to the payment form, and then use decision elements to route the Flow to the Save Customer > Save Payment Method > Charge Saved Payment Method if the checkbox was checked, and to a simple Accept Blue Charge Card/ACH subflow if the checkbox was not checked.

Similarly for voids and refunds, you will likely make a single screenflow that has the option to void or refund, with a decision that sets the parameters correctly depending on the users choice at runtime.
