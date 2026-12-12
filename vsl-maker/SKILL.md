---
name: vsl-maker
description: Produce a working VSL (video sales letter) end to end, from the user's footage or screenshots, or fully animated in Remotion/HyperFrames when there is none. ElevenLabs voice, master-director script rules, balanced layouts with a universal safe zone, and automatic pre-render QA. Use for "bikin VSL", sales video, offer video, or turning a VSL breakdown into a real video.
---

# VSL maker

Turn an offer into a finished VSL. The structure, pacing and sound targets come from the benchmark breakdown in `references/benchmark-ai-video-bootcamp.md`, which was produced by the **vsl-breakdown** skill. Run the stages in order and **stop at every GATE** until the user approves. Talk to the user in their language (usually casual Indonesian).

## Stage 0: Check ElevenLabs first
Load the ElevenLabs tools (ToolSearch `+ElevenLabs`) and call `account_get_usage`.
- **Connected:** tell the user the tier and the characters left, then continue.
- **Not connected:** ask the user to connect it (SearchMcpRegistry ["elevenlabs"], then SuggestConnectors). Don't make audio any other way unless they explicitly ask. Script and visual planning can go ahead meanwhile.

## Stage 1: Intake (see `references/intake.md`)
1. Ask about the format: **horizontal or vertical** (or both), length, what footage exists, and the language.
2. The offer: product, value points (or a source URL/doc to pull them from), price, guarantee, **CTA**, proof, brand. If a source is given, read it and propose the pillars back to the user.
3. Collect the assets into `<project>/public/` and list them: footage, screenshots, testimonials, logos. Each one is tagged with the claim it proves.

## Stage 2: Script. GATE 2
Apply the **master-director** Stage S rules (read that skill's SKILL.md) plus the VSL overrides and beat map in `references/script-rules.md`. The output is the narration table, word count and duration, price position, claim ledger, and F-list with sources. After approval the script is locked (rule zero).

## Stage 3: Audio style, then voice-over. GATE 3
1. **Ask about the audio style before generating anything**, using the preset menu in `references/intake.md`:
   - social media, explainer, narasi, direct-response or premium
   - speed, gender and age
   - language
   - the user's cloned voice if they have one
   - music and SFX
2. Search voices (`creative_list_voices`, always with `languages`) and propose 3. Estimate the characters against the remaining credits.
3. Generate the VO from the locked script: `creative_create_flow` first, then `creative_generate_speech` on that flow. One take; never call it twice to retry.
   - Brand or English words that get mispronounced may be respelled **in the TTS input only**. Captions keep the script spelling. Log every respelling.
4. Get the word timestamps:
   - Use the alignment if the result has it.
   - Otherwise run `creative_transcribe_audio` on the VO node, or local faster-whisper (see vsl-breakdown `transcribe.py`).
   - Then `python3 scripts/to_words.py <in> public/words.json`.
5. Music bed and SFX: ElevenLabs music / sound-effect generation in the same flow, or the user's own library.
6. Download the files into `public/audio/`. If the cloud shell can't reach the host, go through the user's browser or Mac.
7. The user listens to the VO and approves it. Any fix is a line-level regeneration, never a new full take.

## Stage 4: Scene plan. GATE 4
1. Build `public/scenes.json` (schema in `references/scenes-schema.md`).
   - One scene per line or beat, with timings taken from `words.json`.
   - Route assets per beat using the table in `references/visual-rules.md` §8.
   - No footage at all means a fully animated VSL: kinetic type, ghost words, diagrams, mockup UI, price and button cards. Generated video clips only with a price quote and the user's yes.
2. Lay out every element against the visual rules:
   - the **global safe zone overrides everything**
   - **split panels each have their own margin and balance**
   - balance on **both axes**
   - no collisions
   - captions never cover a focal box
3. Show the user the scene list (time, beat, panels, the visual for each line) plus 4–6 debug stills. Wait for approval.

## Stage 5: Build and pre-render QA. GATE 5
1. Copy `template/` into the project folder and this skill's `scripts/` into `<project>/scripts/`, then `npm install`.
   - HyperFrames is the alternative engine for vertical cut-downs (hyperframe-pro skill).
   - Remotion is the default for horizontal and long-form, because it reads `scenes.json` directly.
2. Run both checkers until they are clean (`npm run check`, or the two scripts directly). Fix the layout, not the checker, unless the rule itself is wrong.
3. Render the debug stills and **look at every contact sheet** (`references/qa.md` §3). Look for:
   - near-touching elements
   - anything that looks unnatural
   - a visual that doesn't match the line
   - text over busy backgrounds
   - exposure problems
4. Only after a clean pass: tell the user what you checked, then do the full render (`npx remotion render src/index.ts VSL out/vsl.mp4`; pass `--browser-executable` if Chrome isn't bundled).

## Stage 6: Post-render QA and delivery. GATE 6
1. Run vsl-breakdown `frames.sh` + `stats.py` on the MP4 and compare with the targets in `references/qa.md`. Fix anything that misses its target.
2. Deliver:
   - the MP4
   - the SRT
   - a thumbnail
   - the production notes: script, claim ledger, credits
3. Several files for the user's computer go out as **one zip**. Save into the user's folder when one is connected.

## Never
- Invent proof: testimonials, numbers, results, logos or rankings.
- Use celebrity likenesses or third-party brand logos as an implied endorsement.
- Change the locked script.
- Fake urgency (a countdown with no real deadline).
- Spend ElevenLabs or video credits without the estimate and the user's go-ahead.

## Files
- `references/intake.md`: intake cards, audio style presets, credit check.
- `references/script-rules.md`: master-director rules kept, VSL overrides, beat map.
- `references/visual-rules.md`: safe zone, panels, balance, collisions, text, look, pacing, asset routing.
- `references/scenes-schema.md`: the one data file that both the checkers and the render read.
- `references/qa.md`: pre- and post-render gates, deliverables.
- `references/benchmark-ai-video-bootcamp.md`: the measured benchmark VSL.
- `scripts/check_layout.py`, `scripts/check_sync.py`, `scripts/to_words.py`
- `template/`: Remotion project (data-driven; includes a debug overlay that draws the safe zone, panel boxes and element boxes).
- `examples/`: a passing and a failing `scenes.json`, and sample words.
