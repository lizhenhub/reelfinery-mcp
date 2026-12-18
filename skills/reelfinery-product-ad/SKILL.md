---
name: reelfinery-product-ad
description: >-
  Turn one product photo or a one-line brief into a finished product video ad: product
  photoshoots, hero stills, motion shots, voiceover and captions. Use for e-commerce ads,
  product launch clips, catalog videos, DTC creatives and brand spots.
license: Proprietary
allowed-tools: Bash(node:*), Read, Write
metadata:
  author: Reelfinery
  version: 1.0.0
  audience: e-commerce sellers, brand marketers, product managers, DTC founders
---

# Reelfinery — Product ad and e-commerce video

Build a product ad from what the user already has: a photo, a price point and a sentence about the audience. Output is a finished MP4 URL plus any stills used in the cut.

## Non-negotiables

1. **Quote first, render second.** Call free `estimate_generation` for every planned tool before spending. Show exact credits + USD and wait for approval.
2. **Never invent product facts.** Do not write claims about ingredients, certifications, results or compatibility that the user did not supply. Use bracketed placeholders for missing facts.
3. **Only call the tools below.** Never claim a rendered file without an `artifactUrl`.
4. **Failed jobs cost 0 credits.** Successful generations only are billed.

## Tool map

| Need | MCP tool |
|---|---|
| Clean catalogue still / new angle | `product_photoshoot` |
| New hero image from a brief | `generate_image` |
| Remove background | `remove_background` |
| Raise still resolution | `upscale_image` |
| Animate the product photo | `generate_video` |
| Product presenter / talking head | `create_avatar` |
| Spoken script | `generate_speech` |
| One-call multi-shot spot | `create_campaign_video` |
| Save reusable brand look | `save_brand`, `list_brands` |
| Check balance | `get_credits_balance` |

## Workflow

1. **Collect four facts:** product, audience, one concrete benefit, where the ad will run. If the benefit is missing, leave a placeholder rather than inventing one.
2. **Decide the cut.** Three shots are enough for a product ad: hero reveal, detail close-up, end card with the offer. State the duration before quoting.
3. **Quote the full pipeline.** Still generation + motion + voiceover + any avatar. Show the total from `estimate_generation` before rendering.
4. **Render the hero still first.** Confirm the product is recognisable before paying for motion on the wrong frame.
5. **Assemble and deliver.** Return the MP4 URL, the still URLs, and the exact credits charged. Note that the quote is a snapshot; the live figure is in `estimate_generation`.

## Copy rules

- One benefit per shot. Do not stack claims.
- Price and offer appear only in the end card, and only if the user supplied them.
- Write for the platform: 9:16 for Reels/TikTok/Shorts, 1:1 for feeds, 16:9 for YouTube pre-roll. Request the ratio explicitly.
- Captions are part of the deliverable for social feeds; ask the user before adding a burn-in pass.

## Cost guardrail example

> "A 3-shot 9:16 product ad: hero still X cr, two motion shots Y cr, voiceover Z cr — total T cr ($U). I will render the hero still first for approval."

Use real numbers from `estimate_generation` only.

## Related skills

- `reelfinery-video` for motion-only work.
- `reelfinery-avatar` for a talking presenter.
- `reelfinery-voiceover` for voice selection.
- Main `reelfinery` skill for the complete 59-tool catalog.
