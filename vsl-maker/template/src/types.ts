// Same shape the checkers read (scripts/check_layout.py, check_sync.py).
export type Orientation = 'horizontal' | 'vertical';

export type Panel = {id: string; x: number; y: number; w: number; h: number; marginPct?: number; bg?: string};

export type El = {
  id: string;
  type: 'text' | 'image' | 'video' | 'focal' | 'shape';
  role?: 'caption' | 'headline' | 'label' | 'price' | 'cta';
  panel?: string;
  // absolute px in the canvas; ignored when bleed is true
  x?: number; y?: number; w?: number; h?: number;
  bleed?: boolean;
  src?: string;
  text?: string;
  fontSize?: number;
  font?: 'sans' | 'serif';
  emphasis?: string[];
  plate?: boolean; // translucent backing behind text over busy footage // words drawn in the serif italic / accent
  from?: number; to?: number; // seconds, default = scene
  enter?: 'fade' | 'rise' | 'tilt' | 'none';
  punchIn?: boolean; // slow zoom on bleed video/images
  weight?: number;
  allowOverlap?: string[];
};

export type Scene = {
  id: string; beat?: string; line?: number;
  from: number; to: number;
  panels?: Panel[];
  ghost?: string; // giant faded background word
  bg?: 'dark' | 'light';
  transitionIn?: 'cut' | 'blur' | 'dip';
  elements: El[];
};

export type Doc = {
  orientation: Orientation; width?: number; height?: number; fps?: number;
  safeZonePct?: number; panelMarginPct?: number;
  audio?: {vo: string; music?: string; musicDb?: number; duckFrom?: number; duckDb?: number; sfx?: {at: number; src: string; db?: number}[]};
  brand?: {ink: string; paper: string; accent: string; sans: string; serif: string};
  scenes: Scene[];
};

export type Word = {word: string; start: number; end: number};
