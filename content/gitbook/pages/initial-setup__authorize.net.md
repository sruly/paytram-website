> For the complete documentation index, see [llms.txt](https://fast-track-digital.gitbook.io/paytram-documentation/llms.txt). Markdown versions of documentation pages are available by appending `.md` to page URLs; this page is available as [Markdown](https://fast-track-digital.gitbook.io/paytram-documentation/initial-setup/authorize.net.md). Agents can also search and read this documentation through its [MCP server](https://fast-track-digital.gitbook.io/paytram-documentation/~gitbook/mcp).

# Authorize.net

Retrieve or create your API keys from the Gateway

You will need your API Key and your Transaction ID. You can create/retrevie those on the Authorize.net Portal > Account > API Credentials and Keys

&#x20;Copy these to a separate document so you can reference them in a later step/

### External Credentials

To create the first credential:

1. Navigate to Setup > Named Credentials.
2. Click the External Credentials tab.<br>

   <figure><img src="https://lh7-rt.googleusercontent.com/docsz/AD_4nXds5FqzremCoHZRPGB1r8j_swNB1HlPLgOwSO4RejlR61qseZEBfxEW-cWXme-z9B9iVdGCUY8Av0-xEOpfs77Ahu3-S8Dpd56uXPisogGGndFucszEzx2_A3XlgltRyuS5dZ_q9QX_Tue52R4S-XE?key=esorVVMR3D62PAiYn8TVv7VL" alt=""><figcaption></figcaption></figure>
3. Click New.
4. Enter the following values:
5. Label and Name: AuthorizeExternal
6. Authentication Protocol: Custom

<figure><img src="https://3963923104-files.gitbook.io/~/files/v0/b/gitbook-x-prod.appspot.com/o/spaces%2FxDloOn8rXTBChTmzNkgG%2Fuploads%2Fsd3jiJrhAoAnaIQCq9dh%2FSCR-20250116-mvj-2.png?alt=media&amp;token=f02e67a4-ec8a-49e8-a8af-cc48a33db7f9" alt=""><figcaption></figcaption></figure>

1. Click Save.&#x20;
2. In the credential record, scroll down to locate the Principals section and click New to create a new Principal record.\
   \
   Add the following values:

   <figure><img src="https://lh7-rt.googleusercontent.com/docsz/AD_4nXdczYbDh1qKpoPTuGEG-lzdVkvK4QpyZeU8fwmoJ9_wuiskN9JFwQwEr0d-haaxdvbE8DYIW4lNoRN8g2dJ6Kv1kTZoajFzM1MOGmANknPr4-5NWxM1cdOK_tn8t5NGyKeUTf2LMCAx0TjoTrbCDQY?key=esorVVMR3D62PAiYn8TVv7VL" alt=""><figcaption></figcaption></figure>
3. Parameter name: keys
4. Sequence Number:

* Click Add to add an Authentication Parameter. Add the following values:
  1. Name: name
  2. Value:  Your Authorize.net API Key<br>
* Click Add again to add a second Authentication Parameter. Add the following values:
  1. Name: transactionKey
  2. Value:  Your Authorize.net Transaction Key \ <br>

     <figure><img src="https://3963923104-files.gitbook.io/~/files/v0/b/gitbook-x-prod.appspot.com/o/spaces%2FxDloOn8rXTBChTmzNkgG%2Fuploads%2FpkjyiejtPMAAe5tANbux%2Fimage.png?alt=media&amp;token=60bff99c-e3cc-407f-8e9c-721107cf9894" alt=""><figcaption></figcaption></figure>
* Click Save.

### Named Credentials

From Setup, navigate to Named Credentials.&#x20;

In the Named Credentials tab

1. Click New and complete the following field values:
2. 1. Label and Name: ‘authorize’.
   2. URL field:
      1. Depends on whether you are accessing the Production Environment of the Gateway, or the Sandbox environment:
         1. Production: <https://api.authorize.net/xml/v1/request.api>
         2. Sandbox: <https://apitest.authorize.net/xml/v1/request.api>
   3. Enabled for Callouts: true.
   4. For the External Credential, select the ‘authorizeExternal’ credential you previously created.
   5. Select all Callout Options.
   6. Allowed Namespaces for Callouts: ‘paytram’.<br>

      <figure><img src="https://3963923104-files.gitbook.io/~/files/v0/b/gitbook-x-prod.appspot.com/o/spaces%2FxDloOn8rXTBChTmzNkgG%2Fuploads%2FmlFbkgESqVFOAgo4Qeuk%2Fimage.png?alt=media&amp;token=b0f1cdf5-3e40-42db-b7ec-7a500d6016b6" alt=""><figcaption></figcaption></figure>
3. Click Save.&#x20;
4. In the newly created record, scroll down to the Custom Headers section and click New.
5. Complete the following field values:
6.

```
1. Name: Content-Type
```

```
2. Value: application/json
3. Sequence Number: 1

<figure><img src="/files/BQoq6TaXRJrtwHvL5kBy" alt=""><figcaption></figcaption></figure>
```

7\. Click Save.

#### Now create the second Named credential.&#x20;

From the Named Credentials tab:

1. Click New and complete the following fields:
2. 1. Label and Name: ‘authorizePaytram’
   2. URL: <https://gateway.paytram.io>
   3. Enable for Callouts: true
   4. For the External Credential, select the ‘AuthorizeExternal’ external credential you previously created.
   5. Select all Callout Options.
   6. Allowed Namespaces for Callouts: ‘paytram’.\ <br>

      <figure><img src="https://3963923104-files.gitbook.io/~/files/v0/b/gitbook-x-prod.appspot.com/o/spaces%2FxDloOn8rXTBChTmzNkgG%2Fuploads%2F7gYqtU3roCih71odR0dc%2Fimage.png?alt=media&amp;token=63ddd94c-df81-4f42-b253-6d920a420cbf" alt=""><figcaption></figcaption></figure>

Click Save.<br>

## Permissions

Continue to set [permissions](https://fast-track-digital.gitbook.io/paytram-documentation/initial-setup/permissions-all-gateways.md)&#x20;
