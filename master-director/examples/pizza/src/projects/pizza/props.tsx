import React from 'react';
import {Tier, useTier} from '../../toolkit/core';
import {P} from './style';

const S = (t: Tier) => useTier(t);

export const Pizza: React.FC<{r: number; tier?: Tier; slice?: boolean}> = ({r, tier = 2}) => {
  const sw = S(tier);
  const dots = [
    [-0.4, -0.3], [0.3, -0.45], [0.45, 0.15], [-0.1, 0.4], [-0.5, 0.2], [0.1, -0.05],
  ];
  return (
    <g>
      <circle r={r} fill={P.kraft} stroke={P.ink} strokeWidth={sw} />
      <circle r={r * 0.82} fill={P.cheese} />
      {dots.map(([x, y], i) => (
        <circle key={i} cx={x * r} cy={y * r} r={r * 0.12} fill={P.pizza} stroke={P.ink} strokeWidth={sw * 0.5} />
      ))}
    </g>
  );
};

/** Open pizza box seen from the front, slightly from above. Origin: bottom centre. */
export const PizzaBox: React.FC<{w?: number; tier?: Tier; open?: number}> = ({w = 240, tier = 2, open = 1}) => {
  const sw = S(tier);
  const h = w * 0.16;
  const depth = w * 0.42;
  const lidH = depth * open;
  return (
    <g>
      {/* lid, open backwards */}
      <path d={`M${-w / 2} ${-h} L${-w / 2 + 6} ${-h - lidH} L${w / 2 - 6} ${-h - lidH} L${w / 2} ${-h} Z`} fill={P.kraftDark} stroke={P.ink} strokeWidth={sw} strokeLinejoin="round" />
      {/* inside floor */}
      <path d={`M${-w / 2} ${-h} L${-w / 2 + 18} ${-h - depth * 0.45} L${w / 2 - 18} ${-h - depth * 0.45} L${w / 2} ${-h} Z`} fill={P.kraft} stroke={P.ink} strokeWidth={sw * 0.6} />
      <g transform={`translate(0 ${-h - depth * 0.2}) scale(1 0.42)`}>
        <Pizza r={w * 0.38} tier={tier} />
      </g>
      <ellipse cx={0} cy={-h - lidH * 0.55} rx={w * 0.2} ry={lidH * 0.28} fill="none" stroke={P.pizza} strokeWidth={2.5} opacity={0.7 * open} />
      <ellipse cx={-w * 0.25} cy={-h - lidH * 0.3} rx={w * 0.05} ry={lidH * 0.08} fill="#8A6A3A" opacity={0.45 * open} />
      {/* front wall */}
      <rect x={-w / 2} y={-h} width={w} height={h} fill={P.kraft} stroke={P.ink} strokeWidth={sw} />
      <line x1={-w / 2 + 4} y1={-h * 0.5} x2={w / 2 - 4} y2={-h * 0.5} stroke={P.kraftDark} strokeWidth={1.5} strokeDasharray="3 3" />
    </g>
  );
};

export const ClosedBox: React.FC<{w?: number; tier?: Tier}> = ({w = 170, tier = 2}) => {
  const sw = S(tier);
  return (
    <g>
      <rect x={-w / 2} y={-w * 0.18} width={w} height={w * 0.18} fill={P.kraft} stroke={P.ink} strokeWidth={sw} />
      <path d={`M${-w / 2} ${-w * 0.18} L${-w / 2 + 20} ${-w * 0.34} L${w / 2 - 20} ${-w * 0.34} L${w / 2} ${-w * 0.18} Z`} fill={P.kraftDark} stroke={P.ink} strokeWidth={sw} />
      <ellipse cx={0} cy={-w * 0.26} rx={w * 0.16} ry={w * 0.045} fill="none" stroke={P.pizza} strokeWidth={2.5} />
      <line x1={-w / 2 + 4} y1={-w * 0.09} x2={w / 2 - 4} y2={-w * 0.09} stroke={P.kraftDark} strokeWidth={1.5} strokeDasharray="3 3" />
    </g>
  );
};

/** A heap of gold coins ("the Stack"). Origin: bottom centre. size = base width. */
export const Stack: React.FC<{size: number; tier?: Tier; crack?: number; seed?: number}> = ({size, tier = 1, crack = 0}) => {
  const sw = S(tier);
  const w = size;
  const h = size * 0.62;
  const heap = `M${-w / 2} 0 Q${-w * 0.42} ${-h * 0.55} ${-w * 0.18} ${-h * 0.9} Q0 ${-h * 1.05} ${w * 0.2} ${-h * 0.88} Q${w * 0.44} ${-h * 0.55} ${w / 2} 0 Z`;
  const coins: [number, number][] = [];
  for (let row = 0; row < 6; row++) {
    const yy = -h * (0.12 + row * 0.15);
    const span = w * (0.42 - row * 0.06);
    const n = 6 - row;
    for (let i = 0; i < n; i++) coins.push([-span + ((2 * span) / Math.max(1, n - 1)) * i + (row % 2) * w * 0.03, yy]);
  }
  return (
    <g filter="url(#tex)">
      <path d={heap} fill={P.gold} stroke={P.ink} strokeWidth={sw} strokeLinejoin="round" />
      {coins.map(([x, y], i) => (
        <ellipse key={i} cx={x} cy={y} rx={w * 0.055} ry={w * 0.022} fill={P.goldHi} stroke={P.ink} strokeWidth={sw * 0.35} />
      ))}
      <path d={`M${-w * 0.12} ${-h * 0.82} Q0 ${-h * 0.95} ${w * 0.1} ${-h * 0.84}`} stroke="#FFF3C9" strokeWidth={w * 0.025} fill="none" strokeLinecap="round" />
      {crack > 0 && (
        <path
          d={`M${-w * 0.05} ${-h * 0.92} L${w * 0.04} ${-h * 0.6} L${-w * 0.06} ${-h * 0.38} L${w * 0.05} ${-h * 0.1}`}
          stroke={P.ink}
          strokeWidth={sw * 0.9}
          fill="none"
          strokeDasharray={h * 1.2}
          strokeDashoffset={h * 1.2 * (1 - crack)}
          strokeLinejoin="round"
        />
      )}
    </g>
  );
};

export const Coin: React.FC<{r?: number; tier?: Tier}> = ({r = 10, tier = 2}) => {
  const sw = S(tier);
  return (
    <g>
      <ellipse rx={r} ry={r * 0.9} fill={P.gold} stroke={P.ink} strokeWidth={sw * 0.6} />
      <ellipse rx={r * 0.62} ry={r * 0.56} fill="none" stroke={P.goldHi} strokeWidth={r * 0.12} />
      {r >= 14 && (
        <text y={r * 0.32} fontFamily="Inter" fontWeight={900} fontSize={r * 0.9} textAnchor="middle" fill="#9C6410">
          ₿
        </text>
      )}
    </g>
  );
};

/** CRT monitor. Origin: bottom centre on the desk. Screen is 260 × 210 at (−130, −250). */
export const CRT: React.FC<{tier?: Tier; glow?: number; children?: React.ReactNode}> = ({tier = 3, glow = 1, children}) => {
  const sw = S(tier);
  return (
    <g>
      <rect x={-60} y={-24} width={120} height={24} fill="#8E8778" stroke={P.ink} strokeWidth={sw} />
      <rect x={-160} y={-290} width={320} height={270} rx={24} fill="#B8B0A6" stroke={P.ink} strokeWidth={sw} />
      <rect x={-130} y={-260} width={260} height={210} rx={10} fill="#0E1A2A" stroke={P.ink} strokeWidth={sw} />
      <g opacity={glow}>
        <rect x={-130} y={-260} width={260} height={210} rx={10} fill="#DCEBF2" />
        <svg x={-130} y={-260} width={260} height={210} viewBox="0 0 260 210">
          {children}
        </svg>
      </g>
      <circle cx={130} cy={-34} r={5} fill="#6FD08C" />
    </g>
  );
};

/** Forum post shown on the CRT screen (260 × 210 coordinate space). */
export const ForumPost: React.FC<{reveal: number; highlight: number; showReply?: number; clicked?: boolean}> = ({
  reveal,
  highlight,
  showReply = 0,
  clicked,
}) => {
  const line = (i: number) => Math.max(0, Math.min(1, reveal * 4 - i));
  return (
    <g fontFamily="Inter">
      <rect x={0} y={0} width={260} height={22} fill="#2F4A6B" />
      <text x={8} y={15} fontSize={10} fontWeight={800} fill="#F2E8D5">
        BITCOIN FORUM · MEI 2010
      </text>
      {/* author card */}
      <g opacity={line(0)}>
        <rect x={8} y={30} width={70} height={84} rx={4} fill="#FFFFFF" stroke="#0F1120" strokeWidth={1.2} />
        <circle cx={43} cy={60} r={18} fill="#F2E8D5" stroke="#0F1120" strokeWidth={1.6} />
        <g stroke="#0F1120" strokeWidth={1.2} fill="none">
          <path d="M28 52 Q32 36 46 42" />
          <path d="M40 43 Q50 34 59 52" />
          <rect x={33} y={56} width={8} height={6} rx={1.5} />
          <rect x={45} y={56} width={8} height={6} rx={1.5} />
        </g>
        <path d="M38 68 Q43 71 48 68" stroke="#0F1120" strokeWidth={1.2} fill="none" />
        <text x={43} y={92} fontSize={8.5} fontWeight={800} textAnchor="middle" fill="#0F1120">
          Laszlo Hanyecz
        </text>
        <text x={43} y={105} fontSize={7.5} fontWeight={600} textAnchor="middle" fill="#3B4266">
          Florida, USA
        </text>
      </g>
      <g opacity={line(1)}>
        <text x={88} y={42} fontSize={8} fontWeight={700} fill="#3B4266">
          programmer · Florida
        </text>
        <rect x={88} y={48} width={160} height={4} rx={2} fill="#B8B0A6" />
        <rect x={88} y={56} width={130} height={4} rx={2} fill="#B8B0A6" />
      </g>
      <g opacity={line(2)}>
        <rect x={86} y={66} width={166} height={48} rx={6} fill={highlight > 0 ? '#FFF1DC' : '#FFFFFF'} stroke={highlight > 0 ? P.accent : '#B8B0A6'} strokeWidth={highlight > 0 ? 2.5 : 1} />
        <text x={169} y={89} fontSize={18} fontWeight={900} textAnchor="middle" fill={highlight > 0 ? '#C25E00' : '#0F1120'}>
          10.000 BTC
        </text>
        <text x={169} y={106} fontSize={9} fontWeight={700} textAnchor="middle" fill="#0F1120">
          untuk 2 pizza
        </text>
      </g>
      <g opacity={line(3)}>
        <g transform="translate(120 140)">
          <circle r={14} fill={P.kraft} stroke="#0F1120" strokeWidth={1.5} />
          <circle r={11} fill={P.cheese} />
          <circle cx={-4} cy={-3} r={2.2} fill={P.pizza} />
          <circle cx={4} cy={3} r={2.2} fill={P.pizza} />
        </g>
        <g transform="translate(160 140)">
          <circle r={14} fill={P.kraft} stroke="#0F1120" strokeWidth={1.5} />
          <circle r={11} fill={P.cheese} />
          <circle cx={3} cy={-4} r={2.2} fill={P.pizza} />
          <circle cx={-3} cy={4} r={2.2} fill={P.pizza} />
        </g>
      </g>
      {showReply > 0 && (
        <g opacity={showReply}>
          <rect x={8} y={164} width={244} height={38} rx={5} fill="#FFFFFF" stroke="#0F1120" strokeWidth={1} />
          <text x={16} y={187} fontSize={9} fontWeight={600} fill="#3B4266">
            Balas…
          </text>
          <rect x={186} y={170} width={58} height={26} rx={5} fill={clicked ? '#C25E00' : P.accent} stroke="#0F1120" strokeWidth={1.6} />
          <text x={215} y={188} fontSize={13} fontWeight={900} textAnchor="middle" fill="#0F1120">
            oke
          </text>
        </g>
      )}
    </g>
  );
};

export const FlipPhone: React.FC<{tier?: Tier; s?: number}> = ({tier = 1, s = 1}) => {
  const sw = S(tier);
  return (
    <g transform={`scale(${s})`}>
      <rect x={-12} y={-46} width={24} height={44} rx={5} fill="#5A6390" stroke={P.ink} strokeWidth={sw} />
      <rect x={-8} y={-40} width={16} height={14} rx={2} fill="#BFE3F0" />
      {[0, 1, 2].map((r) => [0, 1, 2].map((c) => <rect key={`${r}${c}`} x={-7 + c * 5} y={-22 + r * 5} width={3.5} height={3} rx={1} fill="#B8B0A6" />))}
      <line x1={8} y1={-46} x2={10} y2={-66} stroke={P.ink} strokeWidth={4} strokeLinecap="round" />
    </g>
  );
};
