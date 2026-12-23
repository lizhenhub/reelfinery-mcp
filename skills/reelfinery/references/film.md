# Scene 5 — Multi-shot film (LIVE, approval-gated)

## Trigger
"ad", "explainer", "short story", "music video", "launch film", "a film with several shots".

## Steps — three approval gates
1. **Write script (free)** — 4–6 scenes, hook first. Show it. **STOP. Wait for approval.**
2. **Show the shot list + visual descriptions (free)** — tell them which shots will be real video (240cr, Seedance 2.6 Flash) vs still-cam (50cr film). **STOP. Wait for approval.**
3. **Per-shot generation** — for each shot, state its credit cost, then produce. On long films, **pause after each shot** if the user asked to approve every shot. Do not batch all shots silently.
4. **Final assembly** — subtitles burned, MP4 delivered. Report total credits used.

## Cost control
- Offer the cheap path first: all still-cam = `finish_720p` 50 credits total.
- Quality-first path: `finish_premium_720p` 340 credits — every shot becomes real AI video. Recommend it when the user wants a polished ad or film.
- Already delivered and the user dislikes one detail? `stage="edit"` fixes it surgically: music (free), one caption line (5cr), one still shot (3cr) — nothing else is regenerated, re-export costs nothing extra.
- Single premium shot upgrade `motion_shot_5s` = 240 credits — always ask before upgrading a shot to motion.
- If the user says "just make it", one approval covering the full stated estimate is enough; still quote the total first.

## Never
Never start step 3 without an explicit yes. Never exceed the quoted estimate without asking.

## Worked example — 30s explainer film (copy this pattern)
User says: "Make a 30-second explainer for my meal-prep app, launch on YouTube Shorts."

Script to show at gate 1 (free) — hook first, payoff last, ≤18 words per line:
```json
{ "scenes": [
  { "text": "You spent Sunday cooking. By Thursday, you're back to takeout.",
    "visual": { "desc": "Fridge opening onto neatly stacked meal boxes, then a hard cut to a sad takeaway bag" } },
  { "text": "PrepKetch plans the week in one tap — around YOUR calories.",
    "visual": { "desc": "Phone in hand, app screen showing a 7-day plan filling in" } },
  { "text": "Grocery list builds itself. Cook in two hours, eat all week.",
    "visual": { "desc": "Overhead of ingredients arranged on a counter, hands boxing meals in rhythm" } },
  { "text": "Stop wasting Sundays. First week's free.",
    "visual": { "desc": "Creator closing a full fridge, app logo on screen, warm kitchen light" } }
] }
```
Gate 2 narration to show the user (free): "Shots 1–3 render as still-cam film with Ken Burns motion (50cr total, clean 720p). Shot 2 — the app demo — is where real motion pays off; a 5s real-video upgrade there is +240cr. Or every shot in real video: 340cr total."
Gate 3: run staged after the yes — draft 10cr preview first, then the finish tier they picked.
The pipeline anchors every later shot to the first frame automatically, so one visual style holds across the film.

## Quality checklist — before you call it done
- [ ] Hook lands in scene 1; the payoff/CTA is the final line.
- [ ] Each spoken line ≤18 words and sounds like narration, not slide text.
- [ ] Visual descriptions carry ONE consistent subject and setting across shots.
- [ ] The delivered MP4 matches what was approved — if `degraded: true`, say subtitles shipped as a separate `.srt`.
- [ ] Report total credits used and confirm nothing was charged beyond the quote.

## One-shot finished campaign (NEW 2026-12-01) — create_campaign_video
For "just make me the whole ad" requests, use `create_campaign_video` instead of the per-shot flow above:
1. Quote first: `estimate_generation` with action="create_campaign_video", args={engine, shots, durationPerShot} (min 4s/shot).
2. Write `script.scenes[]` yourself (2-8 shots, free), then call `create_campaign_video` once. It renders REAL video clips (Seedance 2.5 / Kling 4.0 / economy flash), keeps one character consistent via `character`, adds voiceover + burned captions, and assembles the MP4. Failed shots are never charged.
3. Optional: `save_brand` + pass `brand` so every shot carries the same visual style; pass `anchorImage` (public URL) to fix the hero look.
4. Poll with `get_campaign` (jobId). Takes 3-10 min — tell the user before starting.
Engines: seedance-2.6 (115cr/s, best consistency) | kling (47cr/s, 4K) | economy (42cr/s, Seedance Flash) | kling-flash (29cr/s, cheapest). Real quote for 4 shots x 4s: flagship $18.86 / kling $7.98 / economy $7.18 / flash $5.10 (flags +40cr +6cr anchor). Always use estimate_generation — never quote from memory.
---

**Official reference**: film engines compared with real prices — https://reelfinery.com/models/
