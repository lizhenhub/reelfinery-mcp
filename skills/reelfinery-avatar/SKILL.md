---
name: reelfinery-avatar
description: >-
  Create talking avatars and presenter videos from a photo or a saved character, with
  lip-sync, script and captions. Use for product-demo presenters, course intros, newsreader
  style clips and any request for an on-screen human delivering a line.
license: Proprietary
allowed-tools: Bash(node:*), Read, Write
metadata:
  author: Reelfinery
  version: 1.0.0
  audience: marketers, course creators, product teams, educators
---

# Reelfinery — Talking avatar and presenter

Turn a still image or a saved character into a presenter video with a real script and a finished MP4 URL.

## Non-negotiables

1. **Script is yours and free.** Write the lines; do not outsource wording to a paid call.
2. **Quote before rendering.** Free `estimate_generation` with the planned tool and args; show exact credits + USD; wait for approval.
3. **Consent for real people.** Use the user's own image or a licensed/likeness-cleared photo. Do not put words in a real person's mouth without permission.
4. **Only listed tools.** No claimed video without an `artifactUrl`.

## Tool map

| Need | MCP tool |
|---|---|
| Cheapest talking still | `lipsync_from_image` |
| Standard talking avatar | `create_avatar` |
| Higher-fidelity avatar | `create_avatar` with the chosen tier |
| Animate a saved character | `animate_character`, `character_consistency` |
| Save a reusable presenter | `save_character`, `get_character`, `list_characters` |
| Narration track | `generate_speech`, `list_voices`, `preview_voice` |
| Status | `get_job_status` |

## Workflow

1. **Check the input.** Clear front-facing photo works best. If the user has no image, offer a designed character instead of inventing a real person.
2. **Write a short script.** 20–45 seconds is enough for a demo or intro. One message, no jargon pile-up.
3. **Quote the path.** Lip-sync from image for a still; avatar creation for a generated presenter; character animation for a recurring host. Show the total.
4. **Render a short test.** Confirm mouth movement, framing and voice before the full script.
5. **Deliver.** MP4 URL, exact duration, credits charged, and the character ID if one was saved for reuse.

## Presentation rules

- Keep the eyes near the upper third of the frame; request the aspect ratio explicitly.
- One idea per sentence. Captions help when the video will play muted.
- Do not claim the presenter is a real named person unless the user supplied a cleared likeness.
- Reuse a saved character for a series; re-creating it each episode wastes credits and breaks continuity.

## Cost guardrail example

> "A 30-second presenter clip quotes X cr ($Y) with lip-sync from your photo, or Z cr ($W) with a generated avatar. I will render a 5-second test first."

Use only `estimate_generation` figures.

## Related skills

- `reelfinery-product-ad` for product presenters.
- `reelfinery-voiceover` for the spoken track.
- `reelfinery-video` for editing the result.
- Main `reelfinery` skill for the full catalog.
