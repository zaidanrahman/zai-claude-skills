import React, {createContext, useContext} from 'react';
import {Easing, interpolate} from 'remotion';

export const W = 1080;
export const H = 1920;
export const FPS = 30;

// Outline tiers in SCREEN pixels (master-director: T1 focal, T2 secondary, T3 background)
export const TIER = {1: 8, 2: 4.5, 3: 2} as const;
export type Tier = 1 | 2 | 3;

export const easeIO = Easing.bezier(0.45, 0, 0.2, 1);
export const easeOut = Easing.bezier(0.1, 0.7, 0.2, 1);

/** Eased, clamped interpolation. */
export const lerp = (
  f: number,
  input: [number, number],
  output: [number, number],
  easing = easeIO,
) =>
  interpolate(f, input, output, {
    easing,
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

/** Multi-stop eased interpolation. */
export const lerpN = (f: number, input: number[], output: number[], easing = easeIO) =>
  interpolate(f, input, output, {easing, extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

// Camera zoom is shared so outlines stay a constant screen width at any zoom.
const ZoomCtx = createContext(1);
export const useZoom = () => useContext(ZoomCtx);
/** Stroke width for an outline tier, corrected for camera zoom. */
export const useTier = (t: Tier) => TIER[t] / useZoom();

/**
 * Camera. (x, y) is the world point shown at screen centre, z is zoom.
 * Children are drawn in world coordinates.
 */
export const Cam: React.FC<{x: number; y: number; z: number; rot?: number; children: React.ReactNode}> = ({
  x,
  y,
  z,
  rot = 0,
  children,
}) => (
  <ZoomCtx.Provider value={z}>
    <g transform={`translate(${W / 2} ${H / 2}) scale(${z}) rotate(${rot}) translate(${-x} ${-y})`}>{children}</g>
  </ZoomCtx.Provider>
);

/** Shared SVG filters: soft accent glow + depth blur levels. */
export const Defs: React.FC<{accent: string; frame?: number}> = ({accent, frame = 0}) => (
  <defs>
    {/* Painted texture for objects and characters: soft mottling + fine speckle, only inside the shape */}
    <filter id="tex" x="-5%" y="-5%" width="110%" height="110%">
      <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="11" result="speck" />
      <feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves="3" seed="5" result="mottle" />
      <feColorMatrix in="mottle" type="luminanceToAlpha" result="mA" />
      <feComponentTransfer in="mA" result="mA2">
        <feFuncA type="linear" slope="0.55" intercept="-0.16" />
      </feComponentTransfer>
      <feComposite in="mA2" in2="SourceAlpha" operator="in" result="shade" />
      <feColorMatrix in="speck" type="luminanceToAlpha" result="sA" />
      <feComponentTransfer in="sA" result="sA2">
        <feFuncA type="linear" slope="0.35" intercept="-0.1" />
      </feComponentTransfer>
      <feComposite in="sA2" in2="SourceAlpha" operator="in" result="grit" />
      <feMerge>
        <feMergeNode in="SourceGraphic" />
        <feMergeNode in="shade" />
        <feMergeNode in="grit" />
      </feMerge>
    </filter>
    {/* Animated film grain (seed changes every 2 frames) */}
    <filter id="grainA" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed={Math.floor(frame / 2) % 97} />
      <feColorMatrix type="saturate" values="0" />
      <feComponentTransfer>
        <feFuncA type="linear" slope="0" intercept="1" />
      </feComponentTransfer>
    </filter>
    <radialGradient id="vignette" cx="50%" cy="45%" r="75%">
      <stop offset="0.55" stopColor="#000" stopOpacity="0" />
      <stop offset="1" stopColor="#000" stopOpacity="0.5" />
    </radialGradient>
    <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur stdDeviation="14" result="b" />
      <feFlood floodColor={accent} floodOpacity="0.85" />
      <feComposite in2="b" operator="in" result="g" />
      <feMerge>
        <feMergeNode in="g" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>
    {[2, 4, 7, 12].map((s) => (
      <filter id={`blur${s}`} key={s} x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation={s} />
      </filter>
    ))}
    <filter id="grain" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="3" />
      <feColorMatrix values="0 0 0 0 0.5  0 0 0 0 0.5  0 0 0 0 0.5  0 0 0 0.07 0" />
    </filter>
  </defs>
);

/** Wrap the focal element: accent glow. */
export const Focal: React.FC<{on?: boolean; children: React.ReactNode}> = ({on = true, children}) =>
  on ? <g filter="url(#glow)">{children}</g> : <>{children}</>;

/** Painted texture on an object or character. */
export const Tex: React.FC<{children: React.ReactNode}> = ({children}) => <g filter="url(#tex)">{children}</g>;

/** Soft contact shadow on the ground. */
export const Shadow: React.FC<{x: number; y: number; w: number; o?: number}> = ({x, y, w, o = 0.35}) => (
  <ellipse cx={x} cy={y} rx={w / 2} ry={w * 0.09} fill="#000" opacity={o} filter="url(#blur4)" />
);

/** Screen-space finish: animated grain + vignette. */
export const Finish: React.FC = () => (
  <g>
    <rect width={W} height={H} filter="url(#grainA)" style={{mixBlendMode: 'soft-light'}} opacity={0.55} />
    <rect width={W} height={H} fill="url(#vignette)" />
  </g>
);

/** Depth-of-field blur (0 = sharp). */
export const Blur: React.FC<{amt: number; children: React.ReactNode}> = ({amt, children}) => {
  const levels = [0, 2, 4, 7, 12];
  const pick = levels.reduce((p, c) => (Math.abs(c - amt) < Math.abs(p - amt) ? c : p), 0);
  return pick === 0 ? <>{children}</> : <g filter={`url(#blur${pick})`}>{children}</g>;
};

/** Text that keeps a constant outline width. */
export const Label: React.FC<{
  x: number;
  y: number;
  size: number;
  fill: string;
  ink?: string;
  weight?: number;
  anchor?: 'start' | 'middle' | 'end';
  tier?: Tier;
  children: React.ReactNode;
  opacity?: number;
}> = ({x, y, size, fill, ink, weight = 800, anchor = 'middle', tier, children, opacity = 1}) => {
  const z = useZoom();
  const sw = tier ? TIER[tier] / z : 0;
  return (
    <text
      x={x}
      y={y}
      fontFamily="Inter"
      fontWeight={weight}
      fontSize={size}
      textAnchor={anchor}
      fill={fill}
      stroke={ink}
      strokeWidth={ink ? sw : 0}
      paintOrder="stroke"
      strokeLinejoin="round"
      opacity={opacity}
    >
      {children}
    </text>
  );
};
