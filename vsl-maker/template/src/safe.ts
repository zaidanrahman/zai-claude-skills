// Mirrors check_layout.py so the debug overlay shows exactly what the checker enforces.
import {Doc, Panel} from './types';

export const canvas = (d: Doc) => {
  const W = d.width ?? (d.orientation === 'vertical' ? 1080 : 1920);
  const H = d.height ?? (d.orientation === 'vertical' ? 1920 : 1080);
  return {W, H};
};

export const safeArea = (d: Doc) => {
  const {W, H} = canvas(d);
  const p = d.safeZonePct ?? 0.05;
  let L = W * p, R = W * p, T = H * p, B = H * p;
  if (d.orientation === 'vertical') {
    const sx = W / 1080, sy = H / 1920;
    L = Math.max(L, 60 * sx); R = Math.max(R, 140 * sx);
    T = Math.max(T, 220 * sy); B = Math.max(B, 440 * sy);
  }
  return {x: L, y: T, w: W - L - R, h: H - T - B};
};

export const contentBox = (d: Doc, panel: Panel, panelCount: number) => {
  const {W, H} = canvas(d);
  const s = safeArea(d);
  const px = panel.x * W, py = panel.y * H, pw = panel.w * W, ph = panel.h * H;
  const x0 = Math.max(px, s.x), y0 = Math.max(py, s.y);
  const x1 = Math.min(px + pw, s.x + s.w), y1 = Math.min(py + ph, s.y + s.h);
  const m = panel.marginPct ?? (panelCount > 1 ? d.panelMarginPct ?? 0.04 : 0);
  return {x: x0 + pw * m, y: y0 + ph * m, w: x1 - x0 - 2 * pw * m, h: y1 - y0 - 2 * ph * m};
};
