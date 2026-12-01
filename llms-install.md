# Installing Reelfinery (for AI agents)

Reelfinery is a **hosted, remote MCP server**. There is nothing to clone, build or run locally. Install it by registering one remote endpoint:

```
https://reelfinery.com/mcp
```

Transport: **Streamable HTTP** (MCP 2025-11-25). Do not use the deprecated SSE transport.

## Authentication — pick one

### Option A · OAuth (preferred, zero config)

The server implements OAuth 2.0 with dynamic client registration (RFC 7591) and PKCE (S256). Register the endpoint **without** any Authorization header; the client fetches `https://reelfinery.com/.well-known/oauth-protected-resource` → `/.well-known/oauth-authorization-server`, registers itself at `/oauth/register`, and the browser handles sign-in. Discovery metadata:

- `https://reelfinery.com/.well-known/oauth-protected-resource`
- `https://reelfinery.com/.well-known/oauth-authorization-server`

### Option B · API key (static header)

1. Send the user to https://reelfinery.com — new accounts get **100 free credits, no card**.
2. Account page → **Create API key** → copy the `rfk_…` value.
3. Send every request with `Authorization: Bearer <rfk_…>`.

Never paste a real key into a repository, issue, or log.

### Option C · stdio bridge (clients without remote MCP support)

Any stdio-only client can connect through the bridge package:

```json
{
  "mcpServers": {
    "reelfinery": {
      "command": "npx",
      "args": ["-y", "@reelfinery/mcp"]
    }
  }
}
```

Optional environment variables: `REELFINERY_MCP_URL` (override endpoint, defaults to `https://reelfinery.com/mcp`) and `REELFINERY_API_KEY` (`rfk_…`, sent as `Authorization: Bearer`). Without a key the bridge still completes the OAuth flow in a browser window on first use.

## Verify the install

1. `initialize` → capability negotiation succeeds.
2. `tools/list` → **57 tools**.
3. Call a free tool first: `estimate_generation` (exact cost quote) or `list_voices`. A successful response confirms transport + auth.
4. First paid call: always quote with `estimate_generation` and get user approval before spending. Only successful generations are charged.

## Billing rules agents must respect

- **Quote first, spend second.** `estimate_generation` is free and returns exact credits + USD for the planned arguments.
- **Only success is charged.** Failed jobs refund their reserved credits automatically.
- Credits: $0.01 each; pay-as-you-go $10 = 1,000 credits; they never expire.
- Per-unit billing: video per second of output, speech per 1,000 characters, transcription per minute.

## Machine-readable resources

- Tool catalog & prices: https://reelfinery.com/pricing.md
- Site index for agents: https://reelfinery.com/llms.txt (full: `llms-full.txt`)
- Skills package (35-scene director skill for Claude Code): https://github.com/lizhenhub/reelfinery-marketplace
- Full docs: https://reelfinery.com/docs/ · Support: support@reelfinery.com
