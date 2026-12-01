# ChatGPT (connectors)

1. Go to **ChatGPT → Settings → Connectors** (Developer mode must be enabled in Settings → Apps & Connectors).
2. Choose **Add custom connector** / **Create**.
3. Enter the server URL: `https://reelfinery.com/mcp`.
4. ChatGPT detects the OAuth metadata; a browser window opens for sign-in (new accounts get 100 free credits, no card).
5. Enable the connector in the conversation's developer tools, then try a free tool first — `estimate_generation` returns the exact cost of any planned generation.

Notes:

- Transport is Streamable HTTP; there is no SSE endpoint.
- To use an API key instead of OAuth, choose the "no authentication" variant is **not** available — ChatGPT custom connectors support OAuth or no-auth only, so use OAuth.
- Billing is pay-per-use credits and only successful generations are charged. See https://reelfinery.com/pricing/.
