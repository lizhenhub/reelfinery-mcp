# Scene 3 — Generate a video (LIVE)

## Trigger
"make a clip/video", "animate this image", "turn this into a video", "a 5s shot of…".

## Live tool
`create_video_job` → returns finished MP4. For one clip, pass a 1-scene script (note: tool requires min 2 scenes — supply 2 or use the film flow).

## Steps
1. Clarify topic / tone / 9:16 vs 16:9 / whether real motion is needed.
2. State cost: animated-photos film `finish_720p` = 50 credits; FULL-MOTION film (every shot real AI video) `finish_premium_720p` = 340 credits — recommend this when quality matters; single premium shot upgrade `motion_shot_5s` = 240 credits (Seedance 2.6 Flash, 5s).
3. Write the scenes yourself (free) and pass them in `script.scenes`.
4. Call `create_video_job` with `script` filled, `watermark` per tier.
5. Report MP4 path + report steps. If `degraded: true`, mention the separate `.srt`.

## Real-motion note
Real video is produced only when the server runs in cinematic mode (Seedance). If the report shows static frames, say the clip was delivered as a cinematic still-cam video, not fabricated motion. Never claim motion that isn't in the file.


## Tier matrix (E-batch 2026-12-08, 16 tiers; t2v+i2v unless noted)
| tier | USD | model | notes |
|---|---|---|---|
| grok | 0.15 | Grok Imagine v1 | 6/10s, 480/720p — cheapest named video |
| veo-lite | 0.15 | Veo 3.1 Lite | 4/6/8s, up to 4k, native audio |
| film | 0.30 | HappyWan (Wan 4.0) | t2v ONLY, ONE-SHOT 2-45s, 480/720p, native dialogue/Foley/score, 5-15min for long takes |
| draft | 0.09 | LTX 2.3 | 5s, t2v only |
| kling-flash | 0.29 | Kling v4.0 Flash | 3–20s |
| standard | 0.30 | Wan 3.0 | 2–30s, native audio (default) |
| flash | 0.39 | Gemini Omni Flash | 3–10s |
| grok-v1.5 | 0.42 | Grok Imagine v1.5 | 6/10s |
| veo | 0.45 | Veo 3.1 Fast | 4/6/8s, up to 4k |
| flux3 | 0.51 | FLUX 3 | 3–10s, 7 ratios, native audio |
| pro | 0.47 | Kling v4 | 3–30s, 4K/HDR/last-frame |
| hailuo-fast | 0.57 | Hailuo 2.3 Fast | i2v ONLY, 6/10s |
| hailuo | 0.84 | Hailuo 2.3 | 6/10s, fixed output |
| ultra | 1.08 | Seedance 2.5 | 4–30s, 4K, ref audio/image/video |
| veo-pro | 1.20 | Veo 3.1 Pro | flagship |
| hailuo-pro | 1.47 | Hailuo 2.3 Pro | 6/10s |
Quote the tier price before calling. hailuo tiers ignore aspect/resolution.
---

**Official reference**: video engines compared with real prices — https://reelfinery.com/models/
