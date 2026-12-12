import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Tier, useTier, Shadow} from './core';

/**
 * Stickman rig (master-director character system).
 * Feet stand at (x, y). Angles in degrees: 0 = pointing straight down,
 * positive = swinging toward the side the character faces.
 */
export type Pose = {
  lean?: number; // torso lean
  head?: number; // head tilt
  ls?: number; le?: number; // back arm shoulder / elbow (elbow is relative)
  rs?: number; re?: number; // front arm
  lh?: number; lk?: number; // back leg hip / knee (relative)
  rh?: number; rk?: number; // front leg
  sit?: boolean;
};

export type Expr = 'neutral' | 'grin' | 'O' | 'slump' | 'calm' | 'chew' | 'smirk';
export type Costume = 'hoodie' | 'tee' | 'driver';

export type CharStyle = {
  hair: string[]; // decorative hair strokes, relative to head centre (r = 34)
  costume: Costume;
  main: string; // costume colour
  legs: string; // trouser / shorts colour
  ink: string;
  skin: string; // head fill
  shoe: string;
  glasses?: boolean;
  cap?: string; // cap colour (driver)
};

const rad = (d: number) => (d * Math.PI) / 180;
const seg = (o: [number, number], ang: number, len: number, face: number): [number, number] => [
  o[0] + Math.sin(rad(ang)) * len * face,
  o[1] + Math.cos(rad(ang)) * len,
];

export type Joints = {
  head: [number, number];
  neck: [number, number];
  hip: [number, number];
  lHand: [number, number];
  rHand: [number, number];
  lElbow: [number, number];
  rElbow: [number, number];
  lKnee: [number, number];
  rKnee: [number, number];
  lFoot: [number, number];
  rFoot: [number, number];
};

const HEAD_R = 34;
const TORSO = 108;
const UPPER = 60;
const FORE = 56;
const THIGH = 60;
const SHIN = 58;

export const solve = (p: Pose, face: number): Joints => {
  const P = {lean: 0, head: 0, ls: -8, le: 0, rs: 10, re: 0, lh: -6, lk: 0, rh: 6, rk: 0, ...p};
  // Legs are solved from the feet up so the character stands on y = 0.
  const hip0: [number, number] = [0, 0];
  const lKnee = seg(hip0, P.lh, THIGH, face);
  const lFoot = seg(lKnee, P.lh + P.lk, SHIN, face);
  const rKnee = seg(hip0, P.rh, THIGH, face);
  const rFoot = seg(rKnee, P.rh + P.rk, SHIN, face);
  const lowest = P.sit ? Math.max(lKnee[1], rKnee[1]) + 4 : Math.max(lFoot[1], rFoot[1]);
  const shift = -lowest;
  const mv = (q: [number, number]): [number, number] => [q[0], q[1] + shift];
  const hip = mv(hip0);
  const neck = seg(hip, 180 + P.lean, TORSO, face);
  const head = seg(neck, 180 + P.lean + P.head, HEAD_R + 6, face);
  const sh: [number, number] = seg(hip, 180 + P.lean, TORSO - 12, face);
  const lElbow = seg(sh, P.ls, UPPER, face);
  const lHand = seg(lElbow, P.ls + P.le, FORE, face);
  const rElbow = seg(sh, P.rs, UPPER, face);
  const rHand = seg(rElbow, P.rs + P.re, FORE, face);
  return {
    head,
    neck,
    hip,
    lHand,
    rHand,
    lElbow,
    rElbow,
    lKnee: mv(lKnee),
    rKnee: mv(rKnee),
    lFoot: mv(lFoot),
    rFoot: mv(rFoot),
  };
};

const pl = (...pts: [number, number][]) => 'M' + pts.map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join(' L');

/**
 * Subtle, human-scale expressions: emotion comes from eyelids, brows and a small
 * mouth, never from oversized cartoon shapes.
 */
type FaceSpec = {lid: number; lidL?: number; brow: number; inner: number; mouth: string; open?: number; wide?: number};
const FACES: Record<Expr, FaceSpec> = {
  // lid: 0 open → 1 closed. brow: raise (px, + up). inner: inner-brow raise (worry, + up).
  neutral: {lid: 0.18, brow: 0, inner: 0, mouth: 'M-6 15 Q0 15.5 6 15'},
  grin: {lid: 0.34, brow: 1, inner: -0.5, mouth: 'M-8 13 Q0 19 8 13'}, // pleased, cheeks push lids up
  O: {lid: 0.02, brow: 4, inner: 2, mouth: '', open: 1, wide: 1}, // stunned: eyes widen, small open mouth
  slump: {lid: 0.55, brow: -1.5, inner: 3.5, mouth: 'M-7 17 Q0 14.5 7 17'}, // regret: heavy lids, worried brows
  calm: {lid: 0.38, brow: 0.5, inner: 0, mouth: 'M-7 14 Q0 17.5 7 14'},
  chew: {lid: 0.3, brow: 0.5, inner: 0, mouth: 'M-6 15 Q0 17 6 15'},
  smirk: {lid: 0.3, lidL: 0.2, brow: 1.5, inner: -0.5, mouth: 'M-7 15 Q2 17 8 11'},
};

const Face: React.FC<{expr: Expr; look: number; ink: string; skin: string; glasses?: boolean; face: number; blink: number; chew?: number}> = ({
  expr,
  look,
  ink,
  skin,
  glasses,
  face,
  blink,
  chew = 0,
}) => {
  const F = FACES[expr];
  const cx = 8 * face + look * 5; // face centre shifts toward facing side
  const eyeY = -2;
  const eyes = [-1, 1].map((side) => {
    const ex = cx + side * 11;
    const ry = (F.wide ? 5.6 : 4.8);
    const lid = Math.min(1, Math.max(blink, side === -1 && F.lidL !== undefined ? F.lidL : F.lid));
    const lidY = eyeY - ry + lid * ry * 2;
    // brow: outer end and inner end heights
    const innerX = ex - side * 5;
    const outerX = ex + side * 6;
    const baseY = eyeY - 11 - F.brow;
    return (
      <g key={side}>
        <ellipse cx={ex} cy={eyeY} rx={3.7} ry={ry} fill={ink} />
        <circle cx={ex + 1.2 * face} cy={eyeY - ry * 0.35} r={1.1} fill={skin} opacity={0.9} />
        {/* upper lid covers the top of the eye */}
        {lid > 0.02 && (
          <>
            <rect x={ex - 5} y={eyeY - ry - 1} width={10} height={Math.max(0, lidY - (eyeY - ry - 1))} fill={skin} />
            <path d={`M${ex - 4.6} ${lidY} Q${ex} ${lidY - 1.2} ${ex + 4.6} ${lidY}`} stroke={ink} strokeWidth={1.8} fill="none" strokeLinecap="round" />
          </>
        )}
        <path d={`M${innerX} ${baseY - F.inner} Q${(innerX + outerX) / 2} ${baseY - F.inner * 0.4 - 1.5} ${outerX} ${baseY + 0.6}`} stroke={ink} strokeWidth={2.4} fill="none" strokeLinecap="round" />
      </g>
    );
  });
  const mouthY = chew ? Math.sin(chew) * 1.5 : 0;
  return (
    <g>
      {eyes}
      {/* nose: a small hook toward the facing side */}
      <path d={`M${cx + 2 * face} 3 Q${cx + 6 * face} 8 ${cx + 1 * face} 9`} stroke={ink} strokeWidth={1.8} fill="none" strokeLinecap="round" opacity={0.8} />
      {F.open ? (
        <ellipse cx={cx} cy={16} rx={3.4} ry={4.4} fill={ink} />
      ) : (
        <path d={F.mouth} transform={`translate(${cx} ${mouthY})`} stroke={ink} strokeWidth={2.4} fill="none" strokeLinecap="round" />
      )}
      {glasses && (
        <g stroke={ink} strokeWidth={2.4} fill="none">
          <rect x={cx - 19} y={-9} width={16} height={12} rx={3} />
          <rect x={cx + 3} y={-9} width={16} height={12} rx={3} />
          <path d={`M${cx - 3} -4 L${cx + 3} -4`} />
          <path d={`M${cx - 19 * face} -5 L${cx - 30 * face} -7`} />
        </g>
      )}
    </g>
  );
};

/** A limb drawn as a thick costume tube with an outline. */
const Tube: React.FC<{d: string; w: number; color: string; ink: string; ow: number}> = ({d, w, color, ink, ow}) => (
  <>
    <path d={d} stroke={ink} strokeWidth={w + ow * 2} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <path d={d} stroke={color} strokeWidth={w} fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </>
);

export const Stickman: React.FC<{
  x: number;
  y: number;
  s?: number;
  face?: 1 | -1;
  pose?: Pose;
  expr?: Expr;
  look?: number;
  back?: boolean; // seen from behind: no face
  tier?: Tier;
  st: CharStyle;
  rHandItem?: React.ReactNode; // drawn at the front hand
  lHandItem?: React.ReactNode;
  sunglasses?: boolean;
}> = ({x, y, s = 1, face = 1, pose = {}, expr = 'neutral', look = 0, back, tier = 2, st, rHandItem, lHandItem, sunglasses}) => {
  const ow = useTier(tier) / s;
  const frame = useCurrentFrame();
  // natural blink: ~3 frames every 3–4 s, offset per character position
  const period = 100 + (Math.abs(Math.round(x)) % 23);
  const ph = (frame + Math.abs(Math.round(x * 7))) % period;
  const blink = ph < 2 ? 1 : ph < 4 ? 0.6 : 0;
  const J = solve(pose, face);
  const STICK = 9;
  const ink = st.ink;
  const lArm = pl(sh(J), J.lElbow, J.lHand);
  const rArm = pl(sh(J), J.rElbow, J.rHand);
  const lLeg = pl(J.hip, J.lKnee, J.lFoot);
  const rLeg = pl(J.hip, J.rKnee, J.rFoot);
  const sleeveL = st.costume === 'hoodie' ? lArm : pl(sh(J), mid(sh(J), J.lElbow, 0.7));
  const sleeveR = st.costume === 'hoodie' ? rArm : pl(sh(J), mid(sh(J), J.rElbow, 0.7));
  const shortLegs = st.costume === 'tee';
  const pantL = shortLegs ? pl(J.hip, mid(J.hip, J.lKnee, 0.75)) : lLeg;
  const pantR = shortLegs ? pl(J.hip, mid(J.hip, J.rKnee, 0.75)) : rLeg;
  const torsoW = 54;
  const dx = J.neck[0] - J.hip[0];
  const dy = J.neck[1] - J.hip[1];
  const len = Math.hypot(dx, dy);
  const nx = (-dy / len) * (torsoW / 2);
  const ny = (dx / len) * (torsoW / 2);
  const t0 = mid(J.hip, J.neck, 0.0);
  const t1 = mid(J.hip, J.neck, 0.9);
  const torso = `M${t1[0] + nx * 0.85} ${t1[1] + ny * 0.85} L${t1[0] - nx * 0.85} ${t1[1] - ny * 0.85} L${t0[0] - nx} ${t0[1] - ny} Q${t0[0]} ${t0[1] + 10} ${t0[0] + nx} ${t0[1] + ny} Z`;

  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {!pose.sit && <Shadow x={(J.lFoot[0] + J.rFoot[0]) / 2} y={Math.max(J.lFoot[1], J.rFoot[1])} w={130} />}
      <g filter="url(#tex)">
      {/* back limbs */}
      <path d={lLeg} stroke={ink} strokeWidth={STICK} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <Tube d={pantL} w={22} color={st.legs} ink={ink} ow={ow} />
      <ellipse cx={J.lFoot[0] + 8 * face} cy={J.lFoot[1] - 4} rx={17} ry={8} fill={st.shoe} stroke={ink} strokeWidth={ow} />
      <path d={lArm} stroke={ink} strokeWidth={STICK} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <Tube d={sleeveL} w={20} color={st.main} ink={ink} ow={ow} />
      <circle cx={J.lHand[0]} cy={J.lHand[1]} r={8} fill={st.skin} stroke={ink} strokeWidth={ow} />
      {lHandItem && <g transform={`translate(${J.lHand[0]} ${J.lHand[1]})`}>{lHandItem}</g>}
      {/* hood behind the neck */}
      {st.costume === 'hoodie' && <circle cx={J.neck[0] - 6 * face} cy={J.neck[1] + 4} r={24} fill={st.main} stroke={ink} strokeWidth={ow} />}
      {/* torso */}
      <path d={torso} fill={st.main} stroke={ink} strokeWidth={ow} strokeLinejoin="round" />
      {st.costume === 'hoodie' && (
        <path d={pl(mid(J.hip, J.neck, 0.85), mid(J.hip, J.neck, 0.2))} stroke={ink} strokeWidth={ow * 0.6} opacity={0.6} />
      )}
      {st.costume === 'driver' && (
        <rect x={J.neck[0] + 6 * face - 7} y={J.neck[1] + 26} width={14} height={11} rx={2} fill="#F2E8D5" stroke={ink} strokeWidth={ow * 0.6} />
      )}
      {/* front leg */}
      <path d={rLeg} stroke={ink} strokeWidth={STICK} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <Tube d={pantR} w={22} color={st.legs} ink={ink} ow={ow} />
      <ellipse cx={J.rFoot[0] + 8 * face} cy={J.rFoot[1] - 4} rx={17} ry={8} fill={st.shoe} stroke={ink} strokeWidth={ow} />
      {/* head */}
      <g transform={`translate(${J.head[0]} ${J.head[1]})`}>
        {!back && <ellipse cx={-32 * face} cy={3} rx={6} ry={8.5} fill={st.skin} stroke={ink} strokeWidth={ow * 0.7} />}
        <circle r={34} fill={st.skin} stroke={ink} strokeWidth={ow} />
        {!back && <path d={`M${-26 * face} 0 Q${-22 * face} 4 ${-25 * face} 6`} stroke={ink} strokeWidth={1.4} fill="none" opacity={0.6} />}
        {st.hair.map((d, i) => (
          <path key={i} d={d} transform={face === -1 ? 'scale(-1 1)' : undefined} stroke={ink} strokeWidth={3.4} fill="none" strokeLinecap="round" />
        ))}
        {st.cap && (
          <g transform={face === -1 ? 'scale(-1 1)' : undefined}>
            <path d="M-34 -8 Q-32 -40 0 -40 Q32 -40 34 -8 Z" fill={st.cap} stroke={ink} strokeWidth={ow} />
            <path d="M14 -10 L52 -6 Q52 0 14 -2 Z" fill={st.cap} stroke={ink} strokeWidth={ow} />
          </g>
        )}
        {!back && <Face expr={expr} look={look} ink={ink} skin={st.skin} glasses={st.glasses} face={face} blink={blink} chew={expr === 'chew' ? frame * 0.8 : 0} />}
        {!back && sunglasses && (
          <g transform={`translate(${8 * face} 2)`}>
            <path d="M-22 -10 H22 V0 Q22 6 12 6 Q4 6 3 -2 H-3 Q-4 6 -12 6 Q-22 6 -22 0 Z" fill={ink} />
          </g>
        )}
      </g>
      {/* front arm on top */}
      <path d={rArm} stroke={ink} strokeWidth={STICK} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <Tube d={sleeveR} w={20} color={st.main} ink={ink} ow={ow} />
      <circle cx={J.rHand[0]} cy={J.rHand[1]} r={8} fill={st.skin} stroke={ink} strokeWidth={ow} />
      </g>
      {rHandItem && <g transform={`translate(${J.rHand[0]} ${J.rHand[1]})`}>{rHandItem}</g>}
    </g>
  );
};

function sh(J: Joints): [number, number] {
  return mid(J.hip, J.neck, 0.89);
}
function mid(a: [number, number], b: [number, number], t: number): [number, number] {
  return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
}

/** Blend two poses (for animating actions). */
export const mixPose = (a: Pose, b: Pose, t: number): Pose => {
  const out: Pose = {sit: b.sit ?? a.sit};
  const keys: (keyof Pose)[] = ['lean', 'head', 'ls', 'le', 'rs', 're', 'lh', 'lk', 'rh', 'rk'];
  for (const k of keys) {
    const va = (a[k] as number | undefined) ?? DEF[k];
    const vb = (b[k] as number | undefined) ?? DEF[k];
    (out as Record<string, unknown>)[k] = va + (vb - va) * t;
  }
  return out;
};
const DEF: Record<string, number> = {lean: 0, head: 0, ls: -8, le: 0, rs: 10, re: 0, lh: -6, lk: 0, rh: 6, rk: 0};
