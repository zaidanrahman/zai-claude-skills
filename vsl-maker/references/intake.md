# Intake (Stage 1)

Ask in the user's language. Use AskUserQuestion where it is available (up to 4 questions per card, 2–4 options each, the recommended option first), otherwise plain text. Only ask what the user hasn't already said. Order matters:

## Card 1: format
1. **Orientation**: Horizontal 16:9 (landing page, YouTube, Skool) / Vertical 9:16 (Reels, TikTok, Shorts) / Both (master + cut-down).
2. **Length**: 60–90 s (short ad) / 2–3 min (classic VSL, recommended) / 4–6 min (high-ticket).
3. **Footage**: talking-head video available / screenshots or screen recordings only / nothing (fully animated).
4. **Language of the VO and captions**: Indonesian (casual) / Indonesian (formal) / English / mixed.

## Card 2: offer (text answers are fine)
- Product name and what it is, in one sentence.
- Who it is for, and the problem it solves.
- Value points / what's included (the "pillars"), or a **source** to pull them from: a sales page URL, a Notion page, a doc, a Skool About page. If a source is given, read it and propose the pillars back; don't ask the user to retype them.
- Price, any price anchor, guarantee, bonuses, deadline (only real ones).
- **CTA**: what to click, where, and what happens next ("klik tombol di bawah", "DM 'VSL'", "link di bio", "daftar webinar").
- Proof that exists: numbers, testimonials (with permission), screenshots, results. **Never invent any of these.**
- Brand: colours, fonts, logo, or "use the default look".

## Card 3: audio style (ask BEFORE generating any audio)
Offer these presets, with one line each, and let the user mix:

| Preset | Feel | Speed (ID / EN) | Voice filters for creative_list_voices |
|---|---|---|---|
| Social media punchy | energetic, hooky, fast cuts | ~2.8 w/s / ~230 wpm | use_cases social_media, descriptives upbeat/confident |
| Explainer | clear, friendly teacher | ~2.4 w/s / ~170 wpm | use_cases informative_educational, descriptives pleasant/crisp |
| Narasi / story | warm storyteller, bedtime-story | ~2.3 w/s / ~155 wpm | use_cases narrative_story, descriptives warm/calm |
| Direct-response ads | confident salesperson | ~2.6 w/s / ~200 wpm | use_cases advertisement, descriptives confident/professional |
| Premium / calm | slow, authoritative, high-ticket | ~2.1 w/s / ~140 wpm | descriptives deep/mature/classy |

Also ask:
- Male, female, or no preference. The age range.
- **The user's own cloned voice?** Check `voice_slots_used` from `account_get_usage` and the voices list. If they have a clone, offer it first.
- Music: energetic / cinematic / lo-fi / corporate / none. Ducking under the offer is on by default.
- Sound effects: subtle whooshes (default) / punchy / none.

Then search voices with `creative_list_voices` (always pass `languages`). Present 3 voices with names and why each fits. The user picks one, or you pick and say which.

## Before spending credits
- Call `mcp__ElevenLabs__account_get_usage` once. Remaining = character_limit − character_count.
- Estimate: script characters × expected takes (usually 1 full take + about 15% for line fixes).
- If it doesn't fit, say so and give `subscription_url`. Don't generate a partial VO silently.

## ElevenLabs connection check (Stage 0)
- Load the ElevenLabs tools with ToolSearch (`+ElevenLabs`) and call `account_get_usage`.
  - **Works:** say "ElevenLabs connected (<tier>, ~N characters left)" and continue.
  - **No tools, or an auth error:** stop audio work. Tell the user to connect ElevenLabs first (SearchMcpRegistry ["elevenlabs"], then SuggestConnectors), and continue with script and visuals only if they want to.
