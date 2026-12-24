# Reelfinery MCP Server

[![Glama connector score](https://glama.ai/mcp/connectors/com.reelfinery/reelfinery/badges/score.svg)](https://glama.ai/mcp/connectors/com.reelfinery/reelfinery)
[![reelfinery-mcp MCP server](https://glama.ai/mcp/servers/lizhenhub/reelfinery-mcp/badges/score.svg)](https://glama.ai/mcp/servers/lizhenhub/reelfinery-mcp)
[![skills.sh installs](https://skills.sh/b/lizhenhub/reelfinery-mcp)](https://skills.sh/lizhenhub/reelfinery-mcp)
[![Listed on mcp.so](https://img.shields.io/badge/listed%20on-mcp.so-blue)](https://mcp.so/servers/reelfinery)
[![Wellknown status](https://wellknown.network/agents/reelfinery/badge.svg)](https://wellknown.network/agents/reelfinery)

**Reelfinery** is a hosted [Model Context Protocol](https://modelcontextprotocol.io) server that gives any MCP client **61 production AI media tools** — video, images, voice, music, talking avatars, recurring characters and 3D — through one remote endpoint:

```
https://reelfinery.com/mcp
```

There is nothing to clone, build or host. Point your client at the URL, authenticate once (OAuth in your browser, or an API key), and your agent can storyboard, generate, dub, caption and deliver finished files.

## Links

- **Website:** [https://reelfinery.com](https://reelfinery.com)
- **Remote MCP endpoint:** [https://reelfinery.com/mcp](https://reelfinery.com/mcp)
- **Pricing (computed per-tool):** [https://reelfinery.com/pricing/](https://reelfinery.com/pricing/)
- **Docs & client guides:** [https://reelfinery.com/docs/](https://reelfinery.com/docs/)
- **All 61 tools with models & prices:** [https://reelfinery.com/models/](https://reelfinery.com/models/)
- **GitHub repo:** [https://github.com/lizhenhub/reelfinery-mcp](https://github.com/lizhenhub/reelfinery-mcp)

| Category | What you get |
|---|---|
| 🎬 Video | Text/image → video on Seedance 2.5, Kling v4, Veo 3.1, Hailuo, Grok Imagine · video extension · long-video → Reels · motion transfer · dubbing · lipsync |
| 🖼 Images | Nano Banana 2.1, Seedream 5.5, GPT Image 2.6, FLUX 3, Recraft · instruction-based editing · product photoshoots · background removal · upscaling |
| 🎙 Voice | 251 named voices in 30+ languages across 8 TTS engines · voice cloning (consent-gated) · voice design |
| 🎵 Audio | Full songs with vocals · background music · sound effects · stem isolation · transcription |
| 🧍 Characters | Talking avatars (Omni-Human 2.0, Skyreels) · recurring named characters saved to your account |
| 🧊 3D | Text/image → GLB models · auto-rigging · animation · re-texturing |
| 🎬 One-shot film | `create_campaign_video`: real multi-shot clips + one consistent character + voiceover + captions + MP4 in a single call |
| 🧰 Utility | Free exact-cost quoting (`estimate_generation`) · job tracking · account balance · trim/reframe/caption editing · frame interpolation |

## Quick connect (30 seconds)

**Claude Code / Claude Desktop (recommended):**

```bash
claude mcp add --transport http reelfinery https://reelfinery.com/mcp
```

**Any client that takes a remote MCP URL** (ChatGPT connectors, Cursor, VS Code, Cline, Gemini CLI): enter the URL above. Your browser opens once for sign-in — the server speaks OAuth 2.0 with dynamic client registration (RFC 7591) and PKCE, so most clients need **zero manual configuration**.

**stdio-only clients** (older Claude Desktop builds, 5ire, any client without remote MCP support): use the thin bridge package:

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

Per-client step-by-step guides are in [`clients/`](clients/). Agent-readable install instructions: [`llms-install.md`](llms-install.md).

## Install as an Agent Skill (one command, 75+ agents)

Beyond the raw tools, this repo ships **11 installable skills**: the full `reelfinery` director skill (`SKILL.md` + 19 scene references) plus ten focused skills for specific jobs. Every skill teaches the same guardrails — free script/storyboard planning, quote-first approval via `estimate_generation`, consent gates on likeness features, and delivery of a finished file URL.

```bash
npx skills add lizhenhub/reelfinery-mcp
```

Install just one focused skill instead (each counts and updates separately):

```bash
npx skills add lizhenhub/reelfinery-mcp@reelfinery-product-ad
```

| Skill | Use it for |
|---|---|
| `reelfinery` | Full 61-tool catalog and scene router |
| `reelfinery-video` | Generate, extend, edit and upscale video |
| `reelfinery-product-ad` | Product photos → finished ad video |
| `reelfinery-ugc-reels` | Reels, TikToks, Shorts and UGC-style clips |
| `reelfinery-film` | Multi-shot films and character consistency |
| `reelfinery-voiceover` | Voice catalog, preview, TTS and cloning |
| `reelfinery-dubbing` | Dubbing, lip-sync and transcription |
| `reelfinery-image-edit` | Image generation and instruction editing |
| `reelfinery-avatar` | Talking avatars and presenters |
| `reelfinery-music-sfx` | Music beds, songs, SFX and stem isolation |
| `reelfinery-3d` | Text/image to GLB, rig, texture and animate |

Works with Claude Code, Codex, Cursor, OpenCode, Gemini CLI and 70+ more agents via the [skills CLI](https://github.com/vercel-labs/skills). After install, pick the skill that matches the job, then tell your agent what you want — "make a 30s UGC ad for this product" — and the skill drives the rest.

## Install as a Claude Code plugin (marketplace)

This repo is also a Claude Code plugin marketplace. It bundles the same director skill and can register the remote MCP server for you:

```bash
claude plugin marketplace add lizhenhub/reelfinery-marketplace
claude plugin install reelfinery@reelfinery
```

After installing, tell Claude what to make — "a 15s product ad with voiceover" — and the skill plans the scenes, quotes the cost first, then generates.

## Authentication

Two options, both first-class:

1. **OAuth (default).** The client discovers `/.well-known/oauth-authorization-server`, registers itself dynamically, and your browser signs you in. No key handling.
2. **API key.** Sign up at [reelfinery.com](https://reelfinery.com) (100 free credits, no card), open **Account → Create API key**, and pass `Authorization: Bearer rfk_…` as a header. Every client guide in [`clients/`](clients/) shows both paths.

## Pricing — every price in the open

- **$0.01 = 1 credit.** New accounts get **100 free credits, no card**. Credits never expire.
- **Pay as you go: $10 = 1,000 credits.** Video bills per second of actual output (standard tier from 9 cr/s, 480p drafts from 5.4 cr/s), speech per 1,000 characters (from 9 cr), transcription per minute.
- **Charged on success only.** A failed generation costs nothing — the reserved credits return automatically.
- **Quote-first workflow.** The free `estimate_generation` tool returns the exact credit + USD cost for any planned call *before* it runs, so agents can show you the price and wait for approval.

Full computed price table: [reelfinery.com/pricing](https://reelfinery.com/pricing/). Optional subscriptions are listed there too.

## Deliverables, not demos

Tools return finished files as URLs — MP4 video, PNG images, WAV audio, GLB 3D models — ready to post or hand to the next step in your pipeline. Transcription, dubbing and caption tools work on your uploaded footage; image tools accept URLs or base64.

## How-to library — paste-ready prompts, live-computed prices

100+ one-task guides, each with a prompt you can paste into Claude/ChatGPT directly and a price computed from the billing engine before you spend anything:

- [Turn a product photo into a video ad](https://reelfinery.com/use-cases/ai-product-video-generator/) · [UGC ad presenter from a script](https://reelfinery.com/use-cases/ai-ugc-video-generator/) · [Animate any image](https://reelfinery.com/use-cases/animate-an-image/)
- [ASMR-style product video](https://reelfinery.com/use-cases/asmr-product-video/) · [Vertical TikTok/Twitch clip](https://reelfinery.com/use-cases/make-a-vertical-video-for-tiktok/) · [Talking avatar from a photo](https://reelfinery.com/use-cases/make-a-talking-avatar-from-a-photo/)
- [Premium voiceover, 251 voices](https://reelfinery.com/use-cases/make-a-premium-voiceover/) · [Real-estate listing video](https://reelfinery.com/use-cases/real-estate-listing-video/) · [Restaurant dish video](https://reelfinery.com/use-cases/restaurant-dish-video/) · [Car dealer ad](https://reelfinery.com/use-cases/car-dealer-ad-video/)
- **Full library:** [reelfinery.com/use-cases](https://reelfinery.com/use-cases/) — every page has the exact prompt, the exact tool call, and the exact price.

## Documentation

- **Full docs & connection guides:** [reelfinery.com/docs](https://reelfinery.com/docs/)
- **All 61 tools with models and per-unit prices:** [reelfinery.com/models](https://reelfinery.com/models/) · [pricing.md](https://reelfinery.com/pricing.md) (machine-readable)
- **Claude Code plugin** with a 35-scene director skill (scripts for free, quotes before spending): [`lizhenhub/reelfinery-marketplace`](https://github.com/lizhenhub/reelfinery-marketplace) — `/plugin marketplace add lizhenhub/reelfinery-marketplace`
- **Registry entry:** listed in the official MCP Registry as `com.reelfinery/reelfinery` ([server.json](server.json))
- **Glama connector page:** [glama.ai/mcp/connectors/com.reelfinery/reelfinery](https://glama.ai/mcp/connectors/com.reelfinery/reelfinery)

## Security notes

- Transport is HTTPS-only Streamable HTTP (MCP 2025-11-25 spec).
- OAuth uses PKCE (S256); authorization codes are single-use and expire in 10 minutes; access tokens are stored hashed server-side.
- Voice cloning and avatar tools are consent-gated: you must confirm you own the voice/likeness you upload.
- API keys and OAuth tokens map to the same account and credit balance; revoking either cuts access immediately.

## Support

Questions, bugs or abuse reports: **support@reelfinery.com**

---

© Reelfinery. This repository contains documentation and configuration samples only; the Reelfinery service and source code are proprietary.
