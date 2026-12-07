> For the complete documentation index, see [llms.txt](https://fast-track-digital.gitbook.io/paytram-documentation/llms.txt). Markdown versions of documentation pages are available by appending `.md` to page URLs; this page is available as [Markdown](https://fast-track-digital.gitbook.io/paytram-documentation/making-charges/making-an-ach-charge.md). Agents can also search and read this documentation through its [MCP server](https://fast-track-digital.gitbook.io/paytram-documentation/~gitbook/mcp).

# Making an ACH Charge

{% hint style="warning" %}
**The screenshots and names of Components and Fields were taken on an installation that was using the ‘Accept Blue’ gateway. Other gateways screens and components will be similar but a bit different, and the names of the fields will be specific to the gateway you are configuring for (eg. ‘Authorize.net Credit Card Fields Component’ instead of ‘Accept Blue Credit Card Fields Component’)**
{% endhint %}

ACH Payments are created similar to the way you create Card payments. However, instead of the **Custom  Credit Card Input** and **Paytram Process Card Button** components, you will add **three** custom text fields to the Flow screen where the payment information is to be entered.\
You will need to add fields for:

1. Account Number
2. Routing Number
3. Checking or Savings choice fields (likely as radio buttons or picklist options).

   1. Note: Some gateways have specific requirements how the Checking and Savings options are used. We have created a  Flow Choice Set that you can use to easily add the Checking/Savings options easily that work for your chosen gateway. Create a new resource with the following values
      1. Type  = Picklist Choice Set
      2. API Name = your choice
      3. Object = Paytram Helper
      4. Datatype = can be picklist or radio buttons
      5. Fields - choose Account \_Type\_{your gateway} (eg  Account \_Type\_Accept\_Blue
   2. This will place a Checking/Savings choice on your page with the correct values already set.

   <figure><img src="https://3963923104-files.gitbook.io/~/files/v0/b/gitbook-x-prod.appspot.com/o/spaces%2FxDloOn8rXTBChTmzNkgG%2Fuploads%2FqTh1rS8r7JPCpy90LL8S%2Fimage.png?alt=media&amp;token=716d68dc-8fc0-4d26-b8a1-ff794034938b" alt=""><figcaption></figcaption></figure>

Once the 3 fields are on your page they will look something like this

<figure><img src="https://lh7-rt.googleusercontent.com/docsz/AD_4nXeMdAFJsRnajedEtTaxj_4XRIN1C6e7AqtEcO-7onfrgHmWD9TP8djlEFyGLCd_aYgk4qKekkt8NF6HI4aYz6s5-f2v7I2wyoq2wHlAxKPdam3AxSV1SqX5lv2aWTDDQNfi8sFCRhWNavgE6pcabf0?key=esorVVMR3D62PAiYn8TVv7VL" alt=""><figcaption></figcaption></figure>

Map these three fields to the corresponding ‘ACH’ fields in the Charge Card/ACH Subflow.

Set the Info\_CardorACHorAUTH value to ‘ACH’ and **leave the CC\_CreditCardToken blank.**

<figure><img src="https://lh7-rt.googleusercontent.com/docsz/AD_4nXfAww5DgydJolibpYnNlaMITdrNxXImBYPJnzVgVpI7cmEHZa5wGpGyVm3tg072tgKbjYgLRcSdReHjJ6KStE7N_PcbMsJYDX1UVc_J0jnmO42FX7fNkHinyO3QWwiyW1w3kLQWVFcEylOLPJmcdfk?key=esorVVMR3D62PAiYn8TVv7VL" alt=""><figcaption></figcaption></figure>

{% hint style="warning" %}
Continue to map fields as you would in any scenario to process with ACH. The only differences are:

* You are mapping 3 ACH fields instead of CC\_Creditcardtoken
* Info\_CardorACHorAuth field should be set to ACH&#x20;
* For saving a payment method, SaveACH should be set to True.
  {% endhint %}
