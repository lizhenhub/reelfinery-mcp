---
name: reelfinery-ugc-reels
description: >-
  Produce short vertical social videos — Reels, TikToks, YouTube Shorts and UGC-style
  product clips — with hooks, captions, voiceover and fast draft iterations. Use when
  the user asks for a reel, short, vertical video, talking-head-style ad or faceless clip.
license: Proprietary
allowed-tools: Bash(node:*), Read, Write
metadata:
  author: Reelfinery
  version: 1.0.0
  audience: social media managers, creators, short-form editors, small brands
---

# Reelfinery — Reels, Shorts and UGC-style clips

Make vertical short-form video that is finished, captioned and ready to post. Optimise for the first two seconds and for cheap iteration, not for cinematic polish.

## Non-negotiables

1. **Quote before generating.** Free `estimate_generation` first; show credits + USD; wait for approval.
2. **Draft first, finish second.** Approve pacing in the cheap tier, then re-render only the keepers at a higher tier.
3. **Only listed tools.** No invented capability, no claimed file without `artifactUrl`.
4. **Failed jobs cost 0 credits.**

## Tool map

| Need | MCP tool |
|---|---|
| Generate the vertical clip | `generate_video` |
| Fast narration | `generate_speech_turbo`, `generate_speech` |
| Pick a voice | `list_voices`, `preview_voice` |
| Trim/caption/reframe | `edit_video`, `long_to_reels` |
| Background removal | `remove_video_background` |
| Job status | `get_job_status`, `list_jobs` |

## Workflow

1. **Write the hook first.** One sentence that would stop a scroll. Put it on screen in the first 1–2 seconds and in the first spoken line.
2. **Fix length and shot count.** 15–25 seconds, 4–6 shots is a reliable default. State the exact seconds in the quote so the render matches.
3. **Quote the draft pass.** Call `estimate_generation` for the draft clip and the voiceover. Show the total and wait.
4. **Render, review, upgrade.** Check pacing and hook before paying for a standard-tier rerender of the winning cut.
5. **Deliver.** Direct MP4 URL, caption text, duration, credits charged. Ask before posting anything externally.

## Hooks that work without invented claims

- "Here's what [product] looks like in [setting]."
- "Three things I wish I knew before [task]."
- "One photo in, finished video out — here's the whole clip."
- "I tested [process] so you don't have to."

Do not use fabricated testimonials, fake results or unauthorised brand names.

## Iteration rule

A re-roll costs money. Change one variable at a time — hook, shot order or voice — and quote each pass. Never batch five variants without approval.

## Related skills

- `reelfinery-product-ad` for commerce-led creatives.
- `reelfinery-video` for general video editing.
- `reelfinery-voiceover` for voice catalog details.
- Main `reelfinery` skill for the full catalog.
