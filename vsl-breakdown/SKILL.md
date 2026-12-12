---
name: vsl-breakdown
description: "Watch and break down a VSL, ad or short-form video frame by frame, locally: script structure, visual direction, pacing, sound design and execution, with real measurements. Use when asked to analyze, reverse-engineer or critique a video, or to write a VSL modeled on one."
---

# VSL breakdown

Analyse a video the way a director and a direct-response copywriter would, using measured numbers rather than impressions. A worked example (AI Video Bootcamp, 3:06 Skool VSL) is in `references/ai-video-bootcamp/`. Read its `breakdown.md` first: it shows the output format and the level of detail to match.

## 1. Get the file

- If the video is on a page (Skool, Loom, Wistia, YouTube), find the player first. Embedded players often hide in iframes or in `__NEXT_DATA__` JSON.
- Download through the user's browser when the cloud workspace can't reach the host. Loom: `POST /api/campaigns/sessions/<id>/transcoded-url` from a loom.com tab returns a direct MP4 URL; fetch it as a blob and trigger a download.
- Name the file `<Product> VSL.mp4`.

## 2. Run the pipeline locally

Work where the file is (the user's Mac via device_bash when it is in a connected folder). Put the outputs in `<video folder>/<Name>_analysis/`.

1. `bash scripts/frames.sh "<video>" <out>` produces:
   - Per-frame scene-change scores and brightness for **every** frame.
   - Contact sheets every 0.5 s with timestamps.
   - 16 kHz and 48 kHz WAVs.
   - EBU R128 loudness.
   - Side-channel spectrograms.
2. `HF_HUB_OFFLINE=1 python3 scripts/transcribe.py <out>/audio16k.wav <out> <model>` writes a transcript with word timestamps.
   - If Hugging Face is blocked, use a local model folder. On this Mac a faster-whisper small snapshot sits in `~/.cache/huggingface/hub/models--Systran--faster-whisper-small/snapshots/<hash>/`, and openai-whisper `.pt` files are in `~/.cache/whisper`. Ask for read-only access.
   - `pip install faster-whisper` first.
3. `python3 scripts/stats.py <out>` reports:
   - Shots: count, average, median and longest; cuts per 10 s.
   - Brightness.
   - Words per minute and pause gaps.
   - Music-bed level over time (the level between words).
   - Low-end whoosh/impact swells, and how many land on hard cuts.

## 3. Look at the frames yourself

- Stage every contact sheet into the container and Read all of them. Don't sample: each one covers 12.5 s.
- For key moments (the hook, reveals, price, CTA), extract full-res stills with `ffmpeg -ss <t> -i <video> -frames:v 1`.
- Read the side spectrograms. Bright plumes from 25 to 400 Hz are transition SFX, and a steady band from 300 to 1500 Hz is the music bed.
- Note anything the numbers miss, such as:
  - Animated transitions (scene detection undercounts these).
  - How the captions are built.
  - Stretches with no captions.
  - On-screen claims and corrections.
  - Logos and celebrity likenesses.

## 4. Write the breakdown

Use the same sections as the reference. Every claim needs a timestamp or a number.

1. **Script structure**: a table of time, beat and what it does. Include total words, wpm and when the price first appears (as a % of runtime).
2. **Visual direction**: the A-roll world, the B-roll world, the caption system, what proof is shown on screen, and the signature move.
3. **Pacing**: cut stats, the densest and slowest stretches, and why they fall where they do.
4. **Sound design**: voice processing, LUFS/LRA, music-bed behaviour (ducking), and sweetener density. Label estimates as estimates.
5. **What works**
6. **Weak spots and risks**: legal/ad-policy (brands, celebrities), unclear prices, unsupported claims, inconsistencies.
7. **Reusable formula**: numbered steps someone can copy.

Be honest about coverage. Say that every frame was *measured* and frames were *viewed* every 0.5 s. Don't claim to have looked at every frame.

Save the breakdown as `<Name> breakdown.md` in the analysis folder. In chat, give a short summary: structure, visuals, pacing, sound, weak spots.

## 5. Writing a VSL from a breakdown

When asked to write or plan a VSL from this formula, use the benchmark from the reference:

- Hook with a claim the video proves later.
- Then vs now contrast.
- A widening gap as the source of urgency.
- The vehicle, then 5–7 pillars, each claim + on-screen proof + benefit.
- Hard numbers, then a recap of the stack.
- Objection, then guarantee, then price late (about 85–90% in).
- Takeaway line, then a low-effort CTA.
- Edit: about 1 visual change per second through the claims and one long take for the trust beats. The music bed drops about 5 dB at the offer.

Don't copy another creator's lines, footage, or brand and celebrity clips.

## Reference files

`references/ai-video-bootcamp/`:

- `breakdown.md`: the full worked analysis (the target format).
- `transcript.txt` / `transcript.json`: the transcript with word timestamps.
- `cuts.txt`: the 72 hard-cut timestamps.
- `sheets/s_01–15.jpg`: every 0.5 s of the video, timestamped.
- `spectrograms/side_*.png`: music and SFX isolated from the voice, about 62 s each.
- `stills/`: full-res frames of the hook (0.3 s), the AI-avatar reveal (50.6 s) and the close (174.6 s), plus `end_strip.jpg` (168–176 s at 4 fps).

Measured benchmarks from that video:

| Measure | Value |
|---|---|
| Length | 3:06 |
| Hard cuts | 72 (average 2.6 s, median 2.2 s) |
| Longest take | 15 s (guarantee/takeaway) |
| Speech rate | 232 wpm, max pause 0.56 s |
| Loudness | −14.2 LUFS, LRA 3.6 LU |
| Music bed | 4–5 dB under the voice, ducks about 5 dB after 1:45 |
| Low-end swells | about 137 (1 every 1.4 s) |
| Price first spoken | 2:45 (87% of runtime) |
