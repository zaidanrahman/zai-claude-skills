"""Normalise word timings to [{"word","start","end"}] for the template and check_sync.py.

Accepts:
  - ElevenLabs alignment: {"characters": [...], "character_start_times_seconds": [...],
    "character_end_times_seconds": [...]}  (also nested under "alignment" or "normalized_alignment")
  - faster-whisper transcript.json: [{"words": [[start, end, word], ...]}, ...]
  - already-normalised list
Usage: python3 to_words.py <in.json> <out words.json>
"""
import json, sys

d = json.load(open(sys.argv[1]))
if isinstance(d, dict):
    d = d.get("normalized_alignment") or d.get("alignment") or d
out = []
if isinstance(d, dict) and "characters" in d:
    cur, s, e = "", None, None
    for ch, a, b in zip(d["characters"], d["character_start_times_seconds"], d["character_end_times_seconds"]):
        if ch.isspace():
            if cur: out.append({"word": cur, "start": s, "end": e})
            cur, s = "", None
        else:
            if s is None: s = a
            cur += ch; e = b
    if cur: out.append({"word": cur, "start": s, "end": e})
elif isinstance(d, list) and d and "words" in d[0]:
    out = [{"word": w.strip(), "start": a, "end": b} for seg in d for a, b, w in seg["words"]]
else:
    out = d
json.dump(out, open(sys.argv[2], "w"), ensure_ascii=False)
print(f"{len(out)} words, {out[0]['start']:.2f}-{out[-1]['end']:.2f}s" if out else "0 words")
