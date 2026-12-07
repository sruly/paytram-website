> For the complete documentation index, see [llms.txt](https://fast-track-digital.gitbook.io/paytram-documentation/llms.txt). Markdown versions of documentation pages are available by appending `.md` to page URLs; this page is available as [Markdown](https://fast-track-digital.gitbook.io/paytram-documentation/making-charges/making-a-credit-card-charge/making-a-credit-card-authorization.md). Agents can also search and read this documentation through its [MCP server](https://fast-track-digital.gitbook.io/paytram-documentation/~gitbook/mcp).

# Making a Credit Card Authorization

To Authorize (Hold) but not Capture (Charge) a Charge, use the **Paytram - {Gateway Name} - Authorize Card** Subflow instead of the **Charge Card** subflow. The instructions are exactly the same as the [Making a Credit Card Charge ](https://fast-track-digital.gitbook.io/paytram-documentation/making-charges/making-a-credit-card-charge.md)instructions, but the result will be a pending transaction, but not a completed one.

While gateway settings vary how long you are able to capture a Authorized charge, typically it can be done for 7-30 days. Contact your gateway or merchant service provider for more details about those limits.

To charge (Capture) the authorized transaction, [refer to these instructions.](https://fast-track-digital.gitbook.io/paytram-documentation/making-charges/making-a-credit-card-charge/capturing-an-existing-authorization.md)
