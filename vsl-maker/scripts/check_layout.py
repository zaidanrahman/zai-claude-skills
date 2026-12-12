"""Pre-render layout check for a scenes.json (the same file the Remotion project renders).

Checks, per scene and per moment in time:
  1. Global safe zone (overriding): no non-bleed element outside the frame's safe area.
  2. Panel margins: every panel (split frame) has its own margin INSIDE the safe area;
     elements must sit inside their panel's content box.
  3. Balance: the visual-weight centroid of each panel sits near its content-box centre,
     horizontally AND vertically.
  4. Overlap: no two non-bleed elements on screen at the same time intersect,
     unless one lists the other in allowOverlap. Captions never touch a focal box.
  5. Text fit + minimum font size.
  6. Timing: scenes contiguous, no gaps, no shot shorter than minShotSec.

Usage: python3 check_layout.py scenes.json [--strict]
Exit code 1 when there are errors.
"""
import json, math, sys

DEFAULTS = {
    "horizontal": {"width": 1920, "height": 1080, "safeZonePct": 0.05, "uiZones": None},
    # vertical: 5% everywhere, but never less than the platform UI zones (1080x1920)
    "vertical": {"width": 1080, "height": 1920, "safeZonePct": 0.05,
                 "uiZones": {"top": 220, "bottom": 440, "left": 60, "right": 140}},
}
MIN_FONT = {  # px at the default canvas height
    "horizontal": {"caption": 44, "other": 30},
    "vertical": {"caption": 60, "other": 40},
}
CHAR_W = 0.56   # average glyph width as a share of font size (grotesk)
LINE_H = 1.15


def rect(x, y, w, h):
    return {"x": x, "y": y, "w": w, "h": h}


def inside(a, b, eps=0.5):
    return (a["x"] >= b["x"] - eps and a["y"] >= b["y"] - eps and
            a["x"] + a["w"] <= b["x"] + b["w"] + eps and a["y"] + a["h"] <= b["y"] + b["h"] + eps)


def inter(a, b):
    w = min(a["x"] + a["w"], b["x"] + b["w"]) - max(a["x"], b["x"])
    h = min(a["y"] + a["h"], b["y"] + b["h"]) - max(a["y"], b["y"])
    return max(w, 0) * max(h, 0)


def main(path, strict=False):
    doc = json.load(open(path))
    o = doc.get("orientation", "horizontal")
    d = DEFAULTS[o]
    W, H = doc.get("width", d["width"]), doc.get("height", d["height"])
    pct = doc.get("safeZonePct", d["safeZonePct"])
    mx, my = W * pct, H * pct
    ui = doc.get("uiZones", d["uiZones"])
    if ui:  # scale UI zones from the 1080x1920 reference
        sx, sy = W / 1080, H / 1920
        L, R = max(mx, ui["left"] * sx), max(mx, ui["right"] * sx)
        T, B = max(my, ui["top"] * sy), max(my, ui["bottom"] * sy)
    else:
        L = R = mx; T = B = my
    safe = rect(L, T, W - L - R, H - T - B)
    pm = doc.get("panelMarginPct", 0.04)
    tol = doc.get("balanceTolerance", 0.12)
    min_shot = doc.get("minShotSec", 0.8)
    fscale = H / d["height"]
    errors, warns = [], []

    def err(s, m): errors.append(f"[{s}] {m}")
    def warn(s, m): warns.append(f"[{s}] {m}")

    scenes = doc["scenes"]
    # ---- timing
    for i, sc in enumerate(scenes):
        dur = sc["to"] - sc["from"]
        if dur < min_shot - 1e-6:
            err(sc["id"], f"shot {dur:.2f}s shorter than {min_shot}s")
        if i and abs(sc["from"] - scenes[i - 1]["to"]) > 1 / 30 + 1e-6:
            err(sc["id"], f"gap/overlap with previous scene ({scenes[i-1]['to']:.2f} -> {sc['from']:.2f})")

    for sc in scenes:
        sid = sc["id"]
        panels = {p["id"]: p for p in sc.get("panels", [{"id": "main", "x": 0, "y": 0, "w": 1, "h": 1}])}
        content = {}
        for pid, p in panels.items():
            pr = rect(p["x"] * W, p["y"] * H, p["w"] * W, p["h"] * H)
            # clip panel to the global safe area (global rule overrides), then add panel margin
            x0, y0 = max(pr["x"], safe["x"]), max(pr["y"], safe["y"])
            x1 = min(pr["x"] + pr["w"], safe["x"] + safe["w"])
            y1 = min(pr["y"] + pr["h"], safe["y"] + safe["h"])
            # a single full-frame panel already has the safe zone as its margin;
            # split panels each get their own margin on top (gutters)
            m = p.get("marginPct", pm if len(panels) > 1 else 0.0)
            cb = rect(x0 + pr["w"] * m, y0 + pr["h"] * m,
                      (x1 - x0) - 2 * pr["w"] * m, (y1 - y0) - 2 * pr["h"] * m)
            if cb["w"] <= 0 or cb["h"] <= 0:
                err(sid, f"panel {pid} has no usable area after safe zone + margin")
            content[pid] = cb

        els = sc.get("elements", [])
        live = [e for e in els if not e.get("bleed")]
        for e in live:
            e.setdefault("from", sc["from"]); e.setdefault("to", sc["to"])
            pid = e.get("panel", "main")
            if pid not in content:
                err(sid, f"{e['id']}: unknown panel {pid}"); continue
            if not inside(e, safe):
                err(sid, f"{e['id']}: outside the global safe zone ({o} {pct:.0%})")
            elif not inside(e, content[pid]):
                err(sid, f"{e['id']}: outside panel '{pid}' content box (panel margin {pm:.0%})")
            # text fit + font size
            if e.get("type") == "text":
                fs = e.get("fontSize", 0)
                kind = "caption" if e.get("role") == "caption" else "other"
                mn = MIN_FONT[o][kind] * fscale
                if fs < mn:
                    err(sid, f"{e['id']}: font {fs}px below minimum {mn:.0f}px for {kind}")
                words = e.get("text", "").split()
                lines, cur, last_n = 1, 0.0, 0
                for wd in words:
                    ww = len(wd) * CHAR_W * fs
                    sp = CHAR_W * fs * 0.6
                    if cur and cur + sp + ww > e["w"]:
                        lines += 1; cur = ww; last_n = 1
                    else:
                        cur += (sp if cur else 0) + ww; last_n += 1
                    if ww > e["w"]:
                        err(sid, f"{e['id']}: word '{wd}' wider than its box")
                if lines > 1 and last_n == 1:
                    warn(sid, f"{e['id']}: widow - '{words[-1]}' alone on the last line; shorten the chunk or widen the box")
                maxl = e.get("maxLines", 2)
                if lines > maxl:
                    err(sid, f"{e['id']}: needs {lines} lines, max {maxl}")
                if lines * fs * LINE_H > e["h"] + 1:
                    err(sid, f"{e['id']}: text height {lines*fs*LINE_H:.0f}px > box {e['h']}px")

        # ---- overlap + balance at every 0.1 s
        t = sc["from"]
        reported = set()
        while t < sc["to"] - 1e-6:
            on = [e for e in live if e["from"] <= t < e["to"]]
            for i in range(len(on)):
                for j in range(i + 1, len(on)):
                    a, b = on[i], on[j]
                    if b["id"] in a.get("allowOverlap", []) or a["id"] in b.get("allowOverlap", []):
                        continue
                    if inter(a, b) > 0:
                        key = ("ov",) + tuple(sorted((a["id"], b["id"])))
                        if key not in reported:
                            reported.add(key)
                            what = "caption covers focal" if {"caption", "focal"} <= {a.get("role"), b.get("type"), a.get("type"), b.get("role")} else "overlap"
                            err(sid, f"{what}: {a['id']} x {b['id']} at {t:.1f}s")
            for pid, cb in content.items():
                pe = [e for e in on if e.get("panel", "main") == pid and e.get("weight", 1) > 0]
                if not pe:
                    continue
                tw = sum(e["w"] * e["h"] * e.get("weight", 1) for e in pe)
                cx = sum((e["x"] + e["w"] / 2) * e["w"] * e["h"] * e.get("weight", 1) for e in pe) / tw
                cy = sum((e["y"] + e["h"] / 2) * e["w"] * e["h"] * e.get("weight", 1) for e in pe) / tw
                dx = (cx - (cb["x"] + cb["w"] / 2)) / cb["w"]
                dy = (cy - (cb["y"] + cb["h"] / 2)) / cb["h"]
                if abs(dx) > tol or abs(dy) > tol:
                    key = ("bal", pid, round(dx, 1), round(dy, 1))
                    if key not in reported:
                        reported.add(key)
                        msg = f"panel '{pid}' unbalanced at {t:.1f}s: weight centre off by x {dx:+.0%}, y {dy:+.0%} (tolerance {tol:.0%})"
                        (warn if sc.get("intentionalAsymmetry") else err)(sid, msg)
            t += 0.1

    print(f"canvas {W}x{H} {o}; safe area x {safe['x']:.0f}-{safe['x']+safe['w']:.0f}, y {safe['y']:.0f}-{safe['y']+safe['h']:.0f}")
    print(f"{len(scenes)} scenes, {len(errors)} errors, {len(warns)} warnings")
    for m in errors: print("ERROR", m)
    for m in warns: print("WARN ", m)
    return 1 if errors or (strict and warns) else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1], "--strict" in sys.argv))
