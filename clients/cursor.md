# Cursor

## Option A · Remote MCP (recommended)

1. Open **Cursor Settings → MCP & Integrations → Add Custom MCP Server**.
2. Name: `reelfinery` · URL: `https://reelfinery.com/mcp`.
3. Cursor detects the OAuth metadata and opens a browser sign-in — approve it once.

Equivalent `~/.cursor/mcp.json`:

```json
{
  "mcpServers": {
    "reelfinery": {
      "url": "https://reelfinery.com/mcp"
    }
  }
}
```

## Option B · API key header

```json
{
  "mcpServers": {
    "reelfinery": {
      "url": "https://reelfinery.com/mcp",
      "headers": {
        "Authorization": "Bearer rfk_YOUR_KEY"
      }
    }
  }
}
```

Create the key at **reelfinery.com → Account → Create API key** (100 free credits on signup, no card).

## Verify

The MCP panel shows `reelfinery` with **57 tools** and a green dot. Call the free `estimate_generation` tool to confirm end-to-end.
