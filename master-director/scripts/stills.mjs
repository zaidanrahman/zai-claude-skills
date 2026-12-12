// Render review stills.
// Usage: OUT=out/review_v1 node stills.mjs <compositionId> <shots.json> [shotId ...]
// shots.json: [{id, scene, from, to, text}] in frames (30 fps).
import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition} from '@remotion/renderer';
import path from 'node:path';
import fs from 'node:fs';

const [compId, shotsFile, ...only] = process.argv.slice(2);
const SHOTS = JSON.parse(fs.readFileSync(shotsFile, 'utf8'));
const outDir = path.resolve(process.env.OUT || 'out/stills');
fs.mkdirSync(outDir, {recursive: true});

const serveUrl = await bundle({entryPoint: path.resolve('src/index.ts')});
const comp = await selectComposition({serveUrl, id: compId, inputProps: {}, browserExecutable: '/usr/bin/google-chrome'});

for (const s of SHOTS) {
  if (only.length && !only.includes(s.id)) continue;
  const d = s.to - s.from;
  // key frames: start of move, middle (focal), end of move (+ extra for long shots)
  const picks = d > 80 ? [0.08, 0.4, 0.7, 0.95] : [0.12, 0.55, 0.92];
  for (const p of picks) {
    const frame = s.from + Math.min(d - 1, Math.round(d * p));
    const name = `S0${s.scene}_${s.id}_${(frame / 30).toFixed(1)}s.png`;
    await renderStill({composition: comp, serveUrl, frame, output: path.join(outDir, name), browserExecutable: '/usr/bin/google-chrome', inputProps: {}, chromiumOptions: {gl: 'swangle'}});
    console.log(name);
  }
}
