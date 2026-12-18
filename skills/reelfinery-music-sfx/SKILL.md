---
name: reelfinery-music-sfx
description: >-
  Add royalty-clear music beds, full songs, sound effects and stem isolation to video
  projects through Reelfinery MCP. Use for background music, short jingles, SFX, audio
  cleanup and separating vocals from an existing track.
license: Proprietary
allowed-tools: Bash(node:*), Read, Write
metadata:
  author: Reelfinery
  version: 1.0.0
  audience: video editors, podcasters, game creators, advertisers, creators
---

# Reelfinery — Music, songs and sound effects

Produce the audio bed for a finished video, not a vague description of one. All outputs are file URLs with exact prices.

## Non-negotiables

1. **Quote before synthesis.** Free `estimate_generation` with tool and args; show credits + USD; wait for approval.
2. **Check the billing unit.** One music engine is priced per started minute, not per call. Always let `estimate_generation` apply the unit.
3. **Only listed tools.** No claimed audio file without an `artifactUrl`.
4. **Failed jobs cost 0 credits.**

## Tool map

| Need | MCP tool |
|---|---|
| Background music bed | `generate_music` |
| Song with vocals | `generate_song` |
| Short SFX | `generate_sfx` |
| Isolate vocals / instruments | `audio_isolation` |
| Narration to sit over the bed | `generate_speech`, `generate_speech_turbo` |
| Balance / ledger | `get_credits_balance`, `get_usage_report` |

## Workflow

1. **Define the job in three words.** Mood, intended scene, length. "Warm, minimal, 20 seconds" is enough to quote.
2. **Separate bed from narration.** Music and voice are different calls. Quote both if the video needs both.
3. **Quote.** Call `estimate_generation`; show the exact figure, including the started-minute rule where it applies.
4. **Render one bed.** Check it against the picture before generating alternate styles.
5. **Deliver.** Audio URL, duration, engine, credits charged. Remind the user to check the licence terms for their intended use.

## Mixing notes

- A bed should not compete with speech. Ask for a low-density arrangement when narration is present.
- Short SFX are a separate, cheap call — use them for transitions instead of a second music bed.
- Do not generate a full song for a 15-second reel unless the brief genuinely calls for it.
- Stem isolation is a processing call, not a generation call; quote it separately.

## Cost guardrail example

> "A 20-second background bed quotes X cr ($Y); the narration quotes Z cr ($W). Total T cr ($U). I will render the bed first."

Use only real `estimate_generation` figures.

## Related skills

- `reelfinery-video` for placing audio under footage.
- `reelfinery-voiceover` for the spoken track.
- Main `reelfinery` skill for every audio engine.
