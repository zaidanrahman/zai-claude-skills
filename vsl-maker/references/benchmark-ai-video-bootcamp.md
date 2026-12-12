# AI Video Bootcamp VSL: breakdown

File: `AI Video Bootcamp VSL.mp4`. 3:06, 2560x1440, 30 fps, 5,589 frames, AAC stereo.

How it was analysed (all on this Mac):
- Every one of the 5,589 frames was measured for scene-change score and brightness.
- Frames were viewed by eye every 0.5 s (373 frames, in the `sheets/` folder), plus full-res stills.
- The transcript came from local Whisper with word timestamps (`transcript.txt` / `.json`).
- Loudness was measured with EBU R128.
- Music and SFX were isolated from the voice by taking the stereo side channel and plotting spectrograms.

## 1. Script structure

Length: 719 words, about 232 wpm. Pauses are cut out: only 8 gaps between words are longer than 0.4 s, and none is longer than 0.56 s.

| Time | Beat | What it does |
|---|---|---|
| 0:00-0:03 | Hook / pattern claim | "Everything you are about to see was made by AI, including me." This opens a loop that is closed at 0:50. |
| 0:03-0:19 | Then vs now proof | Old AI (six fingers, melting faces, the spaghetti and rock-eating memes) against photoreal images, cinematic video and "$5,000" product shots made "from just typing a sentence". |
| 0:19-0:33 | Opportunity / greed | Early adopters already earn: selling to brands, growing accounts, replacing production teams. "Most people still have no idea." |
| 0:33-0:50 | Social proof + fear | "AI content is everywhere", "even the new Coca-Cola ad", "the gap ... is getting wider every single week." |
| 0:50-0:59 | Bridge to vehicle | "That's exactly why this community exists", "even if you're a beginner". The AI-avatar reveal plays here. |
| 0:59-2:22 | Offer stack, 7 pillars | Classroom, then prompt libraries, then weekly updates, then the community feed, then the Opportunities Hub (paid work), then the monetisation skills, then weekly cash-prize challenges. Each pillar gets claim, then proof on screen, then a benefit line. |
| 2:13-2:22 | Hard proof | "12,000 interactions per day", "rank 22 out of 250,000 Skool communities". |
| 2:22-2:32 | Stack recap | Lists every pillar again in one breath, the classic "everything I just described". |
| 2:32-2:48 | Objection + risk reversal | "Sounds too good to be true? I get it." Then the 7-day money-back guarantee. The price ($9) is first spoken at 2:45. |
| 2:48-2:55 | Takeaway close | "If you can't invest $9 a month ... this genuinely is not for you." |
| 2:55-3:06 | CTA + urgency | "Nothing at this price point comes close", "button below", "less than two minutes", "every day you wait you fall behind", "I'll see you inside." |

Shape: hook, then problem/opportunity, then urgency gap, then vehicle, then feature stack with proof, then recap, then guarantee, then price, then takeaway, then CTA. The price is held back until 87% of the runtime, so every pillar is heard before the number.

## 2. Visual direction

There are two separate visual worlds, and the edit alternates between them.

A-roll (the host):
- A neon creator set: cyan and magenta LED shelves, an "ON AIR" sign, a guitar, acoustic panels and a boom mic.
- Locked medium shot with digital punch-ins between phrases.
- A full defocus blur is used as a soft transition (1:47, 2:22, 2:32, 2:42, 2:48).

B-roll (the motion design):
- Monochrome editorial layouts: pure black or off-white canvases with huge ghosted background type (e.g. "years", "cola", "7 day").
- Floating cards and screenshots with drop shadows and 3D tilt, animated cursors clicking real Skool UI, and network/avatar diagrams.
- The neutral palette makes the colourful AI samples and the yellow "JOIN $9/month" button pop.

Captions:
- Kinetic captions, one to four words at a time, placed around the face and never in a fixed lower third.
- They mix a condensed grotesk with an italic serif, and size, weight and italics carry the emphasis ("massive", "$5,000", "truth.").
- The only uncaptioned speech is 2:48.6-2:54.7, the takeaway line, which plays plain over one steady shot.

Proof is shown on screen, not just stated:
- Real tool UI (a Seedance 2.0 Fast prompt panel).
- Course pages and prompt docs.
- An analytics card showing 11.3M views and 700k followers.
- Real job posts in the Opportunity Hub.
- Challenge winner posts ($600, $300, a $400 brand collab) with vote splits (60/30%).
- The Skool leaderboard, with an honest on-screen note: "we've hit 22, now 23".

Signature move: at 0:50 the male host is replaced by a female AI avatar. She gets a thin script label, "ai avatar", and the man walks past behind her. That pays off the "including me" hook.

## 3. Pacing (from the per-frame data)

- 72 hard cuts: on average one every 2.6 s, median 2.2 s, shortest 0.27 s.
- Many more visual changes are animated (punch-ins, card moves, type builds), so the felt pace is roughly one change per second.
- The densest parts:
  - 0:00-0:10, with 9 cuts. The first 1.1 s alone shows three AI clips: polo, taekwondo, and a boy with a robot.
  - 1:00-1:10 (classroom)
  - 1:50-2:00 (challenges)
- The slowest part is one 15-second A-roll take (2:39.7-2:54.7) covering the guarantee and takeaway. The edit slows down to sound sincere when money and risk come up.
- Average brightness is about 90/255. The B-roll alternates black pages and white pages, which gives a light/dark rhythm on top of the cut rhythm.

## 4. Sound design

- Voice: close, dry and very compressed. The whole mix is -14.2 LUFS integrated with a 3.6 LU loudness range: loud, flat and ready for platforms. The voice sits in the centre (mono).
- Music: one continuous stereo bed with no silence anywhere.
  - Until about 1:45 it sits only about 4-5 dB under the voice between words, which feels energetic.
  - From about 1:45 to the end it drops about 5 dB (between-word level goes from -20 to -25 dBFS), clearing space for the offer and close.
- Sweeteners: about 137 low-end whoosh/impact swells (25-400 Hz) in the side channel, roughly one every 1.4 s.
  - About a third land on hard cuts. The rest hit animated transitions and key caption words.
  - They cluster in the B-roll sections and the price/guarantee graphics (2:35-2:59).
  - This count is a signal-based estimate, not a hand count.

## 5. Execution: what works

- The hook is a claim the video proves itself (the avatar reveal), so the viewer keeps watching to check it.
- Each feature is claimed and shown in the same few seconds, which builds belief quickly.
- The edit gets calmer exactly where trust matters: guarantee, takeaway, price.
- Holding the price until late, with $9 framed against everything already shown, makes the risk feel tiny.

## 6. Execution: weak spots and risks

- Celebrity likenesses (the Will Smith and Dwayne Johnson meme clips) and brand logos (Coca-Cola, Nike, Netflix) suggest associations the brands never agreed to. That is a legal and ad-policy risk if the video is used in paid ads.
- The avatar reveal is undersold. A small script label is easy to miss, so many viewers won't connect it back to the hook.
- 232 wpm with no pauses suits a warm Skool "About" page visitor but will tire a cold-traffic viewer.
- Price signals are unclear: "$15/month Standard" cards sit next to "JOIN $9/month" with no explanation (annual? launch price?).
- Captions disappear for 6 s at 2:48. If that was deliberate, fine; otherwise it is the one inconsistency in the caption system.
- The "rank 22" line is spoken while the screen says it is now 23. That is honest, but it undercuts the claim it was meant to support. It would be better to re-record the line or drop the rank.
- There is no end card or button hold. The video ends on the host mid-gesture, though the CTA points to a button below the player.

## 7. Reusable formula

1. Hook with a claim the video itself proves later (an open loop).
2. Then vs now contrast, so the opportunity is visible on screen.
3. Name the gap and say it is widening (urgency without a fake deadline).
4. Introduce the vehicle, then stack 5-7 pillars, each as claim, then on-screen proof, then benefit.
5. Hard numbers, then a recap of the stack.
6. Objection, then guarantee, then price late.
7. Takeaway line, then CTA with a low-effort cue ("2 minutes").
8. Edit: about 1 visual change per second through the claims, slowing to one long take for the trust beats. A music bed that ducks about 5 dB once the offer starts. Low-end swells on transitions.
