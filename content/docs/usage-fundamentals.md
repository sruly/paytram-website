# Usage Fundamentals

<!-- status: publish, id 22390, parent 0, menu_order 0 -->

- There are no preconfigured components to use to accept payments
- Paytram is used exclusively with Salesforce Screen Flow’s. Create payment forms (or refund forms etc) with screenflow and place them on any record or lightning page
- You must have Salesforce Flow skills in order to be able use Paytram
- There are 2 kinds of Paytram Components
- Lightning components that are placed in Screenflows.
- A secure credit card fields component
- A Paytram process card button which is used in screen flows instead of the ‘Next’ button
- Flows that are to be used as subflows that do the actual process of making payments, saving cards, voiding payments, issuing refunds etc.
- In the instructions below, we will demonstrate how to do each type of process separately. You can choose to follow those directions, or use those instructions as inspiration to create your own Screen Flows that combine many of these processes into a single flow. For example, we will show you how to create a flow to process a payment and another flow to save a card for future use. It may be a better use experience in your org to give the user options to do both within a single flow. You can apply the techniques shown to build your Flows however you’d like.

We recommend that you first read the documentation so that understand the principals of each component and how it is meant to work, and then watch [these videos](https://paytram.io/docs/general-information-that-applies-to-all-gateways/) to see how these flows are constructed in real life use cases.
