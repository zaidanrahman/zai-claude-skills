# scenes.json: one file, read by the checkers AND the Remotion template

```jsonc
{
  "orientation": "horizontal",          // or "vertical"
  "width": 1920, "height": 1080, "fps": 30,
  "safeZonePct": 0.05,                   // global, overrides everything
  "panelMarginPct": 0.04,                // per panel, only when a scene is split
  "balanceTolerance": 0.12,
  "minShotSec": 0.8,
  "brand": {"ink": "#0E0E10", "paper": "#F4F2EE", "accent": "#F2C94C", "sans": "Inter", "serif": "Georgia"},
  "audio": {
    "vo": "audio/vo.mp3",
    "music": "audio/bed.mp3", "musicDb": -20,
    "duckFrom": 105.0, "duckDb": -5,     // the bed drops 5 dB when the offer starts
    "sfx": [{"at": 4.9, "src": "sfx/whoosh1.mp3", "db": -12}]
  },
  "scenes": [
    {
      "id": "s07", "beat": "pillar-1", "line": 12,
      "from": 58.84, "to": 63.94,        // seconds, contiguous with neighbours
      "bg": "dark", "ghost": "class", "transitionIn": "blur",
      "panels": [{"id": "left", "x": 0, "y": 0, "w": 0.5, "h": 1}, {"id": "right", "x": 0.5, "y": 0, "w": 0.5, "h": 1}],
      "elements": [
        {"id": "host", "type": "video", "bleed": true, "src": "aroll/take1.mp4"},
        {"id": "face", "type": "focal", "panel": "left", "x": 250, "y": 220, "w": 460, "h": 560, "weight": 2},
        {"id": "ui", "type": "image", "panel": "right", "x": 1060, "y": 240, "w": 660, "h": 420, "src": "proof/classroom.png", "enter": "tilt"},
        {"id": "c1", "type": "text", "role": "caption", "panel": "right", "text": "A full classroom", "emphasis": ["classroom"],
         "x": 1010, "y": 720, "w": 760, "h": 70, "fontSize": 52, "from": 60.74, "to": 62.1}
      ]
    }
  ]
}
```

Element types:
- `text`: role is `caption`, `headline`, `label`, `price` or `cta`.
- `image` / `video`: drawn as a card, or full-frame when `bleed`.
- `focal`: a region of the footage that must stay clear and counts toward balance. Not drawn.

Coordinates are absolute px on the canvas. `bleed` elements ignore them.

`noSync: true` skips the sync check for a text element: for example a UI label inside a screenshot mockup that isn't meant to be spoken. Keep it rare.

`words.json` is `[{"word": "...", "start": s, "end": s}]`. Make it with `scripts/to_words.py` from ElevenLabs alignment or a faster-whisper transcript.
