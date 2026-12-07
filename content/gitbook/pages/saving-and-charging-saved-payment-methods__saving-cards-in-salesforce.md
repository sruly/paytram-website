> For the complete documentation index, see [llms.txt](https://fast-track-digital.gitbook.io/paytram-documentation/llms.txt). Markdown versions of documentation pages are available by appending `.md` to page URLs; this page is available as [Markdown](https://fast-track-digital.gitbook.io/paytram-documentation/saving-and-charging-saved-payment-methods/saving-cards-in-salesforce.md). Agents can also search and read this documentation through its [MCP server](https://fast-track-digital.gitbook.io/paytram-documentation/~gitbook/mcp).

# Saving Cards in Salesforce

{% hint style="warning" %}
**The screenshots and names of Components and Fields were taken on an installation that was using the ‘Accept Blue’ gateway. Other gateways screens and components will be similar but a bit different, and the names of the fields will be specific to the gateway you are configuring for (eg. ‘Authorize.net Credit Card Fields Component’ instead of ‘Accept Blue Credit Card Fields Component’)**
{% endhint %}

### Required Data

| Data you will need to save a card                      | Where to get this data from                                                                                                                                                                                                      | Notes                                                                                                                                                            |
| ------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Tokenized credit card number                           | Output from the Paytram Credit Card Input custom Flow component                                                                                                                                                                  | The raw credit card info is entered into a special protected field and traded for a secure token. This token is used to process the transaction through Paytram. |
| Named Credential                                       | API Name of the Credential you created with the Configuration steps above.                                                                                                                                                       | This will generally be constant, but can vary if you are using Paytram with multiple gateway accounts                                                            |
| <p>External Credential</p><p><br></p>                  | API Name of the Credential you created with the Configuration steps above.                                                                                                                                                       | This will be constant on all Flows you create to use with Paytram                                                                                                |
| Paytram External Credential                            | API Name of the Credential you created with the Configuration steps above.                                                                                                                                                       | This will be constant on all Flows you create to use with Paytram                                                                                                |
| Account, Contact or other record to relate the card to | <p><br></p>                                                                                                                                                                                                                      | <p><br></p>                                                                                                                                                      |
| Customer Profile ID                                    | A Customer Profile ID field is installed with Paytram on the Contact object, but you can create your own field to store this data on Account or any other object that you’d like to use to represent the customer being charged. | <p><br></p>                                                                                                                                                      |
| Record to store the saved card info to                 | You can use the Payment Method object that is installed with Paytram, or any object you prefer that has the proper fields to store the saved card information                                                                    | <p><br></p>                                                                                                                                                      |

### Logical next steps to do in your Screenflow

| If the transaction was successful                                                               | If the transaction failed       |
| ----------------------------------------------------------------------------------------------- | ------------------------------- |
| Create a record in Salesforce that represents the charge that was made (e.g., a Payment record) | Show the error message response |

## Saving Cards

Cards – or more specifically a customer profile ID and payment profile ID that represent cards– are typically stored as records in an object. This enables multiple cards to be associated with a Contact or an Account. You can either use the Payment Method object that is included with Paytram or use your own object. If you choose to create your own object, you can see which fields are needed by referencing the Payment Method object.&#x20;

Here is an example of a Payment Method record displaying the Gateway Info. This record is associated with the Contact record as a Related object.<br>

<figure><img src="https://lh7-rt.googleusercontent.com/docsz/AD_4nXcJ37gjgFGGTwuEtzLWPjMrxjMn2Brf3TEc7YWvigim1pBC_Wx_4K6udcKlk2TIYzupC5vt-8C2aSBWSU_tsqVNJ3qMDHZKa2YV0JCEuXbVF4nbA2h1sPRjo9BrvjTSpu9aRKWf-4jZzZ7Vqg4mgw?key=esorVVMR3D62PAiYn8TVv7VL" alt=""><figcaption></figcaption></figure>

### Understanding Customers and Payment Profiles

It is important to understand that saved cards in the gateway are associated in a hierarchy under an entity called Customers. A Customer represents the Cardholder or Company making the payments. The Customer will have its own record and ID (named Customer Profile ID), and can have one or more Payment Methods. Each payment method has its own record and ID as well (named Payment Profile ID). Paytram mirrors that behavior so that each saved payment method will reference the Gateway Customer Profile ID and Payment Method ID.

{% tabs %}
{% tab title="Accept Blue" %}

<figure><img src="https://3963923104-files.gitbook.io/~/files/v0/b/gitbook-x-prod.appspot.com/o/spaces%2FxDloOn8rXTBChTmzNkgG%2Fuploads%2FMc8hAa8ehETZ5rJeRdmP%2FSCR-20250115-mu0-2.png?alt=media&amp;token=73549609-4d9d-408c-9fac-3ce44b069db0" alt=""><figcaption></figcaption></figure>
{% endtab %}

{% tab title="Authorize.net" %}

<figure><img src="https://3963923104-files.gitbook.io/~/files/v0/b/gitbook-x-prod.appspot.com/o/spaces%2FxDloOn8rXTBChTmzNkgG%2Fuploads%2F3Uqco9pYBm6dt78E7DMq%2FSCR-20250115-mw9-2.png?alt=media&amp;token=0b5acd48-d517-44ba-b0c6-75c91b27ea00" alt=""><figcaption></figcaption></figure>
{% endtab %}

{% tab title="Cardknox" %}

<figure><img src="https://3963923104-files.gitbook.io/~/files/v0/b/gitbook-x-prod.appspot.com/o/spaces%2FxDloOn8rXTBChTmzNkgG%2Fuploads%2FNi5zACVKUZBXuOMImqCH%2FSCR-20250115-my0-2.png?alt=media&amp;token=0700cb1b-ebd6-4f3d-a22f-eaaa8e79dff5" alt=""><figcaption></figcaption></figure>
{% endtab %}

{% tab title="Stripe" %}

{% endtab %}

{% tab title="UsaEpay" %}

<figure><img src="https://3963923104-files.gitbook.io/~/files/v0/b/gitbook-x-prod.appspot.com/o/spaces%2FxDloOn8rXTBChTmzNkgG%2Fuploads%2FHlWe1AdljCpznZdgq8xv%2FSCR-20250115-mzf-2.png?alt=media&amp;token=8cef659d-b71a-429d-a2f1-ea0784e90f52" alt=""><figcaption></figcaption></figure>
{% endtab %}
{% endtabs %}

### Creating your Screen Flow

<figure><img src="https://lh7-rt.googleusercontent.com/docsz/AD_4nXftmL-zVSWLXU2OJ8QhLwcZ9QEM8jzjt3bKx7rQCqyfhxcKh4niHn7HcZqQzsnqV8-g9Ec-uVY6iH8uFVWp_t6ov77FjBRqk_G4SZnGAWAQHoyPLfrAAHTSJwrFN4ZwsaHAy4wretdIsL5Y4Ov9pg?key=esorVVMR3D62PAiYn8TVv7VL" alt=""><figcaption></figcaption></figure>

{% hint style="info" %}
Note: While not absolutely necessary, payment methods will usually be saved under Salesforce Contacts or Accounts. In these instructions, we assume you are relating saved Payment Methods to Contacts in Salesforce. You can adapt these instructions to your unique use case.&#x20;
{% endhint %}

To securely save a card or an ACH payment method from the Contact or Account record so that it can be used for future payments, create a **Save Card Screen Flow** using Paytram elements, then launch the Flow from the Contact or Account record to save the card relative to that Contact or Account. You may also choose to give users the option to save a card whilst making a payment.

\
Paytram includes a field called **Customer Profile ID** on the Contact object. This field is used to store the Customer Profile ID that is generated the first time a customer is created in the gateway.  You will reference this field to determine if the Customer has already been created in the Gateway (in which case only the Payment Method needs to be created in the Gateway) or if both the Customer and the Payment Method need to be created in the Gateway.<br>

<figure><img src="https://lh7-rt.googleusercontent.com/docsz/AD_4nXcB96L5ZIDwHU9OIZw7F6FJuDHsteWXfBsaeDT6FEXIxaQy43IJu932Wz-h8ak2HgJQm4lavBwL66o8H-4y4qSfkTHOCoDPJdgDHcIPKzzMVr95KDt2MK6p4k_Wt6rDk12B72bK2eVLtX-obrk88w?key=esorVVMR3D62PAiYn8TVv7VL" alt=""><figcaption></figcaption></figure>

Just as you would do if making a charge, design a Screen Flow with credit card input fields. You can pre-fill the fields for name, address, etc. from the Contact record to the Screen Flow fields, or choose to map those values directly to the Save Customer Subflow. You will also want to check if the Customer Profile ID field has a value. If so, you will want to use that value in your Flow when creating a Payment Method and skip the Create Customer step (which would have otherwise created a new Customer Profile ID). Below are the steps for creating that Flow.<br>

{% hint style="info" %}
Note: In addition to saving the card, you may want to make a charge at the same time. If so, design the Flow to **first save the card**, and only then **charge the saved card**. You cannot first make a charge and then save the card, because once the card is charged, the secure, one-time use token used to charge the card will not be available to save the card as well.
{% endhint %}

\
Use a Get Records element and create a resource for the Contact ID that you want to relate to the saved payment method.<br>

{% tabs %}
{% tab title="Most Gateways" %}
Follow the 2 step instructions below to create a **customer**, then create the **payment method** separarely. This allows you to create multiple payments methods under a single customer.
{% endtab %}

{% tab title="Second Tab" %}
When using the NMI gateway, you will create the customer and save the payment method using the Paytram - NMI - Save Payment Method subflow. This is because each payment method will be saved under a new customer in the gateway (even if is the same payor).  We will indicate which areas to skip below.
{% endtab %}
{% endtabs %}

<figure><img src="https://lh7-rt.googleusercontent.com/docsz/AD_4nXfTI8bv14s3JMIbzyq7hgWsgSlvAyyLjlgd0F49_mCU77FVyoBBPoW1aqcl4EG_o0S0HiX-YYaQqLi0p1KS0F6bQObEiKdyfH_aLjxtAX5896RLECWmDi3Ofptmj5h2qFWEysqcdXKg9Zs1SwB3kBI?key=esorVVMR3D62PAiYn8TVv7VL" alt=""><figcaption></figcaption></figure>

1. Add a Screen element to the canvas and configure it with your input fields like Name, (Amount to Charge - if you are saving and charging at the same time), etc.
2. 1. Add the Credit Card Input custom component to your Screen. This component outputs a token for the credit card. Configure the fields:
   2. 1. API Name: This is your choice.
      2. External Named Credential: ‘AcceptBlueExternal’ (or the API name you chose when you created it.)
      3. Named Credential Paytram: ‘AcceptBluePaytram’ (or the API name you created it.)
      4. Action: Pass in the action output for the Process Card Component.
      5. Label: Enter a label for the component or leave blank.
      6. Using Accept Blue Sandbox: As appropriate, set this Global Constant to ‘True’ or ‘False’.<br>

         <figure><img src="https://lh7-rt.googleusercontent.com/docsz/AD_4nXdTmNOJT9FzVoMtsKAR5o46bHYn1QI7TXFszZkitfrBqemkoDD9RZ9ysSWJgnr3Hl_Gocak2-80HiHdRwsqyg7lx_bl_m-kRvGPM-wPJQx4uMPDLBX1M-wbNaswOZ1yI_xLoZclFFOaXIrWxS6cviw?key=esorVVMR3D62PAiYn8TVv7VL" alt=""><figcaption></figcaption></figure>
   3. Add the Paytram Process Card Button to the Screen Flow and configure the fields.
   4. 1. API Name: Your choice or ‘‘button’
      2. Label: Your choice or ‘Save Card’.
      3. Navigate on Click: Set to ‘True’.
      4. Set Component Visibility: Always.<br>

         <figure><img src="https://lh7-rt.googleusercontent.com/docsz/AD_4nXfcg-SnItK_NVVsb3b8EfuktZ9cCZQv0jqrzyWuejKsv_i7UuyhcOZz81JdNBht8rQmyZQ5K2mkStrNAkcgXfQ3iweBAnkR99H7WYOKq7i0Fse0KRtuqxaUandjpf1RzjcBqudBbPXNX5jFSRSOvwk?key=esorVVMR3D62PAiYn8TVv7VL" alt=""><figcaption></figcaption></figure>
   5. Click Done.

{% tabs %}
{% tab title="Most Gateways" %}
Continue below
{% endtab %}

{% tab title="NMI" %}
You will not be checking if the contact has a customer profile id, nor creating a seprate customers and payment methods. Once you have your card input configured, skip to the Saving payment method instructions below.
{% endtab %}
{% endtabs %}

1. Next, add a Decision element to the canvas to check if the Contact’s Customer Profile ID field is null.
2. 1. If null, continue to update the Contact record and create a Customer Profile ID. (See Step 4.)
   2. If not null, store the value of the Customer Profile ID in a variable and proceed to creating the Payment Method.<br>

      <figure><img src="https://lh7-rt.googleusercontent.com/docsz/AD_4nXd2SxPTHhT_nnHYfMcCGCzqPpa80It0ADvj4HI8D_YzISfBa08zouezFPan4xAN_eWe6psNmn_YuGPfaRtG_ME062j7qi19ZiiKWOi0bFB1Mlzi3KTn-XJ56-yyqfAYNyqFjZAnXvw5LPpAYJIcg5A?key=esorVVMR3D62PAiYn8TVv7VL" alt=""><figcaption></figcaption></figure>
3. If the Contact does not have an Accept Blue Customer Profile ID, you can use Paytram components to update the Contract record and then save the card using the Save Card Flow using Paytram components. Under your ‘No’ Decision path, add the Paytram – AcceptBlue - Save Customer Subflow and map the following fields:
4. 1. Info\_FirstName: From the Screen Flow or Contact record.
   2. Info\_LastName: From the Screen Flow or Contact record.
   3. Info\_NamedCredential: ‘AcceptBlue’.
   4. The Contact’s Salesforce ID (optional).<br>

      <figure><img src="https://lh7-rt.googleusercontent.com/docsz/AD_4nXf00r1yy-Wf4VA4-VCa5_hgHtXqLbb9sSlIGER1ts0HT2WIsrXXZ1-36z6OfW5xEa25Sf2wVwMb1ebVCc6QsBfh2sCVKgD8bOosOWzNbY20WjjQISiWIuIW3oZ2nketAz28lRaQGjMaETmeAZ6Axw?key=esorVVMR3D62PAiYn8TVv7VL" alt=""><figcaption></figcaption></figure>
   5. Check the Manually Assign Variables checkbox. Then:
   6. 1. Create text variables for the Error Message and Customer Profile ID responses.
      2. Create a record variable for the GatewayLogRecord that is created when the charge card transaction is made.
   7. Create a boolean variable for the WasError response. This is a true/false value that tells you if the transaction was successful or not.<br>

      <figure><img src="https://lh7-rt.googleusercontent.com/docsz/AD_4nXdha1l06rFPONXyL02TZhlNDAfd6vTG0dp5rjz7Zggbkhn5USgxK7iQLK42Yd23eyolp0bh5aw1ILDa9x6WorvLcHnOpOWy5ZJaBZNgc1k08ONhoi2aO4RLLP4fu38OoPhWEeiWzIuJltMrSY9p5Fw?key=esorVVMR3D62PAiYn8TVv7VL" alt=""><figcaption></figcaption></figure>

Now that the Customer Profile ID is either created - or previously created and retrieved - you can move on to creating the Payment Method in Accept Blue.

{% tabs %}
{% tab title="All Gateways" %}
Follow the instructions below
{% endtab %}

{% tab title="USAePay" %}
You cannot save a payment method directly using the card token. Instead follow these directions.

1. After saving the customer, create a $1 authorization using the PayTram - Usaepay - Authorize Card subflow.&#x20;
2. Retrieve back the Transaction ID from the response
3. Follow the instructions below to use the Save Payment Method subflow.
   1. Instead of mapping the CC\_CreditToken, you will map the Auth\_TransactionId field with the Transaction ID you received from the $1 step.
4. Continue mapping the other fields as described below.
   {% endtab %}

{% tab title="NMI" %}

{% endtab %}
{% endtabs %}

### Saving the Payment Method

5. Add the Save Payment Method Subflow to your Save Card Flow.
6. Map the following fields:
7. 1. Info\_FirstName: From Screen Flow or Contact record.
   2. Info\_LastName: From Screen Flow or Contact record.
   3. Info\_NamedCredential: ‘AcceptBlue’
   4. CC\_CreditCardToken: The output Token of the Credit Card fields component. (Navigate to that Screen Flow component and you will see the Token value to select).\ <br>

      <figure><img src="https://lh7-rt.googleusercontent.com/docsz/AD_4nXd2zF-xTqrx67ba4uVn_ySppz7hps2m7N2sLZjo4Njw3p96BxBC8FSicIOf_gAQsOA1GaWFLBV0BRTQ2q4HK8hDwI3JthhzI9K-Hn2Op-qtcgBux84YDsVpZL3xnFV5CV1viXJpj2Vuq1xgzYWFfoo?key=esorVVMR3D62PAiYn8TVv7VL" alt=""><figcaption></figcaption></figure>
   5. Info\_CustomerProfileID: The newly created or retrieved Customer Profile ID. (this is not needed for NMI)
   6. Optionally, map the Info\_Street and Info\_Zip fields as well.
   7. If saving an ACH method instead of a credit card, set the Info\_SaveACH switch to ‘Included’ and map the following fields:&#x20;
   8. 1. ACH Account Number
      2. Account Type (checking or savings)
      3. Routing number fields\
         (These 3 fields are mapped instead of the CC\_CreditCardToken)
8. Check the Manually Assign Variables checkbox.
9. 1. Create text variables for the Error Message and Payment Profile ID responses
   2. Create a record variable for the GatewayLogRecord that is created when the charge card transaction is made.
   3. Create a boolean variable for the WasError response. This is a true/false value that tells you if the transaction was successful or not.
10. Use a Create Records element to save the payment method as a record.\
    \
    Use the values from the newly created Gateway Log Record you have just mapped in the Save Payment Method Subflow. You need to follow this process because certain data, like the card's last four digits, expiration date, and other information, was not directly accessible by Salesforce when it was entered in the Secure Credit Card Input component. Instead, it is stored in the Gateway Log Record, which is created when the payment method is saved to the Gateway.<br>

In the Create Records element, assign the following field values:

1. Payment method name: Input any value. Paytram installs a Flow that will rename the payment method with an appropriate name in the format {Contact Name} | Credit Card or ACH | Credit Card Type | Expiration Date. You can see this on the Payment Method record page:\
   \
   ![](https://lh7-rt.googleusercontent.com/docsz/AD_4nXe5iKGP5SuHwKzkNcgfXNy4_Ey3BlKP7lcKk8SWaSKiiSMPndGmX52cTrY30VJrXfGLBEiMo8bZE9H7UPSNRE112xmVBUJh43NHgvnDkoqaVRr4Iw9yRphGkB3xn2s272Q4M3hjXlpjd9Zg9Jrj-E8?key=esorVVMR3D62PAiYn8TVv7VL)\ <br>
2. Active: True
3. Contact: the Contact’s Salesforce ID
4. Payment Profile ID: The ID that was generated by the Gateway (for NMI this will be the same value as the customer profile id)
5. Customer Profile ID: The ID that was generated by the Gateway (for NMI this will be the same value as the payment profile id)
6. Type: Credit Card or ACH
7. Payment Gateway: Accept Blue
8. First and Last Name: The Cardholder name&#x20;
9. Account Type: Gateway Log > Account Type
10. Expiration Date: Gateway Log > Expiration Date
11. Last Four: Create a new formula variable to compute the last four characters of the Gateway Log > Card/Account Number to use for this field.
12. The card is now successfully saved. If you want to charge the card now with an initial amount, follow the below steps, starting from step 3.
13. Save the Flow.
