# VSL Remotion template

1. Put assets in `public/` (aroll/, broll/, proof/, audio/).
2. Write `public/scenes.json` and `public/words.json` (see ../references/scenes-schema.md).
3. `npm install`
4. `npm run check` runs the layout and sync checkers. They must be clean.
5. `npx remotion still src/index.ts VSL out/debug.png --frame=<n> --props='{"debug":true}'` renders a still with the safe zone, panels and boxes drawn on it.
6. `npx remotion render src/index.ts VSL out/vsl.mp4` renders the full video. Add `--browser-executable=$(which google-chrome)` if Remotion can't download its own Chrome.

The sample `scenes.json` references `broll/polo.mp4` and `proof/ui.png`. Replace them with real files.
