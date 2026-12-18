---
name: reelfinery-video
description: >-
  Generate, extend, edit and upscale AI video through Reelfinery MCP — text-to-video,
  image-to-video, video extension, motion transfer, reframing, background removal,
  frame interpolation and long-video-to-Reels. Use when the user asks for a video clip,
  a finished MP4, a motion shot, a Reel, a video ad cut or a vertical reframe.
license: Proprietary
allowed-tools: Bash(node:*), Read, Write
metadata:
  author: Reelfinery
  version: 1.0.0
  audience: creators, marketers, social media managers, video editors
---

# Reelfinery — Video generation and editing

Turn a brief or a still image into a finished MP4 URL. This skill covers the video family only; for voice use `reelfinery-voiceover`, for product ads use `reelfinery-product-ad`, for multi-shot films use `reelfinery-film`.

## Non-negotiables

1. **Planning is free and is your job.** Write the shot list, pacing and motion notes yourself. Do not delegate scripting to a paid tool.
2. **Quote before rendering.** Call the free `estimate_generation` tool with the planned tool name and args. Show the exact credits and USD to the user and wait for approval before any paid call.
3. **Only use the tools listed here.** If a request does not fit, say it is unavailable. Never claim a video was generated without an `artifactUrl`.
4. **Charge once, deliver a file.** Only successful generations are billed. Failed jobs cost 0 credits.

## Tool map

| Need | MCP tool |
|---|---|
| Text/image to video | `generate_video` |
| Continue an existing shot | `extend_video` |
| Transfer motion from a reference | `motion_transfer` |
| Pull stills from a video | `extract_frames` |
| Smooth slow motion | `interpolate_frames` |
| Raise resolution | `upscale_video` |
| Trim / crop / caption pass | `edit_video` |
| Remove video background | `remove_video_background` |
| Cut a long video into Reels | `long_to_reels` |
| Check a running job | `get_job_status`, `list_jobs` |

## Workflow

1. **Ask the few facts that change the quote.** Duration, aspect ratio, input type (text or image), and whether native audio matters. Do not ask about model names unless the user cares.
2. **Write the shot line.** One sentence per shot: subject, action, camera move, environment, length. Keep the user's brand and product names exact.
3. **Quote the whole shot list.** Call `estimate_generation` for each planned call, total the credits and USD, and show the number before anything renders.
4. **Render one approval shot first.** For multi-shot work, generate the opening shot, confirm the look, then continue. This prevents a full batch of unusable clips.
5. **Poll and deliver.** Use `get_job_status` until `artifactUrl` appears. Return the direct MP4 URL, the actual duration, and the credits charged. State that failed jobs cost nothing.

## Decision notes

- **Draft vs standard vs pro:** draft is for pacing and layout tests; standard is the normal deliverable tier; pro is for a hero shot. Always let the quote decide, not the label.
- **Vertical by default for social:** request 9:16 explicitly. Reelfinery delivers 9:16 when asked; it does not guess the platform.
- **Image-led work:** if the user has a product photo, prefer image-to-video over text-to-video so the product stays recognisable.
- **Long videos:** use `long_to_reels` rather than manually re-cutting; quote the cut before running it.

## Cost guardrail example

> "I'll quote the three shots first. The opening 5-second shot is X credits ($Y) with the draft engine; the two finish shots are Z credits ($W). Total: T credits ($U). Waiting for your go-ahead before rendering."

Never replace X/Y/Z/W/T/U with guessed figures — read them from `estimate_generation`.

## Upgrade paths

- Need a presenter? Use `reelfinery-avatar`.
- Need dubbing? Use `reelfinery-dubbing`.
- Need a soundtrack? Use `reelfinery-music-sfx`.
- Need the whole catalog? Use the main `reelfinery` skill.
