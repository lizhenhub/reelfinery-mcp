---
name: reelfinery-image-edit
description: >-
  Generate and edit images through Reelfinery MCP: text-to-image, instruction-based editing,
  product photoshoots, background removal, upscaling and HTML-to-image rendering. Use for
  product shots, thumbnails, storyboards, social graphics and any request to change an image
  by describing it.
license: Proprietary
allowed-tools: Bash(node:*), Read, Write
metadata:
  author: Reelfinery
  version: 1.0.0
  audience: designers, e-commerce sellers, social media teams, creators
---

# Reelfinery — Image generation and instruction editing

Produce a finished PNG/JPG URL from a sentence, or change an existing image by describing the change.

## Non-negotiables

1. **Scripting and prompt writing are free.** You write the edit instruction yourself; do not charge for planning.
2. **Quote before generating.** Free `estimate_generation` with the chosen tool and args; show credits + USD; wait for approval.
3. **Only listed tools.** If the edit is impossible, say so. Never claim an image exists without an `artifactUrl`.
4. **Failed generations cost 0 credits.**

## Tool map

| Need | MCP tool |
|---|---|
| New image from text | `generate_image` |
| Change an image by instruction | `edit_image` |
| E-commerce product angles | `product_photoshoot` |
| Transparent background | `remove_background` |
| Higher resolution | `upscale_image` |
| Render a designed layout | `render_html`, `html_to_image` |
| Upload a reference file | `upload_asset` |
| Balance | `get_credits_balance` |

## Workflow

1. **Classify the request.** New image, edit of an existing image, product angle, or layout render. Each maps to a different tool and price.
2. **Write one precise instruction.** Subject + change + constraint (keep the logo, keep the face, keep the perspective). Avoid vague adjectives.
3. **Quote.** Call `estimate_generation` and show the exact figure. If several engines could do the job, quote the cheapest viable one first and mention the upgrade.
4. **Generate one version.** Confirm composition before a batch of variants. Each variant is a separate paid call.
5. **Deliver.** Image URL, engine used, credits charged. Note that the quote is a snapshot.

## Editing rules

- Preserve what the user did not ask to change. State the constraint explicitly in the instruction.
- Logos, text and packaging need a close check; ask the user for a source file if exact reproduction matters.
- Do not remove watermarks or alter third-party brand assets.
- Upscaling is a separate pass, not a default.

## Cost guardrail example

> "One product angle with the white background removed quotes X cr ($Y) for generation and Z cr ($W) for cleanup. Render first, then decide on upscaling."

Use only real `estimate_generation` numbers.

## Related skills

- `reelfinery-product-ad` for image-to-video product spots.
- `reelfinery-video` for motion on the finished still.
- Main `reelfinery` skill for all image engines.
