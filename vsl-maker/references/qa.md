# QA gates

## Pre-render (GATE 5): every item must pass before a full render
1. `python3 scripts/check_layout.py public/scenes.json`: 0 errors. Warnings are fixed or explained (intentional asymmetry with a reason). It covers:
   - safe zone
   - panel margins
   - balance (x and y)
   - overlap, and captions on focal boxes
   - font size, text fit, widows
   - shot length and gaps
2. `python3 scripts/check_sync.py public/scenes.json public/words.json`: 0 errors. It covers:
   - every caption is spoken in its window
   - numbers on screen match the speech
   - no uncaptioned speech longer than 1 s
   - headlines relate to what is being said
3. **Debug stills.** Render `--props='{"debug":true}'` stills at the midpoint of every scene, plus every 0.5 s through the hook and the CTA. Build contact sheets (vsl-breakdown `frames.sh`, or `ffmpeg … tile=5x5`) and **look at every one**. Check for:
   - things touching or nearly touching
   - an element that looks unnatural or out of place (wrong scale, odd crop, stretched image, an awkward face crop)
   - text on a busy background with no plate
   - clipped highlights, or a face brighter than the background
   - a visual that doesn't show what the line says (rule zero: animate what is said)
4. **Claim ledger:** every on-screen number, testimonial and logo has a source and permission. No celebrity likeness, no third-party brand logo used as an endorsement.
5. **Audio:**
   - the VO matches the approved script word for word (transcribe and diff)
   - no mispronounced brand or English words
   - the music bed sits 4–6 dB under the VO between words and ducks at `duckFrom`
   - SFX don't mask words

## Post-render (GATE 6)
- Run the **vsl-breakdown** pipeline on the rendered MP4 (`frames.sh` + `stats.py`) and compare to targets:
  | Measure | Target |
  |---|---|
  | Loudness | −14 LUFS ±1, LRA ≤ 6 |
  | Hard cuts | avg 2–3 s in the claims section; one 10–15 s take for the trust beats |
  | Price first spoken | 85–90% of runtime |
  | Max caption gap | ≤ 1 s |
- Look at the final contact sheets once more: an overlap can come from animation timing that the static check didn't see.
- Report the numbers to the user together with the video.

## Deliverables
- The master MP4.
- An SRT generated from `words.json` and the caption chunks.
- A thumbnail or first-frame PNG.
- Optionally, a 9:16 cut-down. Re-run every check for the new orientation, since the safe zones differ.
- The production notes: script, claim ledger, credits (photos, music, voice).
