> For the complete documentation index, see [llms.txt](https://fast-track-digital.gitbook.io/paytram-documentation/llms.txt). Markdown versions of documentation pages are available by appending `.md` to page URLs; this page is available as [Markdown](https://fast-track-digital.gitbook.io/paytram-documentation/voids-and-refunds/voids.md). Agents can also search and read this documentation through its [MCP server](https://fast-track-digital.gitbook.io/paytram-documentation/~gitbook/mcp).

# Voids

{% hint style="info" %}
Note: In most gateways, Refunds refer to previously batched transactions. Any amount up to the total charge can be refunded. Voids refer to canceling a charge not yet batched and can only be for the exact amount that was charged. Stripe only allows refunds, not Voids.
{% endhint %}

{% hint style="warning" %}
**The screenshots and names of Components and Fields were taken on an installation that was using the ‘Accept Blue’ gateway. Other gateways screens and components will be similar but a bit different, and the names of the fields will be specific to the gateway you are configuring for (eg. ‘Authorize.net Credit Card Fields Component’ instead of ‘Accept Blue Credit Card Fields Component’)**
{% endhint %}

### &#x20;Required Data

| Data you will need to make Void a payment | Where to get this data from                                                | Notes                                                                                                  |
| ----------------------------------------- | -------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| <p>The Transaction ID</p><p><br></p>      | A payment, or the payment gateway log record attached to a payment.        | <p><br></p>                                                                                            |
| Named Credential                          | API Name of the Credential you created with the Configuration steps above. | This will generally be constant, but can vary if you are using Paytram with multiple gateway accounts. |

### Logical next steps in your Screenflow

| If the transaction was successful                                  | If the transaction failed       |
| ------------------------------------------------------------------ | ------------------------------- |
| Update the payment record to indicate that the payment was voided. | Show the error message response |

## Voids

To Void a payment, create a Screen Flow using the Void/Refund Transaction Subflow. First you must retrieve the Transaction ID from the record in which it is stored, usually the Payment Record that was created at the time of the transaction. Then, pass that transaction ID to the Void/Refund subflow.

{% hint style="info" %}
Tip: Although not required, you may want to add a step for the user to confirm the amount or the payment to be voided as we have done in our sample.
{% endhint %}

1. In your Flow, use the Get Records component to retrieve the payment record ID.

<figure><img src="https://lh7-rt.googleusercontent.com/docsz/AD_4nXeBBpTza78iq2uCaXvWc3djqctEfszN3IbxyvfkAeYuYwGU_G73N8t1CConppxolGhhEFHS9YZjA_ZmUc_rvGuihn_3eoYPt5qG0uy9JaDghAs9skV6WTfe7b9xLn5_zJ9CFlLcJE5TlUM6yNGGCvQ?key=esorVVMR3D62PAiYn8TVv7VL" alt=""><figcaption></figcaption></figure>

2. Add the Void/Refund Transaction Subflow to the canvas.
3. Map the following fields:
4. 1. Info\_DoRefund: Toggle **OFF**. This is only used for refunds, not Voids.
   2. Info\_NamedCredential: Select to include and type ‘AcceptBlue’ or the name of the External Credential to use.
   3. Info\_TransactionID: Select to include and retrieve the Transaction ID from the Get Records component.

<figure><img src="https://3963923104-files.gitbook.io/~/files/v0/b/gitbook-x-prod.appspot.com/o/spaces%2FxDloOn8rXTBChTmzNkgG%2Fuploads%2FaU5GwqfCoPVXDw00WTFk%2Fimage.png?alt=media&amp;token=6297e484-2092-4c88-b1bb-4092e27b3c66" alt=""><figcaption></figcaption></figure>

{% hint style="info" %}
Tip: You will likely want to add additional functions to the Flow. For example, you might want to add a step to update the Salesforce Payment Record to indicated it was Voided, or perhaps delete it. You may also want to display a confirmation on screen to the user, or might want to display an Error on a Screen Component if it wasn’t.&#x20;

You may also choose to store the transaction ID of the Void transaction as well as the Gateway Log record.&#x20;

**The instructions below demonstrate a common scenario of Voiding a payment record.**
{% endhint %}

2. Add a Decision element as the next step in your Flow. Use the ‘WasError’ resource in your Decision configuration to determine if the transaction (Void) was successful.<br>

   <figure><img src="https://lh7-rt.googleusercontent.com/docsz/AD_4nXegA_8RBYb9N8Pe9USKgXwEVrmD7EMkxXCxx5nB9RTntlJCqsIz6tObeCZCkfREYGYY2j0P6pJNgy7USmxf8uI9i9TEo2R48c_pm0M6m66B3lMZ_NIVStAtYO_fYXvmawraNZN4F3ToSp7YV2fx74E?key=esorVVMR3D62PAiYn8TVv7VL" alt=""><figcaption></figcaption></figure>
3. Next add the Update Records element to your Flow. You might opt to mark the Payment Record as Void in Salesforce or choose to delete the record. In our example, we have updated the record to mark the payment as Void.\
   \
   ![](https://lh7-rt.googleusercontent.com/docsz/AD_4nXcBZXIyMFFYzzprhbsr2WGtCXXtOw3fjM4sfKQac3L-ihSv9gfDmTbLIt9wBnpxj7klvHemLIrZMwRTahYeW9prr6e1AM3gr9zegkGmbqVfIV96woli6bNI1qkjse-qdN0R053HtcTx5gbRZ7PTVw?key=esorVVMR3D62PAiYn8TVv7VL)\
   \
   If there was no transaction error, you may also choose to display a successful operation message to the user or to display the error message if the transaction was unsuccessful.

   <figure><img src="https://lh7-rt.googleusercontent.com/docsz/AD_4nXeav9N0Dvre4i09AkzYx2sLU793UnMLTDxVY8Pk69hb6d996SxGSbaxQ2swmXrbAfb-B0PPi6QQ5NELf1mFws_KPvEPRBDKHLlmc1Xu0oQbpgiPgDI7bnvenBN2xtu1C1j4G8ZTrRnBeVrfltrj6g?key=esorVVMR3D62PAiYn8TVv7VL" alt=""><figcaption></figcaption></figure>
4. Save the Flow.

When complete, your Flow might look something like this:

<figure><img src="https://lh7-rt.googleusercontent.com/docsz/AD_4nXckNZXY2UxEPQhMPpA5BcXH5G9nc4TGLY1MEBLoICYUfUOXl6usWwnGTxDbbSIKmAPu_Ti9lOj4_0bmy6j4NR8GKWI5xDm1fT2wGUb561ofseEvNhczSjkCKe85ZdD5ODLiNe8yARbt9vJ47w0gGEo?key=esorVVMR3D62PAiYn8TVv7VL" alt=""><figcaption></figcaption></figure>

<br>
