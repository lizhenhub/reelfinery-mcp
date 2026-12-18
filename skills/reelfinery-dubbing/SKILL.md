---
name: reelfinery-dubbing
description: >-
  Localise finished video: dub into other languages, lip-sync to new audio, transcribe
  speech and captions, and translate talking-head footage. Use for multilingual ads,
  subtitles, transcript cleanup and matching mouth movement to a new voice.
license: Proprietary
allowed-tools: Bash(node:*), Read, Write
metadata:
  author: Reelfinery
  version: 1.0.0
  audience: global marketers, course creators, YouTube creators, localization teams
---

# Reelfinery — Dubbing, lip-sync and transcription

Take an existing video and make it speak another language. Deliver a finished file URL and a clear statement of which steps were quoted.

## Non-negotiables

1. **Dubbing and lip-sync are separate calls.** Quote each step the job actually needs.
2. **Quote before processing.** Free `estimate_generation` first; show credits + USD; wait for approval.
3. **Respect source permissions.** Do not dub or clone voices from media the user does not own or have rights to use.
4. **Only listed tools.** No file claim without `artifactUrl`.

## Tool map

| Need | MCP tool |
|---|---|
| Translate the spoken track | `dub_video` |
| Higher-quality video translation | `dub_video_hq` |
| Lip-sync existing video to audio | `lipsync_video` |
| Make a still image speak | `lipsync_from_image` |
| Transcribe audio | `transcribe_audio` |
| Transcribe video | `transcribe_video` |
| Voice for the new language | `list_voices`, `preview_voice`, `generate_speech` |
| Status | `get_job_status` |

## Workflow

1. **Inspect the source.** Duration, speaker count, language, whether the speaker is on camera. These change the quote and the tool choice.
2. **Choose the path.** Off-camera narration: dub only. On-camera speaker: dub + lip-sync. Need captions: transcribe first, then translate the text yourself for free.
3. **Quote the path.** Call `estimate_generation` for each step and show one total before processing.
4. **Check one segment.** For lip-sync, render a short segment and check timing before the full video.
5. **Deliver.** Final video/audio URL, transcript if requested, exact credits charged. Note that failed jobs cost 0 credits.

## Honest limits

- Language support depends on the upstream engine; verify with the quote step rather than promising every language.
- Lip-sync needs a visible face. Do not offer it for voice-over-only or heavily obscured footage.
- Machine translation of idioms needs a human pass for public brand copy. Offer that as a note, not an upsell.

## Cost guardrail example

> "Your 60-second clip has an on-camera speaker. Dubbing quotes X cr, lip-sync Y cr, total Z cr ($U). I will lip-sync a 5-second test first."

Use only figures from `estimate_generation`.

## Related skills

- `reelfinery-voiceover` for choosing the target voice.
- `reelfinery-video` for editing the finished clip.
- Main `reelfinery` skill for the full tool list.
