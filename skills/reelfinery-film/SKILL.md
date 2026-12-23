---
name: reelfinery-film
description: >-
  Create multi-shot AI films and branded mini-stories with a consistent character,
  storyboard, narration and captions. Use for short films, brand stories, explainer
  sequences, episodic clips and any request that needs the same subject across shots.
license: Proprietary
allowed-tools: Bash(node:*), Read, Write
metadata:
  author: Reelfinery
  version: 1.0.0
  audience: filmmakers, brand storytellers, creators, educators
---

# Reelfinery — Multi-shot film and character consistency

Deliver a finished film URL, not a pile of disconnected clips. The hard part is continuity: one character, one visual grade, one story.

## Non-negotiables

1. **Storyboard for free, quote for real.** Write the sequence yourself, then call free `estimate_generation` on every shot and show the total before rendering.
2. **Pause at three gates:** script → storyboard → shot 1 approval. Do not start a full batch without approval at each gate.
3. **Only listed tools.** Never claim a finished film without an `artifactUrl`.
4. **Failed jobs cost 0 credits.**

## Tool map

| Need | MCP tool |
|---|---|
| One-call campaign film | `create_campaign_video` |
| Keep a character consistent | `character_consistency` |
| Save / retrieve a character | `save_character`, `get_character`, `list_characters` |
| Animate a character | `animate_character` |
| Individual shots | `generate_video` |
| Narration | `generate_speech` |
| Continuity stills | `generate_image`, `product_photoshoot` |
| Status | `get_job_status`, `get_campaign` |

## Workflow

1. **Write the beat sheet.** Five to eight beats: setup, tension, turn, payoff, close. One line each.
2. **Lock the character description.** Age, wardrobe, palette, one distinguishing object. Save the character if the film has more than two shots.
3. **Quote shot by shot.** Use `estimate_generation` for each shot and the narration. Present a single total, not a per-tool surprise list.
4. **Render shot 1 and inspect.** Check face, wardrobe and grade. If it is wrong, fix the description before spending on the rest.
5. **Complete the sequence, then deliver.** Return the MP4 URL, shot list, exact credits and the character ID used, so the user can make a sequel.

## Continuity rules

- Same character description string in every shot; do not paraphrase it between calls.
- Same environment vocabulary (time of day, weather, lens feel) across the sequence.
- If a shot breaks continuity, re-render that shot only — do not re-cut the whole film.
- Narration is written by you and quoted before synthesis.

## Cost guardrail example

> "The 6-shot storyboard quotes to X cr for visuals + Y cr for narration = Z cr ($U). I'll render shot 1 first so we can approve the character before the remaining five."

Use only figures returned by `estimate_generation`.

## Related skills

- `reelfinery-video` for single shots and editing.
- `reelfinery-voiceover` for narration voice choice.
- `reelfinery-product-ad` for brand spots.
- Main `reelfinery` skill for all 61 tools.
