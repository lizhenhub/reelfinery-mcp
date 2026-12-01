# Gemini CLI

Reelfinery ships a Gemini CLI extension manifest. One-time setup:

```bash
git clone https://github.com/lizhenhub/reelfinery-mcp.git
cp reelfinery-mcp/gemini-extension.json ~/.gemini/extensions/reelfinery/gemini-extension.json
```

Or point Gemini CLI at the endpoint directly in `~/.gemini/settings.json`:

```json
{
  "mcpServers": {
    "reelfinery": {
      "httpUrl": "https://reelfinery.com/mcp",
      "timeout": 30000
    }
  }
}
```

The bundled `gemini-extension.json` in this repository is the same configuration in extension-manifest form (it also activates the `GEMINI.md` context file).
