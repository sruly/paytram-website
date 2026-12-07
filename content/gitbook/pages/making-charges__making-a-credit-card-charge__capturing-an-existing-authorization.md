> For the complete documentation index, see [llms.txt](https://fast-track-digital.gitbook.io/paytram-documentation/llms.txt). Markdown versions of documentation pages are available by appending `.md` to page URLs; this page is available as [Markdown](https://fast-track-digital.gitbook.io/paytram-documentation/making-charges/making-a-credit-card-charge/capturing-an-existing-authorization.md). Agents can also search and read this documentation through its [MCP server](https://fast-track-digital.gitbook.io/paytram-documentation/~gitbook/mcp).

# Capturing an Existing Authorization

{% hint style="warning" %}
**The screenshots and names of Components and Fields were taken on an installation that was using the ‘Accept Blue’ gateway. Other gateways screens and components will be similar but a bit different, and the names of the fields will be specific to the gateway you are configuring for (eg. ‘Authorize.net Credit Card Fields Component’ instead of ‘Accept Blue Credit Card Fields Component’)**
{% endhint %}

If you have previously created an Auth only transaction that you want to then charge, you need to pass the ‘Auth\_TransactionId’ field of that transaction to the Charge Card/ACH Subflow.

You do not need to map all the other fields, but you do need to map:

* The Info\_Amount field with the amount to charge, if different than the original Auth Amount.
* The Info\_CardorACHorAUTH field to **Auth**.
* Do **not** map the CC-CreditCardToken field

<figure><img src="https://3963923104-files.gitbook.io/~/files/v0/b/gitbook-x-prod.appspot.com/o/spaces%2FxDloOn8rXTBChTmzNkgG%2Fuploads%2F6pzxASz5a7Xmu0vLhbX2%2FSCR-20250120-lk0.png?alt=media&amp;token=42ebc0f5-7c82-442a-bddb-ad3687383db1" alt=""><figcaption></figcaption></figure>
