import React from 'react';
import {H, W} from './core';

/**
 * Captions: exact script text on a white box (Inter), placed just above the
 * bottom 440 px UI band. Plus the account handle and disclaimer inside the safe area.
 */
export const Caption: React.FC<{text: string; opacity?: number}> = ({text, opacity = 1}) => {
  // naive word wrap at ~26 chars per line
  const words = text.split(' ');
  const lines: string[] = [];
  let cur = '';
  for (const w of words) {
    if ((cur + ' ' + w).trim().length > 26) {
      lines.push(cur.trim());
      cur = w;
    } else cur += ' ' + w;
  }
  if (cur.trim()) lines.push(cur.trim());
  const lh = 62;
  const fs = 46;
  const bottom = H - 440 - 24;
  const top = bottom - lines.length * lh - 28;
  const maxLen = Math.max(...lines.map((l) => l.length));
  const bw = Math.min(W - 160, maxLen * fs * 0.56 + 70);
  return (
    <g opacity={opacity}>
      <rect x={(W - 140 + 60) / 2 - bw / 2} y={top} width={bw} height={bottom - top} rx={18} fill="#FFFFFF" />
      {lines.map((l, i) => (
        <text
          key={i}
          x={(W - 140 + 60) / 2}
          y={top + 28 + lh * i + fs * 0.82}
          textAnchor="middle"
          fontFamily="Inter"
          fontWeight={700}
          fontSize={fs}
          fill="#111111"
        >
          {l}
        </text>
      ))}
    </g>
  );
};

/** Account handle + disclaimer, top-left inside the safe area. */
export const Brand: React.FC<{handle: string; disclaimer?: string}> = ({handle, disclaimer}) => (
  <g fontFamily="Inter">
    <text x={64} y={262} fontWeight={800} fontSize={30} fill="#FFFFFF" opacity={0.9} stroke="#0F1120" strokeWidth={5} paintOrder="stroke">
      {handle}
    </text>
    {disclaimer && (
      <text x={64} y={296} fontWeight={500} fontSize={20} fill="#FFFFFF" opacity={0.75} stroke="#0F1120" strokeWidth={4} paintOrder="stroke">
        {disclaimer}
      </text>
    )}
  </g>
);

/** Debug overlay for stills: the safe-area frame. */
export const SafeGuide: React.FC = () => (
  <g fill="none" stroke="#00E5FF" strokeWidth={2} strokeDasharray="10 8" opacity={0.55}>
    <rect x={60} y={220} width={W - 60 - 140} height={H - 220 - 440} />
  </g>
);
