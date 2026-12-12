"""Pre-render sync check: does what is ON SCREEN match what is SAID, at the moment it is said?

Inputs:
  scenes.json  - text elements with from/to (seconds) and text
  words.json   - spoken words with timings. Accepts either
                 [{"word": "...", "start": s, "end": s}, ...]  (ElevenLabs alignment, normalised)
                 or a faster-whisper transcript.json (segments with "words": [[start, end, word], ...]).

Checks:
  1. Every caption's words are spoken inside its on-screen window (+/- slack).
  2. Every number shown on screen is spoken (same digits) in that window.
  3. Caption coverage: no stretch of speech longer than --max-gap seconds without a caption.
  4. Headlines/labels (role != caption) must share at least one content word with speech in their window
     (otherwise the visual is not about what is being said).

Usage: python3 check_sync.py scenes.json words.json [--slack 0.4] [--max-gap 1.0]
"""
import json, re, sys, unicodedata

STOP = set("""a an the and or of to in on at for is are was it this that you your i we
yang dan di ke dari ini itu kamu aku kita dengan untuk ada jadi tapi terus""".split())


def norm(w):
    w = unicodedata.normalize("NFKD", w.lower())
    w = w.replace("$", " ").replace("%", " persen ").replace(",", "")
    return re.sub(r"[^a-z0-9.]+", "", w).strip(".")


def load_words(p):
    d = json.load(open(p))
    out = []
    if isinstance(d, list) and d and isinstance(d[0], dict) and "words" in d[0]:
        for s in d:
            for a, b, w in s["words"]:
                out.append((a, b, norm(w)))
    else:
        for x in d:
            out.append((x["start"], x["end"], norm(x["word"])))
    return [w for w in out if w[2]]


def main():
    a = sys.argv
    scenes = json.load(open(a[1]))["scenes"]
    words = load_words(a[2])
    slack = float(a[a.index("--slack") + 1]) if "--slack" in a else 0.4
    max_gap = float(a[a.index("--max-gap") + 1]) if "--max-gap" in a else 1.0
    errors, warns = [], []
    caps = []
    for sc in scenes:
        for e in sc.get("elements", []):
            if e.get("type") != "text" or e.get("noSync"):
                continue
            f, t = e.get("from", sc["from"]), e.get("to", sc["to"])
            toks = [norm(x) for x in e.get("text", "").split()]
            toks = [x for x in toks if x]
            said = [w for (s, en, w) in words if s >= f - slack and en <= t + slack]
            said_set = set(said)
            if e.get("role") == "caption":
                caps.append((f, t))
                missing = [x for x in toks if x not in said_set]
                if toks and len(missing) / len(toks) > 0.2:
                    errors.append(f"[{sc['id']}] caption '{e['text']}' ({f:.2f}-{t:.2f}s) not spoken then; missing {missing}")
            else:
                content = [x for x in toks if x not in STOP and not x.isdigit()]
                if content and not (set(content) & said_set):
                    warns.append(f"[{sc['id']}] '{e['text']}' shares no word with speech at {f:.2f}-{t:.2f}s")
            for x in toks:
                if re.fullmatch(r"[0-9.]+", x) and x not in said_set:
                    # allow spoken-out numbers to be checked by hand
                    warns.append(f"[{sc['id']}] number '{x}' on screen but not spoken as digits at {f:.2f}-{t:.2f}s (check spelling-out)")
    # caption coverage
    caps.sort()
    run = None  # [start, end] of uncaptioned speech
    for s, en, w in words + [(1e9, 1e9, "")]:
        covered = w == "" or any(f - 0.05 <= s and en <= t + 0.3 for f, t in caps)
        if not covered:
            run = [s, en] if run is None else [run[0], en]
        else:
            if run and run[1] - run[0] > max_gap:
                errors.append(f"speech {run[0]:.2f}-{run[1]:.2f}s has no caption (> {max_gap}s)")
            run = None
    out = errors
    print(f"{len(words)} spoken words, {len(caps)} captions, {len(out)} errors, {len(warns)} warnings")
    for m in out: print("ERROR", m)
    for m in warns: print("WARN ", m)
    sys.exit(1 if out else 0)


if __name__ == "__main__":
    main()
