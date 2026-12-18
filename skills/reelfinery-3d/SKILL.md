---
name: reelfinery-3d
description: >-
  Generate GLB 3D assets from text or an image, then rig, texture and animate them through
  Reelfinery MCP. Use for game props, product models, 3D thumbnails, AR assets and requests
  for a downloadable .glb file.
license: Proprietary
allowed-tools: Bash(node:*), Read, Write
metadata:
  author: Reelfinery
  version: 1.0.0
  audience: game developers, 3D artists, product designers, AR creators
---

# Reelfinery — Text-to-3D and GLB assets

Deliver a downloadable GLB URL and state exactly which 3D operations were quoted and run.

## Non-negotiables

1. **Quote before generating.** Free `estimate_generation` with the planned tool and args; show credits + USD; wait for approval.
2. **Follow-up steps are separate calls.** Rigging, texturing and animating are not included in generation unless explicitly quoted.
3. **Only listed tools.** No claimed GLB file without an `artifactUrl`.
4. **Failed jobs cost 0 credits.**

## Tool map

| Need | MCP tool |
|---|---|
| Generate from a sentence | `text_to_3d` |
| Generate from a reference image | `image_to_3d` |
| Prepare for animation | `rig_3d` |
| Change surface material | `texture_3d` |
| Animate the model | `animate_3d` |
| Status | `get_job_status` |

## Workflow

1. **Define the asset.** One object, one silhouette, one material direction. Multi-object scenes need separate calls — quote each.
2. **Choose the input.** Text is cheapest and fastest; a reference image keeps a specific product shape.
3. **Quote the minimum path.** Generate first. Add rig/texture/animation only if the deliverable needs them. Show the total.
4. **Render one version.** Inspect silhouette and topology before paying for rigging. A bad base mesh wastes every follow-up call.
5. **Deliver.** GLB URL, operations performed, credits charged, and a note on what was not included.

## Practical rules

- Ask about intended use (game engine, AR, thumbnail) before deciding on rigging — it changes the quote.
- Do not promise production-ready topology. These are generated assets; check them in the target engine.
- Do not claim texture or rig quality without inspecting the returned file.
- A reference image must be one the user has rights to use.

## Cost guardrail example

> "A single prop from text quotes X cr ($Y). Rigging adds Z cr ($W) and animation adds V cr ($U). I will generate the base first."

Use only figures from `estimate_generation`.

## Related skills

- `reelfinery-image-edit` for a clean reference image.
- `reelfinery-video` to showcase the model.
- Main `reelfinery` skill for the full tool catalog.
