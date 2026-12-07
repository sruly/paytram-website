# Using Paytram Plus (USAePay)

<!-- status: publish, id 22242, parent 0, menu_order 0 -->

### Flows

- Paytram is exclusively used with Flows. There are no other components available to charge cards.
- Paytram Usaepay consists of different types of screen flows.
- Flows that start with **Paytram** - **License** are utility flows that are used for specific purposes, but not for regular operation.
- Flows that start with **Paytram** - **Tools** are utility flows to help you in the operation of Paytram
- Flows that start with **Paytram - Usaepay** are used to process payments or save card information
| **Flow Name** | **Purpose**
| Paytram - Usaepay - Charge Card/ACH | Used to charge a credit card or ACH.
| Paytram - Usaepay - Authorize Card | Used to authorize (place a temporary hold on) the credit card. It doesn’t make a sale.The card can later be charged for the authorization amount by passing the transaction ID into the Charge Card flow.
| Paytram - Usaepay - Save Payment Method | Save a card to Salesforce so it can be used in the future without typing in the numbers again.
| Paytram - Usaepay - Save Customer | Used as part of the Save Payment Method process. In USAepay, cards are saved to customers, so this flow allows the customer to be created first.
| Paytram - Usaepay - Charge Payment Method | Used to charge a previously saved card for a single charge. There are no inputs for a new card number here
| Paytram - Usaepay - Charge Payment Method Recurring | Used to charge a previously saved card for a recurring charge. There are no inputs for a new card number here
| Paytram - Usaepay - Void/Refund Transaction | Void or refund a previous payment.
