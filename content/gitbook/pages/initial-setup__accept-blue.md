> For the complete documentation index, see [llms.txt](https://fast-track-digital.gitbook.io/paytram-documentation/llms.txt). Markdown versions of documentation pages are available by appending `.md` to page URLs; this page is available as [Markdown](https://fast-track-digital.gitbook.io/paytram-documentation/initial-setup/accept-blue.md). Agents can also search and read this documentation through its [MCP server](https://fast-track-digital.gitbook.io/paytram-documentation/~gitbook/mcp).

# Accept Blue

In this step you will first create two **External credentials**, use a special Paytram **Flow** to convert your API key and PIN into a special encoded format for use with Paytram, and finally create two Named credentials.

{% hint style="warning" %}
Important: When creating your credentials, use the exact spelling and capitalization indicated and follow the credential creation and Flow run in order.
{% endhint %}

## Retrieve or create your API keys from the Gateway

You will need 2 keys. Copy these to a separate document so you can reference them in a later step.

* A Tokenization Key (you will use this key as is)
* An API Key and Pin number (you will convert this key/pin to an encoded format in the next step)

<figure><img src="https://3963923104-files.gitbook.io/~/files/v0/b/gitbook-x-prod.appspot.com/o/spaces%2FxDloOn8rXTBChTmzNkgG%2Fuploads%2FbaWOQ87bmA3CJXB9nRlJ%2Fimage.png?alt=media&amp;token=216d211f-5ed3-4cea-8872-6a02cbaa9735" alt=""><figcaption><p>When creating Key, choose from Tokenzation or API key types</p></figcaption></figure>

### Convert your API Key and Pin to an encoded format

1. Go to App Launcher > Paytram Accept Blue Settings

<figure><img src="https://3963923104-files.gitbook.io/~/files/v0/b/gitbook-x-prod.appspot.com/o/spaces%2FxDloOn8rXTBChTmzNkgG%2Fuploads%2FlEXyl6yLB7UHtjzfKBgJ%2FSCR-20250115-n7k-2.png?alt=media&amp;token=f138decb-89d4-4c9e-a29c-be319a532da9" alt=""><figcaption></figcaption></figure>

2. Enter your Accept Blue API key and PIN number (Pin is required) and click Generate.\
   You can get these values on the Accept Blue Gateway > Control Panel > Source Management

<figure><img src="https://3963923104-files.gitbook.io/~/files/v0/b/gitbook-x-prod.appspot.com/o/spaces%2FxDloOn8rXTBChTmzNkgG%2Fuploads%2FOTGDXRVomDyBlGYFaMJO%2FSCR-20250115-n7f.png?alt=media&amp;token=ffa1be54-b082-4f2b-a7ed-06b6dded59f7" alt=""><figcaption></figcaption></figure>

2. Copy the generated encoded string (staring with the word "Basic") to your clipboad for use in the next step. You will use this value in Paytram, not the original API key/pin<br>

   <figure><img src="https://3963923104-files.gitbook.io/~/files/v0/b/gitbook-x-prod.appspot.com/o/spaces%2FxDloOn8rXTBChTmzNkgG%2Fuploads%2FHpGCFr3sVHJDUlxv1IFy%2FSCR-20250115-n9z.png?alt=media&amp;token=1accd1cc-8be6-493b-9835-ea7602626421" alt=""><figcaption></figcaption></figure>

### External Credentials

To create the first credential:

1. Navigate to Setup > Named Credentials.
2. Click the External Credentials tab.<br>

   <figure><img src="https://lh7-rt.googleusercontent.com/docsz/AD_4nXds5FqzremCoHZRPGB1r8j_swNB1HlPLgOwSO4RejlR61qseZEBfxEW-cWXme-z9B9iVdGCUY8Av0-xEOpfs77Ahu3-S8Dpd56uXPisogGGndFucszEzx2_A3XlgltRyuS5dZ_q9QX_Tue52R4S-XE?key=esorVVMR3D62PAiYn8TVv7VL" alt=""><figcaption></figcaption></figure>
3. Click New.
4. Enter the following values:
5. Label and Name: noauth
6. Authentication Protocol: No Authentication
7. Click Save.&#x20;
8. In the credential record, scroll down to locate the Principals section and click New to create a new Principal record.\
   \
   Add the following values:

   <figure><img src="https://lh7-rt.googleusercontent.com/docsz/AD_4nXdczYbDh1qKpoPTuGEG-lzdVkvK4QpyZeU8fwmoJ9_wuiskN9JFwQwEr0d-haaxdvbE8DYIW4lNoRN8g2dJ6Kv1kTZoajFzM1MOGmANknPr4-5NWxM1cdOK_tn8t5NGyKeUTf2LMCAx0TjoTrbCDQY?key=esorVVMR3D62PAiYn8TVv7VL" alt=""><figcaption></figcaption></figure>
9. Parameter name: blank
10. Sequence Number: 1
11. Click Save.<br>

**Navigate back to the External Credential tab to create the second External credential.**&#x20;

1. Click New.
2. Enter the following values:
3. 1. Label and Name: AcceptBlueExternal
   2. Authentication Protocol: Custom
4. Click Save.&#x20;
5. In the newly created credential, scroll down to locate the Principals section and click New to create a new Principal. Add the following values:
6. 1. Parameter name: keys
   2. Sequence Number: 1
7. Click Add to add an Authentication Parameter. Add the following values:
   1. Name: token
   2. Value:  (Paste the value you copied earlier of the Tokenization Key)\ <br>

      <figure><img src="https://lh7-rt.googleusercontent.com/docsz/AD_4nXeT_Xurw_vb1xY4X1s4R89D2y_f6sKWPQsrcJzZYTPKXUYX1A_uCQKlz6a8072Pby_GeGyc-QfefqwfyVfwmpufUvPlwYrF213KQfqVZDHGiUj1KFHHN37yyMYf2RlCOTQ3RFLJC3DSa3o6HBn4ATE?key=esorVVMR3D62PAiYn8TVv7VL" alt=""><figcaption></figcaption></figure>
8. Click Save.

### Named Credentials<br>

From Setup, navigate to Named Credentials.&#x20;

In the Named Credentials tab:

1. Click New and complete the following field values:
2. 1. Label and Name: ‘AcceptBlue’.
   2. URL field:
      1. Depends on whether you are accessing the Production Enviroment of the Gateway, or the Sandbox enviroment:
         1. Production: <https://api.accept.blue/api/v2>
         2. Sandbox: <https://api.develop.accept.blue/api/v2>
   3. Enabled for Callouts: true.
   4. For the External Credential, select the ‘noauth’ credential you previously created.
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

#### Now create the second Named credential.&#x20;

From the Named Credentials tab:

1. Click New and complete the following fields:
2. 1. Label and Name: ‘AcceptBluePaytram’
   2. URL: <https://gateway.paytram.io>
   3. Enable for Callouts: true
   4. For the External Credential, select the ‘AcceptBlueExternal’ external credential you previously created.
   5. Select all Callout Options.
   6. Allowed Namespaces for Callouts: ‘paytram’.\
      \
      ![](https://lh7-rt.googleusercontent.com/docsz/AD_4nXeCt-vBSh6_wQ_EEujmW-zPV50TOfRP3ZzNZ_9hh3OIZgV-vhsQaPogZySBUV05D4cFOL0U5npgLk9pr0Z1cr0Xemwvj9-6XDQmYHspwvqMBU1gKiECvZbND0_NCRmS41B6fwn454J3xrrFyywAiUo?key=esorVVMR3D62PAiYn8TVv7VL)\ <br>

Click Save.

## Permissions

Continue to set [permissions](https://fast-track-digital.gitbook.io/paytram-documentation/initial-setup/permissions-all-gateways.md)&#x20;
