# Scene 5b — Product ad from a product photo (LIVE via film flow)

## Trigger
"ad for my product", "turn this product photo into an ad", "product video ad", "launch ad with my bottle/jar/box".

## The craft — what makes a product ad work
- **The product must look like THE product.** Every shot derives from the user's real photo — same silhouette, label, cap, colors. Never let the AI invent packaging details.
- **Structure sells: hook → product reveal → one real use → packshot + CTA.** 3–5 shots for 15–30s.
- **One claim, the user's own.** Reuse only claims the user stated. Invented performance claims are banned.
- **Still-cam is usually enough.** Ken Burns motion on still product shots converts as well as full motion for most products; spend real-video budget on the one shot that moves (hands using it, pour, unbox).

## Do this — the full recipe
1. **Get the product photo into the pipeline.** Local file → call `upload_asset` first (free) to get a public HTTPS URL. No photo? Offer `generate_image` (Seedream 7cr cheapest) — but say plainly it won't match their real packaging.
2. **Optional stills first**: `product_photoshoot` (12cr/run) turns one photo into e-commerce-ready studio shots — worth offering if they also need listing images.
3. **Write the script (free)** — 3–5 scenes, ≤18 words each, from the structure above. Show it. Wait for approval.
4. **Quote the exact cost** with `estimate_generation`, then run staged: draft 10cr preview → finish 50cr clean 720p → 340cr if they want every shot in real AI video.
5. **Iterate surgically**: one line wrong → `stage="edit"` re-voice (5cr); one shot wrong → re-draw that frame (3cr); wrong music → free swap. Never rebuild the whole film for one detail.

## Worked example — 15s insulated bottle ad (copy this pattern)
User says: "Here's my bottle photo [uploads], make a 15-second Instagram ad."
Promise chosen from their words: "keeps drinks cold for 24 hours". CTA: "Link in bio".

Script to show (free):
```json
{ "scenes": [
  { "text": "Ice at 6am. Still ice at 6pm.",
    "visual": { "desc": "Matte-black bottle on sunlit kitchen counter, condensation beads, label facing camera exactly as the photo" } },
  { "text": "The matte-black bottle that outlasts your whole workday.",
    "visual": { "desc": "Slow push-in on the bottle beside a laptop, same label geometry, warm afternoon light" } },
  { "text": "One lid, zero leaks, tossed in any bag.",
    "visual": { "desc": "Bottle dropped into a canvas tote, cap sealed, no spills" } },
  { "text": "24 hours cold. Link in bio.",
    "visual": { "desc": "Packshot: bottle centered, label crisp, soft shadow, clean backdrop" } }
] }
```
Then: quote via `estimate_generation`, get the yes, run staged. The pipeline anchors later shots to the first product shot automatically — that's what keeps the label honest across the film.

## Quality checklist — before you call it done
- [ ] Label/cap/colors in every shot match the user's real photo — no invented markings, no wrong cap.
- [ ] First shot is the hook; the payoff claim appears within 5 seconds.
- [ ] Packshot with CTA is the final frame.
- [ ] Claims are the user's own words, not invented.
- [ ] Aspect matches destination (9:16 Reels / 1:1 feed / 16:9 YouTube).
- [ ] Total credits quoted before generating, and nothing regenerated wholesale for a one-detail fix.
---

**Official reference**: film engines compared with real prices — https://reelfinery.com/models/
