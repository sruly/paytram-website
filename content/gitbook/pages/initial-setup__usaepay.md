> For the complete documentation index, see [llms.txt](https://fast-track-digital.gitbook.io/paytram-documentation/llms.txt). Markdown versions of documentation pages are available by appending `.md` to page URLs; this page is available as [Markdown](https://fast-track-digital.gitbook.io/paytram-documentation/initial-setup/usaepay.md). Agents can also search and read this documentation through its [MCP server](https://fast-track-digital.gitbook.io/paytram-documentation/~gitbook/mcp).

# USAePay

In this step you will first use a special Paytram **Flow** to convert your API key and PIN into a special encoded format for use with Paytram, create an **External credentials**,  and  create a **Named credential.**

{% hint style="warning" %}
Important: When creating your credentials, use the exact spelling and capitalization indicated and follow the credential creation and Flow run in order.
{% endhint %}

## Retrieve or create your API keys from the Gateway

You will need your API Key and Pin Copy these to a separate document so you can reference them in a later step.

<figure><img src="https://3963923104-files.gitbook.io/~/files/v0/b/gitbook-x-prod.appspot.com/o/spaces%2FxDloOn8rXTBChTmzNkgG%2Fuploads%2F8x3bQ33cN0DOgiTU4jFZ%2FSCR-20250116-ekn-2.png?alt=media&amp;token=0b196d55-6ccf-4717-930f-03e9efed1871" alt=""><figcaption></figcaption></figure>

### Convert your API Key and Pin to an encoded format

1. Go to App Launcher > Paytram UsaEpay Settings

<figure><img src="https://3963923104-files.gitbook.io/~/files/v0/b/gitbook-x-prod.appspot.com/o/spaces%2FxDloOn8rXTBChTmzNkgG%2Fuploads%2FZEDjpcPvVye0v5hUI3aZ%2Fimage.png?alt=media&amp;token=e3b07c12-94d3-42cd-a6f8-06ea10e59f54" alt=""><figcaption></figcaption></figure>

1. Enter your Usaepay API key and PIN number (Pin is required) and click Generate.\
   You can get these values in Usaepay portal > Settings > API Keys
2. Copy the generated encoded string (staring with the word "Basic") to your clipboard for use in the next step. You will use this value in Paytram, not the original API key/pin<br>

   <figure><img src="https://3963923104-files.gitbook.io/~/files/v0/b/gitbook-x-prod.appspot.com/o/spaces%2FxDloOn8rXTBChTmzNkgG%2Fuploads%2FHpGCFr3sVHJDUlxv1IFy%2FSCR-20250115-n9z.png?alt=media&amp;token=1accd1cc-8be6-493b-9835-ea7602626421" alt=""><figcaption></figcaption></figure>

### External Credentials

**Navigate  to the External Credential tab.**

1. Click New.
2. Enter the following values:
3. 1. Label and Name: usaepayExternal
   2. Authentication Protocol: No Authentication
4. Click Save.&#x20;

### Named Credentials<br>

From Setup, navigate to Named Credentials.&#x20;

In the Named Credentials tab:

1. Click New and complete the following field values:
2. 1. Label and Name: ‘usaepay’.
   2. URL field:
      1. Depends on whether you are accessing the Production Enviroment of the Gateway, or the Sandbox enviroment:
         1. Production: <https://usaepay.com/api/v2/>
         2. Sandbox: <https://sandbox.usaepay.com/api/v2/>
   3. Enabled for Callouts: true.
   4. For the External Credential, select the ‘usaepayExternal’ credential you previously created.
   5. Select all Callout Options.
   6. Allowed Namespaces for Callouts: ‘paytram’.<br>

      <figure><img src="https://lh7-rt.googleusercontent.com/docsz/AD_4nXeV8D1qw10SCltHdptHLZ1mbB398zPtqrKBOxoFv8KqKMTppIRP-QuJJIu7DrLLAqdubpsBgQzaoZCLEwh9jOFcqF_N97iSSYafk5zV6gKEjFXO1ECc69gX8S0K4bHjeXr3r-2Ys158eLVepvblv6c?key=esorVVMR3D62PAiYn8TVv7VL" alt=""><figcaption></figcaption></figure>
3. Click Save.&#x20;
4. In the newly created record, scroll down to the Custom Headers section and click New.\
   \
   ![](https://lh7-rt.googleusercontent.com/docsz/AD_4nXdPMWcmA9lJ9eWwpiJCOuXGw-zGhlHisxIPVk8haHqpT7gYNtH2XDW_tiWhWdWBA1bAvMUjTMHch-DFv9W3WLCCDzLG5ev2Pb_3tPKTjObCCsRnBPaRfh3zGAtSO0JRjxdwNcvE-UdHaeLprRcXVD4?key=esorVVMR3D62PAiYn8TVv7VL)<br>
5. Complete the following field values:
6. 1. Name: Authorization
   2. Value: paste the ‘Basic’ character string that you copied earlier from the Token Generator Flow.
   3. Sequence Number: 1
7. Click Save.

## Permissions

Continue to set [permissions](https://fast-track-digital.gitbook.io/paytram-documentation/initial-setup/permissions-all-gateways.md)&#x20;
