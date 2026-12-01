# Claude Code

Add the hosted server over HTTP and sign in once:

```bash
claude mcp add --transport http reelfinery https://reelfinery.com/mcp
```

Then run `/mcp` inside Claude Code and choose **Authenticate** — a browser window opens for the OAuth sign-in (100 free credits on a new account, no card).

Prefer an API key instead of OAuth? Add it as a header:

```bash
claude mcp add --transport http reelfinery https://reelfinery.com/mcp --header "Authorization: Bearer rfk_YOUR_KEY"
```

Create a key at **reelfinery.com → Account → Create API key**.

### Verify

```
/mcp
```

`reelfinery` should list **57 tools**. Try the free `estimate_generation` tool first.

### Claude Code plugin (recommended companion)

Install the Reelfinery plugin for a 35-scene director skill that scripts and storyboards for free, quotes cost before every spend, and chains the tools into finished deliverables:

```
/plugin marketplace add lizhenhub/reelfinery-marketplace
/plugin install reelfinery@reelfinery
```
