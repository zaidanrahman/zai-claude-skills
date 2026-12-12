# PRODUCTION.md v2 — "Pizza Termahal di Dunia"
**Channel:** @alphacuan · **Format:** 9:16, 1080×1920, 30 fps · **Est. length:** ~45 s (locked to VO word timestamps at build)
**Pipeline:** master-director · **Status:** Stage 7. Waiting for approval. No code yet.

Look: flat 2D outlined world with outline weight by importance, stickman cast drawn in code.
Script: used **exactly as written**. Every word is spoken and captioned unchanged. On-screen numbers match the script.

---

## 1. Script breakdown

| # | Exact line | ~Time | Must be shown | Emotion | Focal point | Cue word |
|---|---|---|---|---|---|---|
| 1 | Pizza termahal di dunia, dan kamu yang terima bayarannya. | 0.0–3.0 | Pizza (as a treasure), "kamu" | Intrigue | Pizza box → Kamu | dunia / kamu |
| 2 | Mei 2010. Seorang programmer di Florida, Laszlo Hanyecz, nawarin 10.000 bitcoin buat dua pizza. | 3.0–8.5 | Date, a programmer, Florida, Laszlo, 10.000 BTC, two pizzas | Absurd | Date → Laszlo → "10.000" | 2010 / Laszlo / 10.000 |
| 3 | Kamu umur 19 tahun, dan kamu bilang oke. | 8.5–11.3 | Kamu, 19, saying ok | Casual | Kamu → "oke" | 19 / oke |
| 4 | Kamu telepon Papa John's, dan pizzanya dikirim ke rumah dia. | 11.3–14.6 | Phone call, Papa John's, delivery to his house | Mundane | Phone → pizza boxes | telepon / dikirim |
| 5 | Tagihannya 25 dolar. Bitcoin yang kamu terima waktu itu bernilai sekitar 41 dolar. | 14.6–19.6 | $25 bill, BTC received, $41 | "Small win" | "$25" → coin pile "$41" | 25 / 41 |
| 6 | Follow Alpha Cuan dulu, karena bitcoin itu nggak lama kamu pegang. | 19.6–23.2 | Follow Alpha Cuan, coins in hand not for long | Tease | Follow button → coins slipping | Follow / pegang |
| 7 | Kamu cairkan buat jalan-jalan. | 23.2–25.0 | Cashing out, travelling | Carefree | Kamu + coin trail | jalan-jalan |
| 8 | Tahun 2018, 10.000 bitcoin itu bernilai sekitar 83 juta dolar. | 25.0–29.5 | 2018, the 10.000 BTC, $83 juta | Unease | "2018" → Stack + "$83 juta" | 2018 / 83 juta |
| 9 | Mei 2025, waktu bitcoin lagi cetak rekor harga, nilainya sekitar 1,1 miliar dolar. | 29.5–35.0 | May 2025, record high, $1,1 miliar | Awe | Stack peak → "$1,1 miliar" | rekor / 1,1 miliar |
| 10 | Per 8 Desember 2026, sekitar 463 juta dolar. | 35.0–38.8 | Date, $463 juta (a drop) | Whiplash | Stack dropping + "$463 juta" | 463 juta |
| 11 | Laszlo bilang dia nggak nyesel. | 38.8–40.8 | Laszlo, no regret | Calm | Laszlo | nggak nyesel |
| 12 | Sementara kamu menyesal nggak nyimpan bitcoin itu. | 40.8–43.8 | Kamu, regret, the bitcoin he didn't keep | Bittersweet | Kamu | menyesal |
| 13 | Itu sebabnya ini disebut | 43.8–45.4 | The pizza "ini", the plaque | Loop tension | Plaque | disebut → loops to line 1 |

---

## 2. World: "Value has mass"
- **3 concepts:** A, a neon crypto world (killed: generic). **B, value has mass (picked).** C, a courtroom of regret (killed: it turns the whole film into a trial, while the script only asks for regret in one line).
- **Why B:** the script is the same coins changing value over 16 years. In this world, bitcoin is one pile of gold coins, "the Stack," whose physical size always equals its dollar value. A palm-sized pile for $41, a house for $83 juta, a tower over a city for $1,1 miliar, and less than half of that for $463 juta.
- **Frame:** the film opens and closes in a museum where the pizza box is displayed like a treasure, so line 13 loops into line 1.
- **Places:** a museum vault, a 2010 California student room, a Jacksonville house at night, a desert highway, a city used as a scale ruler, Laszlo's kitchen today.
- **Forbidden:** real logos (Papa John's appears as a plain text label only), neon, rockets, "to the moon" imagery, real likenesses.

## 3. Palette: "Midnight Kraft" (new; first entry in PAST_WORLDS.md)
| Role | Hex |
|---|---|
| Background night | `#1E2340` |
| Midground slate | `#3B4266` |
| Shadow | `#141729` |
| Light / paper | `#F2E8D5` |
| Kraft (boxes, wood, desert) | `#C8A575` |
| Ink (outlines) | `#0F1120` (on light areas), `#E9E1CF` (thin background lines on dark areas) |
| Kamu's hoodie | `#3F7F7A` muted teal |
| Laszlo's tee | `#B89B4A` muted mustard |
| Pizza (when not focal) | `#B5523B` |
| **Focal accent** | **`#FF9F1C` bitcoin orange**, only on the current focal point |

**Lighting per scene:** museum = one cold top spotlight · dorm = blue night + CRT glow (warm desk lamp switches on in Scene 4) · Jacksonville = warm porch light in a cold night · highway = bright midday · city = overcast 2018 → golden rim 2025 → cold dusk 2026 · Laszlo's kitchen = soft warm morning.

## 4. Cast (stickmen, SVG rig)
| Character | Role / costume | Hair (decorative lines) | Expressions | Poses |
|---|---|---|---|---|
| **KAMU** | 19-year-old student, 2010. Zip hoodie (teal), jeans, chunky sneakers. Scene 5 adds sunglasses + a backpack. | 3 short wavy strokes swept right + 1 small curl at the front | neutral, grin, wide-eyed O, flat-mouth slump | typing, clicking, phone to ear, presenting (4th wall), open palm, driving with arm out, looking up, slumped standing |
| **LASZLO** | Programmer in Florida. Rectangle glasses, plain tee (mustard), shorts. Same costume today. | 2 long arcs + 1 spiky tuft on the crown | calm smile, chewing, shrug smile | at the door, holding pizza boxes, eating a slice, shrugging |
| **DRIVER** | Delivery. Cap with a blank badge, polo. | 2 strokes poking out under the cap | neutral | carrying two boxes, handing over |
| **THE STACK** | Bitcoin as one pile of gold coins (accent when focal) | — | — | twinkles small, leaks, grows with a rumble, towers, drops and cracks |

Real people are drawn only as role stickmen, never as likenesses.

---

## 5. Scenes and shot list
Outline tiers: **T1** = focal (7–9 px), T2 = secondary (4–5 px), T3 = background (1.5–2.5 px).

### Scene 1: Museum vault (present) · light: cold top spotlight, dark falloff · lines 1
| Shot | Words | Size | Angle | Move | Focal (T1 + accent) | Action | Why |
|---|---|---|---|---|---|---|---|
| 1A | "Pizza termahal di dunia," | ECU → WS | Eye level | **Pull-back reveal** from the plaque to the vitrine in a dark hall | Pizza box in the vitrine | Spotlight clicks on | Reveal; also matches the last shot (13) so the loop is seamless |
| 1B | "dan kamu yang terima bayarannya." | MS | Eye level | **Rack focus** from box to Kamu, who stands beside the vitrine | Kamu | Kamu turns his head to camera on "kamu" | Introduce character + direct address |
**→ Transition:** the vitrine's glass glare wipes the frame → dip to dorm blue.

### Scene 2: Kamu's dorm, California, night, May 2010 · light: blue night, CRT glow on Kamu's face · lines 2–4a
| Shot | Words | Size | Angle | Move | Focal | Action | Why |
|---|---|---|---|---|---|---|---|
| 2A | "Mei 2010." | Insert | Straight on | Static | Wall calendar "MEI 2010" | Page flips | Establish time |
| 2B | "Seorang programmer di Florida, Laszlo Hanyecz," | POV on the CRT | Straight on | Slow drift | Forum post: Laszlo stickman avatar + "Florida" tag + name | Post loads line by line | Screen / reading |
| 2C | "nawarin 10.000 bitcoin buat dua pizza." | ECU on the post | Straight on | **Snap zoom** on "10.000" | "10.000 BTC = 🍕🍕" in the post | Two pizza icons pop in | Humor / absurdity + a number |
| 2D | "Kamu umur 19 tahun," | MS | Eye level, side-on | **Dolly in** | Kamu + small "19" tag | Kamu leans toward the screen | Introduce character |
| 2E | "dan kamu bilang oke." | OTS | Eye level | Slow push-in | Reply button "oke" | Kamu clicks; grin | Decision |
| 2F | "Kamu telepon Papa John's," | MCU | Eye level | Static, slight drift | Flip phone with label "Papa John's" | Phone to ear | Action on a key object |
**→ Transition:** match cut on shape: the phone's antenna line becomes the porch pillar of Laszlo's house.

### Scene 3: Laszlo's house, Jacksonville, night · light: warm porch lamp in a cold night, light haze · lines 4b–5a
| Shot | Words | Size | Angle | Move | Focal | Action | Why |
|---|---|---|---|---|---|---|---|
| 3A | "dan pizzanya dikirim ke rumah dia." | WS | Eye level, side-on | **Tracking** with the driver walking to the door | The two pizza boxes | Driver carries the boxes, Laszlo opens the door | Travel / movement |
| 3B | "Tagihannya 25 dolar." | Insert | Straight on | Static | Receipt "$25" | Receipt handed over | A number |
**→ Transition:** dip to warm amber → back in the dorm.

### Scene 4: Kamu's dorm, same night, later · light: desk lamp now on (warmer), CRT · lines 5b–6
| Shot | Words | Size | Angle | Move | Focal | Action | Why |
|---|---|---|---|---|---|---|---|
| 4A | "Bitcoin yang kamu terima waktu itu bernilai sekitar 41 dolar." | MS → CU | **High angle** | Slow push down to the desk | Tiny coin pile + "$41" tag | "+10.000 BTC" appears on the CRT; coins trickle out of the screen into a small pile | Smallness: it's worth little |
| 4B | "Follow Alpha Cuan dulu," | MCU, centered | Eye level | Static, **snap zoom** at the end | "Follow @alphacuan" button (the only thing in accent) | Kamu turns to camera and holds up the phone | Direct address / humor beat |
| 4C | "karena bitcoin itu nggak lama kamu pegang." | CU on hand | Slightly high | **Tilt down** following falling coins | Coins slipping between fingers | Fingers open | Something falling |
**→ Transition:** the falling coins carry over into the next frame as sparks out of a car window (match on motion).

### Scene 5: Desert highway, midday · light: bright, warm-neutral, heat shimmer · line 7
| Shot | Words | Size | Angle | Move | Focal | Action | Why |
|---|---|---|---|---|---|---|---|
| 5A | "Kamu cairkan buat jalan-jalan." | WS | Side-on | **Tracking** alongside the car | Kamu in the car + the coin trail | Arm out the window, sunglasses, backpack on the back seat; coins trail behind and pop into gas/motel/burger icons | Travel |
**→ Transition:** the last coin in the trail flies up and becomes the "2018" billboard light (match cut on the dot).

### Scene 6: City as a scale ruler · light: 2018 overcast → 2025 golden rim → 2026 cold dusk · lines 8–10
Kamu stays a tiny figure at the bottom of the frame (T2) so the Stack can be read against a person and the buildings.
| Shot | Words | Size | Angle | Move | Focal | Action | Why |
|---|---|---|---|---|---|---|---|
| 6A | "Tahun 2018," | EWS | Eye level | **Locked** | Billboard "2018" | Light changes to overcast | Time passing |
| 6B | "10.000 bitcoin itu bernilai sekitar 83 juta dolar." | LS | **Low angle** | **Crane up** following growth | Stack (house-sized) + "$83 juta" | Stack grows with a rumble; counter rolls | Scale |
| 6C | "Mei 2025, waktu bitcoin lagi cetak rekor harga," | EWS | Low angle | **Tilt up** to the peak | Stack peak with a "REKOR" flag | Stack towers above the skyline; light goes golden | Power / scale |
| 6D | "nilainya sekitar 1,1 miliar dolar." | MCU on Kamu, number behind | Low angle | **Dolly zoom**: Kamu stays, "$1,1 miliar" stretches huge behind him | "$1,1 miliar" | Kamu looks up, mouth open | Shock |
| 6E | "Per 8 Desember 2026, sekitar 463 juta dolar." | WS | Slightly high | **Tilt down** following the drop; one subtle impact | Stack + "$463 juta" | Stack drops to under half, cracks, dust; light turns cold dusk | Dropping value |
**→ Transition:** dip through the dust cloud to warm morning.

### Scene 7: Laszlo's kitchen, today · light: soft warm morning (hope / calm) · line 11
| Shot | Words | Size | Angle | Move | Focal | Action | Why |
|---|---|---|---|---|---|---|---|
| 7A | "Laszlo bilang dia nggak nyesel." | MS | Eye level, symmetrical | Static | Laszlo | Takes a bite of pizza, shrugs and smiles | Calm / humor |
**→ Transition:** match cut: the pizza slice in Laszlo's hand becomes the pizza box in the vitrine.

### Scene 8: Museum vault (present) · light: single top light, heavy falloff (regret) · lines 12–13
| Shot | Words | Size | Angle | Move | Focal | Action | Why |
|---|---|---|---|---|---|---|---|
| 8A | "Sementara kamu menyesal nggak nyimpan bitcoin itu." | WS | **High angle** | Slow push | Kamu | Kamu stands slumped in front of the vitrine | Regret / smallness |
| 8B | "Itu sebabnya ini disebut" | CU → ECU | Eye level | Slow push-in, **rack focus** from Kamu to the plaque | Plaque (text still dark) | Hard cut on "disebut" → shot 1A, where the plaque lights up as line 1 says "Pizza termahal di dunia" | Loop |

**Transition count:** 1 snap zoom (2C), 1 snap zoom (4B), 0 whip pans, 0 spins. No shot under 0.8 s.

---

## 6. Sound
| Scene | Ambient | SFX on action |
|---|---|---|
| 1 / 8 Museum | Low room tone | Spotlight click (1A), clock tick before "disebut" (8B) |
| 2 / 4 Dorm | CRT hum, crickets outside | Calendar flip, forum ping, keyboard, mouse click on "oke", flip-phone beeps, coin trickle from the screen (must sound small), coins slipping |
| 3 Jacksonville | Night insects, distant car | Footsteps, doorbell, door, receipt rustle |
| 5 Highway | Engine, wind | Coin tinkles fading behind the car |
| 6 City | Wind; grows denser | Rising rumble (6B–6C), stone crack + dust hiss on the drop (6E) |
| 7 Kitchen | Morning birds | Crunchy bite |
**Music:** the approved Alpha Cuan track, ducked under the voice. It builds through 6B–6C, cuts to silence on "1,1 miliar" (6D) for half a second, returns thinner after the drop, and ends open for the loop.

## 7. Atmosphere & VFX
| Where | Effect | Reason |
|---|---|---|
| Museum | Dust motes in the spotlight, vignette | It's history now |
| Dorm | CRT glow on Kamu's face, faint scanlines on the screen only | 2010, late night |
| Jacksonville | Light haze around the porch lamp | Warm house in a cold night |
| Highway | Heat shimmer | Midday road trip |
| City | Haze around the Stack that grows with it; dust burst on the drop | Bigger = heavier; the drop is physical |
| All | Subtle paper grain | Holds the flat 2D look together |

## 8. Safe zones & captions
- Focal points stay inside x 60–940, y 220–1480. Big numbers sit around y 400–1100.
- Captions: the exact script text, placed just above the bottom 440 px band, never covering a focal point (when a focal point is low, as in 4C or 5A, the camera frames it higher).

## 9. Notes
- The script is used exactly as written, including "463 juta" and line 12. The fact notes from v1 are not repeated here.
- This replaces the earlier semi-oil-painting look for these videos with the outlined flat 2D look.

## Waiting on you
1. Approve or change the world, palette, cast, and any shot.
2. Tell me where your Remotion project is on your computer, or say the word and I'll set up a new studio project.
