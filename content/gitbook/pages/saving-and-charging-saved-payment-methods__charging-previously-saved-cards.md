> For the complete documentation index, see [llms.txt](https://fast-track-digital.gitbook.io/paytram-documentation/llms.txt). Markdown versions of documentation pages are available by appending `.md` to page URLs; this page is available as [Markdown](https://fast-track-digital.gitbook.io/paytram-documentation/saving-and-charging-saved-payment-methods/charging-previously-saved-cards.md). Agents can also search and read this documentation through its [MCP server](https://fast-track-digital.gitbook.io/paytram-documentation/~gitbook/mcp).

# Charging Previously Saved Cards

{% hint style="warning" %}
**The screenshots and names of Components and Fields were taken on an installation that was using the ‘Accept Blue’ gateway. Other gateways screens and components will be similar but a bit different, and the names of the fields will be specific to the gateway you are configuring for (eg. ‘Authorize.net Credit Card Fields Component’ instead of ‘Accept Blue Credit Card Fields Component’)**
{% endhint %}

Required Data

{% tabs %}
{% tab title="Most Gateways" %}
Continue reading
{% endtab %}

{% tab title="NMI" %}
You will only be using the Customer Profile ID, not the Payment ID. Ignore all references to Payment Id.
{% endtab %}
{% endtabs %}

| Data you will need to charge a saved card | Where to get this data from                                                | Notes                                                                                                 |
| ----------------------------------------- | -------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| Named Credential                          | API Name of the Credential you created with the Configuration steps above. | This will generally be constant, but can vary if you are using Paytram with multiple gateway accounts |
| <p>The Amount to charge</p><p><br></p>    | A screenflow field or data stored in a record.                             | <p><br></p>                                                                                           |
| Customer Profile ID                       | Payment Method record                                                      | <p><br></p>                                                                                           |
| Customer Payment ID                       | Payment Method record                                                      | <p><br></p>                                                                                           |

Logical next steps to do in your Screenflow

| If the transaction was successful                                                               | If the transaction failed       |
| ----------------------------------------------------------------------------------------------- | ------------------------------- |
| Create a record in Salesforce that represents the charge that was made (e.g., a Payment record) | Show the error message response |

Charging a saved payment method is somewhat similar to charging a new card. Instead of showing credit card inputs on a form to collect details of the card, you will present users with a list of Payment Records related to the Contact or Account you wish to charge. Once a Payment Record is selected in the Flow, its field data, including the Customer Profile ID and Payment Profile ID will be available to pass to the Charge Payment Method Subflow.

{% hint style="info" %}
When charging a saved method from a screenflow, use the Charge Payment Method subflow.

When charging from other flow types (ie record triggered or scheduled etc)\
• If your see a "Charge Payment Method Recurring" subflow, use that.

• If you only have a "Charge Payment Method" subflow, use that, but it must run on the Async flow path, not immediately.
{% endhint %}

1. Use a Get Records element to retrieve the Payment Methods that are related to the Contact you wish to charge, for the gateway you want to charge to (if using multiple gateways or gateway accounts).
2. Display the retrieved payment methods in a picklist, datatable, or any other component that allows the user to view and select the desired payment method. Store the values of the selected payment method.
3. Add the Charge Payment Method Subflow to your Flow.
4. Map the following fields:
5. 1. Info\_Amount: The amount to charge.
   2. Info\_CustomerProfileId: The Customer Profile Id from the selected payment method.
   3. Info\_PaymentProfileId: The Payment Profile Id of the selected payment method.
   4. Info\_NamedCredential: ‘AcceptBlue’.
   5. Info\_Description and info\_Invoice: optional<br>

      <figure><img src="https://lh7-rt.googleusercontent.com/docsz/AD_4nXec2jQSc_xHGCvG4FOXafHEptVJ6ZISc-9puGodCXMFAhmp1mOzcas3lNjmRWMBswZ77PZs1p8lIfyApJZtxowFBc49e2BLnM4ry-1n9esfznnperNMrRLiQruvYx_L_7ILUkEQM6n9Hy2eJvQv274?key=esorVVMR3D62PAiYn8TVv7VL" alt=""><figcaption></figcaption></figure>
6. Check the Manually Assign Variables checkbox. Then create:
7. 1. Text variables for the Error Message and Transaction ID responses
   2. A record variable for the GatewayLogRecord that is created when the charge card transaction is made.
   3. A boolean variable for the WasError response. This is a true/false value that tells you if the transaction was successful or not.

Use a Decision element to determine whether to display the error message (if applicable) or create a payment record in Salesforce if the payment was successful.
