---
name: reelfinery-voiceover
description: >-
  Choose a voice, preview it and produce a finished narration track through Reelfinery MCP:
  251 named voices across 8 providers, voice design, consent-gated cloning and per-character
  pricing. Use for voiceover, narration, audiobook samples, podcast intro lines and TTS.
license: Proprietary
allowed-tools: Bash(node:*), Read, Write
metadata:
  author: Reelfinery
  version: 1.0.0
  audience: podcasters, audiobook creators, course makers, video editors, marketers
---

# Reelfinery — Voice selection and narration

Pick the right voice before spending, then deliver a WAV/MP3 URL with the exact character count and price.

## Non-negotiables

1. **Preview is free.** Use `list_voices` and `preview_voice` before any paid synthesis.
2. **Quote before synthesis.** Call free `estimate_generation` with the engine and character count; show credits + USD and wait for approval.
3. **Consent gate for cloning.** Never clone a voice without explicit permission from the person. If consent is unclear, use a named or designed voice instead.
4. **Only listed tools.** No claimed audio file without an `artifactUrl`.

## Tool map

| Need | MCP tool |
|---|---|
| Filter voices by language / style | `list_voices` |
| Audition a voice | `preview_voice` |
| Describe a new voice | `design_voice` |
| Clone a consented voice | `clone_voice` |
| Standard narration | `generate_speech` |
| Low-cost / fast narration | `generate_speech_turbo` |
| Balance / ledger | `get_credits_balance`, `get_usage_report` |

## Workflow

1. **Read the script yourself.** Fix punctuation, expand numbers and abbreviations the way they should sound. This is free.
2. **Shortlist three voices.** Filter by language, then preview. Describe the trade-off in plain words ("warmer", "faster", "more neutral") rather than model jargon.
3. **Quote the real character count.** Call `estimate_generation` with the chosen engine. Show the figure before synthesis.
4. **Synthesize one test line.** For long scripts, render the first 20–30 seconds, confirm the voice, then render the rest.
5. **Deliver.** Audio URL, voice ID, characters billed, credits charged. State that failed synthesis costs 0 credits.

## Choosing an engine

- Cheapest tier: good for drafts, internal demos and high-volume cuts.
- Default tier: best starting point for public narration.
- HD / max tiers: use when the delivery matters and the quote still makes sense.
- Designed or cloned voices: use when a named voice cannot express the required identity.

Do not claim one engine is "best" without a preview — price and voice are separate decisions.

## Cost guardrail example

> "Your script is N characters. Three previewed voices are available. The chosen engine quotes X credits ($Y). I will render a 20-second test first."

Use real figures from `estimate_generation`.

## Related skills

- `reelfinery-dubbing` for translating existing video.
- `reelfinery-video` for pairing narration with footage.
- `reelfinery-film` for story narration.
- Main `reelfinery` skill for the full voice catalog.
