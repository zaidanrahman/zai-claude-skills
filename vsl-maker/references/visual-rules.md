# Visual rules (Stages 4–5)

These are enforced by `scripts/check_layout.py`. If a rule here and the checker disagree, fix the checker.

## 1. Global safe zone: universal, and it overrides everything
- **Horizontal (1920×1080):** 5% on every side, so the content area is x 96–1824, y 54–1026.
- **Vertical (1080×1920):** 5%, but never less than the platform UI zones: top 220, bottom 440, left 60, right 140. That gives x 60–940, y 220–1480.
- The user can change the % (`safeZonePct`). The rule still overrides every per-scene or per-panel setting: a panel can never extend content past it.
- Only `bleed` elements (background footage, full-frame images, the ghost word) may go past it. Text, cards, logos, prices, buttons and focal subjects never may.

## 2. Split frames: every panel is its own frame
- A split (left/right, top/bottom, grid) is a list of panels. Each panel is clipped to the global safe area, then gets **its own margin** on top (`panelMarginPct`, default 4% of the panel's size).
- A single full-frame panel has no extra margin; the safe zone already is its margin.
- Each panel is balanced on its own (rule 3), and elements belong to exactly one panel.

## 3. Balance: horizontal AND vertical
- For each panel at each moment, the visual-weight centroid (box area × `weight`) must sit within **±12%** of the panel's content-box centre, on both axes.
- Weights: a focal subject or face 2, a card or image 1, a caption 1, a small label 0.5, decoration 0 (ignored).
- Intentional asymmetry (e.g. rule-of-thirds A-roll with text on the empty side) has to be *balanced by a counterweight*. If it truly can't be, set `intentionalAsymmetry: true` with a one-line reason. That turns the error into a warning, and the reason goes in the production notes.

## 4. No collisions
- No two non-bleed elements on screen at the same time may intersect, unless one lists the other in `allowOverlap` (e.g. a price tag pinned onto a card).
- **A caption never covers a focal box** (face, product, the number being spoken).
- Leave breathing room: at least about 2% of the frame height between neighbouring elements. Nothing should touch.

## 5. Text
- Minimum size at 1080p horizontal: 44 px for captions and 30 px for other text. Vertical 1080×1920: 60 px and 40 px.
- At most 2 lines per text box. Chunks of 1–4 words. No widows (a single word alone on the last line).
- Text over footage needs a plate (`plate: true`) or a calm area of the image. Check contrast at least 4.5:1 with the antislop contrast tool when it's available.
- The caption system mixes a sans with a serif italic: emphasis words are serif italic in the accent colour.

## 6. Look (from the benchmark VSL)
- Two worlds:
  - **A-roll**: the host, a slow punch-in of 1.00 to 1.06 per shot, and a blur transition between phrases.
  - **B-roll**: black or off-white canvases, a giant faded **ghost word** behind (`ghost`), proof as cards with drop shadow and a rise or tilt entrance, cursors clicking real UI.
- **Master-director** bans "floating UI cards with no world around them". In a VSL, proof cards are allowed but always **inside a composed scene**: ghost word, panel, grid or diagram behind them, never a card alone on flat black.
- Also from master-director:
  - No spins, flips, glitch effects or random particles.
  - At most one whip.
  - No shot under 0.8 s. Moves are eased.
  - Exposure balanced, with no clipped highlights.
  - Faces are never brighter than the background.
- Real photos of places, objects or events come from Wikimedia Commons (PD / CC0 / CC BY only), with credits logged. Never show photos of public figures or minors. Crop out brand logos the user doesn't own.

## 7. Pacing targets (benchmark; adjust to the audio style)
- Claims section: about 1 visual change per second; hard cuts every 2–3 s on average.
- Trust beats (guarantee, takeaway, price): one calm take of 10–15 s, with no hard cuts.
- Captions cover every spoken word. Gaps of more than 1 s without a caption fail QA.

## 8. Asset routing per beat
| Beat | With footage | With screenshots only | With nothing |
|---|---|---|---|
| Hook | host to camera, or an AI clip montage | product UI montage plus kinetic type | kinetic type plus diagram, or a generated clip (quote first) |
| Then vs now | split panel: before / after | before/after cards | two animated panels |
| Pillars | host plus a proof card in the other panel | card stack with cursor | an icon or diagram per pillar, a mockup UI |
| Proof | screenshots, testimonials (with permission) | same | **don't invent; drop the claim** |
| Guarantee / price | one long host take | price card on a ghost "7 day" | price card plus a coins / shield illustration |
| CTA | host plus button mockup | button mockup plus cursor | button mockup plus cursor |
