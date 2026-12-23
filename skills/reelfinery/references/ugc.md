# Scene 6 — UGC ad (LIVE via film flow)

## Trigger
"UGC ad", "creator-style vertical ad", "testimonial", "unboxing", "problem-solution ad", "hook test for TikTok".

## The craft — what makes UGC convert
UGC ads are NOT polished films. They convert because they feel like a real person talking:
- **First person, spoken, imperfect.** "I've tried five serums — this one finally stopped the flaking" beats "Advanced dermal technology".
- **Hook wins in 0–3s.** State the payoff or the shock in the first line; the viewer decides before your brand name appears.
- **One promise only.** A UGC ad selling "hydrates + firms + brightens" sells nothing. Pick the one the user cares about.
- **Mute-proof.** Most viewers watch muted: the burned-in captions ARE the ad. Keep each line ≤18 words so it fits one screen.

## Do this
1. Ask: product, the single promise, target viewer, and whether a real presenter face is needed.
2. Write a UGC script in first person using the 5-beat structure (hook → problem → demo → payoff → CTA). Show it. Wait for approval.
3. Use the `film.md` approval gates. Quote cost before generating.
4. Call `create_video_job` with `script.scenes`, `tone` set to conversational, `aspect` 9:16.

## Worked example — 30s serum UGC (copy this pattern)
User says: "Make a UGC ad for my vitamin-C serum, TikTok, 30 seconds, dull skin is the pain point."
Promise chosen: visible glow in 7 days. Target: women 25–40 who've tried and quit other serums.

Write and show this script (free), then wait for approval:
```json
{ "scenes": [
  { "text": "I tried five vitamin C serums. Five. This one finally made me glow.",
    "visual": { "desc": "Creator at bathroom counter, holding serum up, unimpressed face turning to a small smile" } },
  { "text": "Dull skin was my whole personality. Two weeks of this — look.",
    "visual": { "desc": "Close-up of cheek in natural window light, subtle before/after energy" } },
  { "text": "It's two drops, morning and night. That's the whole routine.",
    "visual": { "desc": "Dropper pressing onto fingertips, product label clearly visible, steady hands" } },
  { "text": "Seven days. Real glow, no filter. The link's in my bio.",
    "visual": { "desc": "Creator smiling to camera, serum held beside face, warm light" } }
] }
```
Then quote and run the staged flow: draft 10cr to preview, finish 50cr for the clean 720p, or 340cr for every shot in real AI video when quality matters. Never generate before the user says yes.

## Quality checklist — before you call it done
- [ ] Hook lands in the first line (payoff or shock, ≤18 words).
- [ ] Every line sounds like speech — read them aloud; rewrite anything that sounds like ad copy.
- [ ] One product, one promise; no invented claims ("clinically proven" only if the user said so).
- [ ] Captions are burned in (default) and short enough to read on mute.
- [ ] 9:16 aspect for TikTok/Reels/Shorts.
- [ ] Product label visuals match the real product — no invented markings.

## Adding a presenter
If the user wants an on-screen talking presenter, use `create_avatar` (consent gate required) with a photo + voice track, then offer the film flow. Default UGC ads are presenter-free (product shots, text, voiceover) unless they ask otherwise.
---

**Official reference**: UGC ad use cases — https://reelfinery.com/use-cases/
