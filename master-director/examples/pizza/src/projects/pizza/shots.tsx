import React from 'react';
import {Cam, Focal, Label, easeOut, lerp, lerpN, useTier} from '../../toolkit/core';
import {Stickman, mixPose} from '../../toolkit/Stickman';
import {City, Dorm, ForumPost, House, Museum} from './worlds';
import {Coin, FlipPhone, Pizza, Stack} from './props';
import {KAMU, LASZLO, P} from './style';
import {DesertProps, Kitchen} from './details';

export type ShotProps = {f: number; d: number};
const T = (t: 1 | 2 | 3) => useTier(t);

/* ═════════ Scene 1: Museum (hook) ═════════ */
export const S1A: React.FC<ShotProps> = ({f, d}) => {
  const spot = lerp(f, [0, 6], [0.25, 1], easeOut);
  const z = lerp(f, [0, d], [4.2, 1.0]);
  const x = lerp(f, [0, d], [540, 560]);
  const y = lerp(f, [0, d], [1092, 1010]);
  return (
    <Cam x={x} y={y} z={z}>
      <Museum spot={spot} mood="hook" plaqueLit={lerp(f, [2, 8], [0, 1])} plaqueTier={f < d * 0.45 ? 1 : 3} plaqueFocal={f < d * 0.45} boxTier={f < d * 0.45 ? 2 : 1} boxFocal={f >= d * 0.45} />
    </Cam>
  );
};

export const S1B: React.FC<ShotProps> = ({f}) => {
  const rack = lerp(f, [0, 14], [0, 1]);
  const turn = lerp(f, [6, 16], [0, 1]);
  return (
    <Cam x={lerp(f, [0, 40], [640, 660])} y={1020} z={1.55}>
      <Museum
        spot={1}
        mood="hook"
        plaqueLit={1}
        boxTier={2}
        boxFocal={false}
        boxBlur={rack * 6}
        kamu={{x: 760, tier: 1, focal: rack > 0.5, blur: (1 - rack) * 6, expr: turn > 0.6 ? 'smirk' : 'neutral', look: -turn * 0.4, face: -1, pose: {head: -6 * turn, rs: 20, ls: -10}}}
      />
    </Cam>
  );
};

/* ═════════ Scene 2: Dorm, May 2010 ═════════ */
const sitBase = {lean: 14, rs: 60, re: 30, ls: 50, le: 30};
const typing = (f: number) => ({...sitBase, re: 30 + Math.sin(f * 0.9) * 6, le: 30 + Math.cos(f * 0.9) * 6});

export const S2A: React.FC<ShotProps> = ({f}) => (
  <Cam x={835} y={470} z={4.4}>
    <Dorm lamp={0} screen={<ForumPost reveal={0} highlight={0} />} kamu={{pose: typing(f), expr: 'neutral', tier: 3, focal: false}} calendar={{flip: lerp(f, [3, 14], [0, 1]), tier: 1, focal: f > 10}} />
  </Cam>
);

export const S2B: React.FC<ShotProps> = ({f, d}) => (
  <Cam x={lerp(f, [0, d], [790, 800])} y={865} z={3.4}>
    <Dorm lamp={0} screen={<FocalScreen><ForumPost reveal={lerp(f, [0, d * 0.8], [0.05, 0.7])} highlight={0} /></FocalScreen>} kamu={{pose: typing(f), expr: 'neutral', tier: 3, focal: false}} monitorTier={2} />
  </Cam>
);
const FocalScreen: React.FC<{children: React.ReactNode}> = ({children}) => <>{children}</>;

export const S2C: React.FC<ShotProps> = ({f, d}) => {
  const punch = Math.round(d * 0.35);
  const z = f < punch ? lerp(f, [0, punch], [4.6, 5.0]) : lerp(f, [punch, punch + 5], [5.0, 7.2], easeOut);
  return (
    <Cam x={lerp(f, [punch, punch + 5], [810, 839])} y={lerp(f, [punch, punch + 5], [880, 856])} z={z}>
      <Dorm lamp={0} screen={<ForumPost reveal={lerp(f, [0, d * 0.7], [0.72, 1])} highlight={f >= punch ? 1 : 0} />} kamu={{pose: typing(f), expr: 'neutral', tier: 3, focal: false}} monitorTier={3} />
    </Cam>
  );
};

export const S2D: React.FC<ShotProps> = ({f, d}) => {
  const z = lerp(f, [0, d], [1.15, 1.6]);
  return (
    <Cam x={lerp(f, [0, d], [660, 620])} y={lerp(f, [0, d], [900, 880])} z={z}>
      <Dorm
        lamp={0}
        screen={<ForumPost reveal={1} highlight={1} />}
        kamu={{pose: mixPose(typing(f), {lean: 24, rs: 70, re: 40, ls: 60, le: 40}, lerp(f, [0, 20], [0, 1])), expr: 'neutral', look: 0.3, tier: 1, focal: true}}
        extra={
          <Label x={660} y={700} size={64} fill={P.accent} ink={P.ink} tier={1} opacity={lerp(f, [4, 10], [0, 1])}>
            19 th
          </Label>
        }
      />
    </Cam>
  );
};

export const S2E: React.FC<ShotProps> = ({f, d}) => {
  const click = Math.round(d * 0.55);
  const clicked = f >= click;
  return (
    <Cam x={lerp(f, [0, d], [700, 760])} y={lerp(f, [0, d], [880, 900])} z={lerp(f, [0, d], [2.3, 2.6])}>
      <Dorm
        lamp={0}
        screen={<ForumPost reveal={1} highlight={1} showReply={1} clicked={clicked} />}
        kamu={{pose: {...sitBase, lean: 22, rs: clicked ? 74 : 70, re: 34}, expr: clicked ? 'grin' : 'neutral', look: 0.4, tier: 2, focal: false, blur: 2}}
        monitorTier={1}
      />
    </Cam>
  );
};

export const S2F: React.FC<ShotProps> = ({f, d}) => {
  const up = lerp(f, [0, 10], [0, 1]);
  return (
    <Cam x={lerp(f, [0, d], [465, 475])} y={800} z={2.2}>
      <Dorm
        lamp={0}
        screen={<ForumPost reveal={1} highlight={0} showReply={1} clicked />}
        kamu={{
          pose: mixPose({...sitBase, lean: 6}, {lean: 0, rs: 150, re: 140, ls: 20, le: 20, head: -4}, up),
          expr: 'neutral',
          look: -0.2,
          tier: 2,
          focal: false,
          rItem: (
            <g transform="translate(4 18) rotate(-10)">
              <Focal on>
                <FlipPhone tier={1} />
              </Focal>
            </g>
          ),
        }}
        extra={
          <g opacity={lerp(f, [8, 14], [0, 1])}>
            <rect x={268} y={600} width={190} height={64} rx={32} fill={P.paper} stroke={P.ink} strokeWidth={T(2)} />
            <text x={363} y={642} fontFamily="Inter" fontWeight={900} fontSize={26} textAnchor="middle" fill={P.ink}>
              Papa John&apos;s
            </text>
          </g>
        }
      />
    </Cam>
  );
};

/* ═════════ Scene 3: Jacksonville ═════════ */
export const S3A: React.FC<ShotProps> = ({f, d}) => {
  const dx = lerp(f, [0, d], [100, 500]);
  const walk = Math.sin(f * 0.5);
  return (
    <Cam x={dx + 80} y={1000} z={1.15}>
      <House
        driverX={dx}
        driverPose={{rs: 70, re: -70, ls: -10, lh: -14 * walk, rh: 14 * walk, lk: 10, rk: 10}}
        boxesTier={1}
        boxesFocal
        door={lerp(f, [d * 0.5, d * 0.85], [0, 1])}
      />
    </Cam>
  );
};

export const S3B: React.FC<ShotProps> = ({f}) => {
  const slide = lerp(f, [0, 10], [140, 0], easeOut);
  return (
    <g>
      <rect width={1080} height={1920} fill="#2A2440" />
      <circle cx={760} cy={500} r={500} fill="#FFC870" opacity={0.12} />
      <Cam x={540} y={760} z={1.4}>
        <g transform={`translate(0 ${slide})`}>
          {/* hand */}
          <path d="M1100 1240 L700 1060" stroke={P.ink} strokeWidth={22} strokeLinecap="round" />
          <circle cx={690} cy={1055} r={30} fill={P.paper} stroke={P.ink} strokeWidth={T(2)} />
          {/* receipt */}
          <g transform="rotate(-6 540 800)">
            <Focal on>
              <path d="M360 420 H720 V1020 L690 1000 L660 1020 L630 1000 L600 1020 L570 1000 L540 1020 L510 1000 L480 1020 L450 1000 L420 1020 L390 1000 L360 1020 Z" fill={P.paper} stroke={P.ink} strokeWidth={T(1)} />
            </Focal>
            <text x={540} y={500} fontFamily="Inter" fontWeight={900} fontSize={34} textAnchor="middle" fill={P.ink}>
              PIZZA DELIVERY
            </text>
            <text x={540} y={540} fontFamily="Inter" fontWeight={600} fontSize={22} textAnchor="middle" fill={P.slate}>
              22 / 05 / 2010
            </text>
            {['2x Large Pizza', 'Delivery'].map((t, i) => (
              <text key={t} x={390} y={620 + i * 44} fontFamily="Inter" fontWeight={600} fontSize={26} fill={P.ink}>
                {t}
              </text>
            ))}
            <line x1={390} y1={730} x2={690} y2={730} stroke={P.ink} strokeWidth={2} strokeDasharray="8 6" />
            {[...Array(28)].map((_, i) => (
              <rect key={i} x={420 + i * 9.5} y={880} width={(i * 7) % 3 === 0 ? 5 : 2.5} height={60} fill={P.ink} />
            ))}
            <text x={390} y={800} fontFamily="Inter" fontWeight={900} fontSize={34} fill={P.ink}>
              TOTAL
            </text>
            <Label x={690} y={820} size={86} fill={P.accent} ink={P.ink} tier={1} anchor="end">
              $25
            </Label>
          </g>
        </g>
      </Cam>
    </g>
  );
};

/* ═════════ Scene 4: Dorm, later (lamp on) ═════════ */
export const S4A: React.FC<ShotProps> = ({f, d}) => {
  const pour = lerp(f, [6, d * 0.7], [0, 1]);
  const pile = 30 + pour * 60;
  return (
    <Cam x={lerp(f, [0, d], [770, 800])} y={lerp(f, [0, d], [900, 990])} z={lerp(f, [0, d], [1.9, 2.4])}>
      <Dorm
        lamp={1}
        screen={
          <g fontFamily="Inter">
            <rect width={260} height={210} fill="#E7F4EA" />
            <text x={130} y={70} fontSize={14} fontWeight={700} textAnchor="middle" fill="#3B4266">
              Wallet
            </text>
            <text x={130} y={120} fontSize={34} fontWeight={900} textAnchor="middle" fill="#1E6B3A">
              +10.000 BTC
            </text>
          </g>
        }
        kamu={{pose: {...sitBase, lean: 18}, expr: 'grin', look: 0.3, tier: 3, focal: false, blur: 2}}
        extra={
          <g>
            {[...Array(8)].map((_, i) => {
              const t = (pour * 8 - i) % 1;
              const vis = pour * 8 > i && pour < 0.98;
              return vis ? (
                <g key={i} transform={`translate(${800 + (i % 3) * 8 - 8} ${790 + t * 190})`}>
                  <Coin r={9} tier={2} />
                </g>
              ) : null;
            })}
            <g transform="translate(800 1000)">
              <Focal on>
                <Stack size={pile} tier={1} />
              </Focal>
            </g>
            <Label x={800} y={1000 - pile * 0.62 - 26} size={38} fill={P.accent} ink={P.ink} tier={1} opacity={lerp(f, [d * 0.55, d * 0.7], [0, 1])}>
              ≈ $41
            </Label>
          </g>
        }
      />
    </Cam>
  );
};

export const S4B: React.FC<ShotProps> = ({f, d}) => {
  const turn = lerp(f, [0, 10], [0, 1]);
  const punch = Math.round(d * 0.7);
  const z = f < punch ? 2.0 : lerp(f, [punch, punch + 5], [2.0, 2.35], easeOut);
  return (
    <g>
      <rect width={1080} height={1920} fill={P.night} />
      <circle cx={540} cy={820} r={560} fill="#FFC870" opacity={0.16} />
      <Cam x={540} y={1110} z={z}>
        <Stickman
          x={430}
          y={1330}
          s={1.6}
          face={1}
          st={KAMU}
          tier={2}
          expr="grin"
          look={-0.6 * turn}
          pose={{rs: 90 * turn + 10, re: -50 * turn, ls: -10}}
          rHandItem={
            <g transform="translate(10 -60) scale(0.8)" opacity={turn}>
              <Focal on>
                <g>
                  <rect x={-70} y={-120} width={140} height={250} rx={20} fill="#20253F" stroke={P.ink} strokeWidth={T(1)} />
                  <rect x={-60} y={-104} width={120} height={214} rx={10} fill={P.paper} />
                  <circle cx={0} cy={-50} r={26} fill={P.slate} />
                  <text x={0} y={-6} fontFamily="Inter" fontWeight={800} fontSize={15} textAnchor="middle" fill={P.ink}>
                    @alphacuan
                  </text>
                  <rect x={-46} y={18} width={92} height={36} rx={9} fill={P.accent} stroke={P.ink} strokeWidth={T(1) * 0.7} />
                  <text x={0} y={43} fontFamily="Inter" fontWeight={900} fontSize={18} textAnchor="middle" fill={P.ink}>
                    Follow
                  </text>
                </g>
              </Focal>
            </g>
          }
        />
      </Cam>
    </g>
  );
};

export const S4C: React.FC<ShotProps> = ({f, d}) => {
  const open = lerp(f, [4, 18], [0, 1]);
  const camY = lerp(f, [6, d], [830, 1000]);
  return (
    <g>
      <rect width={1080} height={1920} fill={P.night} />
      <circle cx={760} cy={560} r={600} fill="#FFC870" opacity={0.14} />
      <Cam x={560} y={camY} z={1.6}>
        {/* arm + hand, big */}
        <path d="M-100 980 L380 820" stroke={P.ink} strokeWidth={26} strokeLinecap="round" />
        <path d="M-100 980 L300 846" stroke={P.teal} strokeWidth={70} strokeLinecap="round" />
        <g transform="translate(520 820)">
          <path d={`M-150 -10 Q-150 ${90 - open * 20} -40 ${110} Q90 ${120} 160 ${40 + open * 30} L170 ${-10 + open * 40}`} fill={P.paper} stroke={P.ink} strokeWidth={T(2)} strokeLinejoin="round" />
          {[0, 1, 2, 3].map((i) => (
            <path key={i} d={`M${-70 + i * 50} 0 Q${-60 + i * 50} ${-60 + open * 70} ${-40 + i * 50 + open * 20} ${-40 + open * 80}`} stroke={P.ink} strokeWidth={30} fill="none" strokeLinecap="round" />
          ))}
          {[0, 1, 2, 3].map((i) => (
            <path key={`f${i}`} d={`M${-70 + i * 50} 0 Q${-60 + i * 50} ${-60 + open * 70} ${-40 + i * 50 + open * 20} ${-40 + open * 80}`} stroke={P.paper} strokeWidth={30 - T(2) * 2} fill="none" strokeLinecap="round" />
          ))}
        </g>
        {/* coins falling */}
        <Focal on>
          <g>
            {[...Array(12)].map((_, i) => {
              const start = 6 + i * 3;
              const t = Math.max(0, f - start);
              const y = 800 + t * t * 0.9 + (i % 3) * 12;
              const x = 440 + (i % 4) * 45 + Math.sin(i) * 14;
              return (
                <g key={i} transform={`translate(${x} ${y}) rotate(${t * 12 * (i % 2 ? 1 : -1)})`}>
                  <Coin r={22} tier={1} />
                </g>
              );
            })}
          </g>
        </Focal>
      </Cam>
    </g>
  );
};

/* ═════════ Scene 5: Desert highway ═════════ */
export const S5A: React.FC<ShotProps> = ({f}) => {
  const far = -f * 2;
  const near = -f * 14;
  const icons = ['⛽', 'MOTEL', '🍔'];
  return (
    <g transform="translate(0 -230)">
      <rect y={-300} width={1080} height={2500} fill="#F4D9A6" />
      <circle cx={820} cy={420} r={90} fill="#FFF1C9" stroke={P.ink} strokeWidth={2} />
      <g transform={`translate(${far % 900} 0)`}>
        {[0, 1, 2].map((k) => (
          <path key={k} d={`M${-900 + k * 900} 1040 L${-760 + k * 900} 860 H${-560 + k * 900} L${-480 + k * 900} 1040 Z M${-380 + k * 900} 1040 L${-300 + k * 900} 930 H${-160 + k * 900} L${-100 + k * 900} 1040 Z`} fill={P.kraft} stroke={P.ink} strokeWidth={2} />
        ))}
      </g>
      <rect y={1040} width={1080} height={880} fill="#D9B77E" />
      <DesertProps offset={-f * 9} />
      <rect y={1180} width={1080} height={220} fill="#3B4266" />
      <g transform={`translate(${near % 240} 0)`}>
        {[...Array(8)].map((_, i) => (
          <rect key={i} x={-240 + i * 240} y={1284} width={120} height={12} fill={P.paper} />
        ))}
      </g>
      {/* car */}
      <g transform={`translate(560 ${1300 + Math.sin(f * 0.8) * 2})`}>
        <path d="M-280 0 V-90 Q-260 -170 -130 -185 L90 -185 Q190 -170 240 -95 L300 -85 V0 Z" fill={P.teal} stroke={P.ink} strokeWidth={4.5} />
        <rect x={-190} y={-165} width={150} height={70} rx={10} fill="#BFE3F0" stroke={P.ink} strokeWidth={3} />
        <rect x={-20} y={-165} width={140} height={70} rx={10} fill="#BFE3F0" stroke={P.ink} strokeWidth={3} />
        <circle cx={-170} cy={0} r={44} fill={P.ink} />
        <circle cx={180} cy={0} r={44} fill={P.ink} />
        <circle cx={-170} cy={0} r={16} fill="#B8B0A6" />
        <circle cx={180} cy={0} r={16} fill="#B8B0A6" />
      </g>
      {/* Kamu in the window (focal) */}
      <clipPath id="carwin">
        <rect x={0} y={-400} width={1080} height={1612} />
      </clipPath>
      <Focal on>
        <g clipPath="url(#carwin)">
          <Stickman x={480} y={1330} s={1.2} face={1} st={KAMU} tier={1} expr="grin" sunglasses pose={{sit: true, lh: 80, lk: -80, rh: 80, rk: -80, ls: -150, le: 20, rs: 30}} />
        </g>
      </Focal>
      <rect x={300} y={1210} width={540} height={90} fill={P.teal} stroke={P.ink} strokeWidth={4.5} />
      {/* coin trail turning into trip icons */}
      {[...Array(9)].map((_, i) => {
        const age = (f + i * 6) % 54;
        const x = 290 - age * 9;
        const y = 1060 - Math.sin(age * 0.12) * 60;
        const asIcon = age > 26;
        return asIcon ? (
          <g key={i} transform={`translate(${x} ${y})`} opacity={1 - age / 60}>
            <rect x={-46} y={-26} width={92} height={46} rx={10} fill={P.paper} stroke={P.ink} strokeWidth={3} />
            <text y={6} fontFamily="Inter" fontWeight={900} fontSize={i % 3 === 1 ? 20 : 18} textAnchor="middle" fill={P.ink}>
              {icons[i % 3] === '⛽' ? 'GAS' : icons[i % 3] === '🍔' ? 'FOOD' : 'MOTEL'}
            </text>
          </g>
        ) : (
          <g key={i} transform={`translate(${x} ${y})`}>
            <Coin r={16} tier={1} />
          </g>
        );
      })}
      {/* heat shimmer */}
      <rect y={1020} width={1080} height={40} fill="#FFF1C9" opacity={0.25} />
    </g>
  );
};

/* ═════════ Scene 6: City ═════════ */
const OVERCAST: [string, string] = ['#7E86A6', '#B7B9C8'];
const GOLDEN: [string, string] = ['#3B2D5C', '#F2A65A'];
const DUSK: [string, string] = ['#141A36', '#4A5A8A'];

export const S6A: React.FC<ShotProps> = ({f}) => (
  <Cam x={300} y={1110} z={1}>
    <City sky={OVERCAST} stackSize={60} stackTier={2} stackFocal={false} billboard="2018" billboardFocal={f > 4} haze={0} kamu={{x: 640, s: 0.55}} />
  </Cam>
);

export const S6B: React.FC<ShotProps> = ({f, d}) => {
  const size = lerp(f, [4, d * 0.8], [60, 480]);
  return (
    <Cam x={460} y={lerp(f, [4, d], [1170, 1110])} z={lerp(f, [0, d], [1.1, 1.0])}>
      <City
        sky={OVERCAST}
        stackSize={size}
        stackTier={1}
        stackFocal
        billboard="2018"
        billboardFocal={false}
        haze={0.06}
        tag={{text: '$83 juta', focal: true, y: 1300 - size * 0.62 - 50, size: 76}}
        kamu={{x: 200, s: 0.55, expr: 'O', look: 0.6, pose: {head: -10}}}
      />
    </Cam>
  );
};

export const S6C: React.FC<ShotProps> = ({f, d}) => {
  const size = lerp(f, [0, d * 0.7], [480, 1800]);
  const sky: [string, string] = [mixHex(OVERCAST[0], GOLDEN[0], lerp(f, [0, d * 0.6], [0, 1])), mixHex(OVERCAST[1], GOLDEN[1], lerp(f, [0, d * 0.6], [0, 1]))];
  return (
    <Cam x={540} y={lerp(f, [0, d], [1110, 640])} z={lerp(f, [0, d], [1.0, 0.42])}>
      <City sky={sky} stackSize={size} stackTier={1} stackFocal billboard="2025" billboardFocal={false} haze={0.12} flag={lerp(f, [d * 0.6, d * 0.8], [0, 1])} kamu={{x: 160, s: 0.55, expr: 'O', look: 0.6}} />
    </Cam>
  );
};

export const S6D: React.FC<ShotProps> = ({f, d}) => {
  // Dolly zoom: Kamu stays the same size; the background behind him stretches.
  const bg = lerp(f, [0, d], [1.0, 1.4]);
  return (
    <g>
      <rect width={1080} height={1920} fill={GOLDEN[1]} />
      <g transform={`translate(540 380) scale(${bg}) translate(-540 -380)`}>
        <rect x={-400} y={-400} width={1900} height={1500} fill="#4B3766" />
        <g transform="translate(540 1500)">
          <Stack size={1700} tier={2} />
        </g>
        <Focal on>
          <g>
            <Label x={540} y={420} size={104} fill={P.accent} ink={P.ink} tier={1}>
              $1,1 miliar
            </Label>
          </g>
        </Focal>
      </g>
      <Cam x={540} y={1120} z={1.5}>
        <Stickman x={540} y={1330} s={1.4} face={1} st={KAMU} tier={2} expr="O" look={0.2} pose={{head: -14, rs: 8, ls: -8}} />
      </Cam>
      <rect width={1080} height={1920} fill="#000" opacity={lerp(f, [0, 6], [0.25, 0])} />
    </g>
  );
};

export const S6E: React.FC<ShotProps> = ({f, d}) => {
  const drop = lerp(f, [8, 22], [0, 1], easeOut);
  const size = 1250 - drop * 450; // 1,1 miliar → 463 juta (~0.42 of the area)
  const shake = f > 20 && f < 26 ? Math.sin(f * 3) * 6 : 0;
  const sky: [string, string] = [mixHex(GOLDEN[0], DUSK[0], drop), mixHex(GOLDEN[1], DUSK[1], drop)];
  return (
    <Cam x={540 + shake} y={lerp(f, [0, d], [980, 1030])} z={0.7}>
      <City
        sky={sky}
        stackSize={size}
        stackTier={1}
        stackFocal
        crack={lerp(f, [18, 30], [0, 1])}
        billboard="2026"
        billboardFocal={false}
        haze={0.06}
        dust={lerpN(f, [18, 24, d], [0, 0.9, 0.3])}
        tag={{text: '$463 juta', focal: true, y: 1300 - size * 0.62 - 90, size: 120, x: 420}}
        billboardX={780}
        billboardSub="8 DES"
        kamu={{x: 200, s: 0.8, expr: 'slump', pose: {head: 6}}}
      />
    </Cam>
  );
};

/* ═════════ Scene 7: Laszlo's kitchen ═════════ */
export const S7A: React.FC<ShotProps> = ({f}) => {
  const bite = lerpN(f, [0, 10, 16, 24], [0, 1, 0, 0]);
  const shrug = lerp(f, [26, 38], [0, 1]);
  return (
    <g>
      <rect width={1080} height={1920} fill="#F2E1C2" />
      <rect x={340} y={420} width={400} height={420} fill="#FFF6E0" stroke={P.ink} strokeWidth={2} />
      <line x1={340} y1={630} x2={740} y2={630} stroke={P.ink} strokeWidth={2} />
      <circle cx={640} cy={520} r={50} fill="#FFE2A8" />
      <g filter="url(#blur4)">
        <Kitchen />
      </g>
      <rect x={0} y={1180} width={1080} height={740} fill={P.kraft} stroke={P.ink} strokeWidth={2} />
      <rect x={0} y={1180} width={1080} height={30} fill={P.kraftDark} />
      {[...Array(6)].map((_, i) => (
        <line key={i} x1={i * 200 + 40} y1={1220} x2={i * 200 + 40} y2={1920} stroke={P.kraftDark} strokeWidth={2} opacity={0.6} />
      ))}
      <Cam x={540} y={1130} z={1.15}>
        <Focal on>
          <Stickman
            x={540}
            y={1360}
            s={1.7}
            face={1}
            st={LASZLO}
            tier={1}
            expr={bite > 0.5 ? 'chew' : shrug > 0.5 ? 'calm' : 'calm'}
            pose={mixPose({rs: 150 - bite * 20, re: 150, ls: -8}, {rs: 70, re: -80, ls: -70, le: 80, head: 6}, shrug)}
            rHandItem={
              <g transform="rotate(-30)">
                <path d="M0 0 L60 -24 L50 18 Z" fill={P.cheese} stroke={P.ink} strokeWidth={T(2)} />
                <circle cx={36} cy={-4} r={6} fill={P.pizza} />
              </g>
            }
          />
        </Focal>
      </Cam>
    </g>
  );
};

/* ═════════ Scene 8: Museum (regret) ═════════ */
export const S8A: React.FC<ShotProps> = ({f, d}) => (
  <Cam x={600} y={lerp(f, [0, d], [1040, 1060])} z={lerp(f, [0, d], [0.95, 1.15])}>
    <Museum spot={0.55} mood="regret" plaqueLit={0} boxTier={2} boxFocal={false} kamu={{x: 720, tier: 1, focal: true, expr: 'slump', face: -1, pose: {lean: 10, head: 14, rs: -4, ls: 4}}} />
  </Cam>
);

export const S8B: React.FC<ShotProps> = ({f, d}) => {
  const rack = lerp(f, [0, 16], [0, 1]);
  return (
    <Cam x={lerp(f, [0, d], [620, 545])} y={lerp(f, [0, d], [1060, 1092])} z={lerp(f, [0, d], [2.2, 4.2])}>
      <Museum
        spot={0.55}
        mood="regret"
        plaqueLit={0}
        plaqueTier={rack > 0.5 ? 1 : 3}
        plaqueFocal={false}
        boxTier={2}
        boxFocal={false}
        kamu={{x: 720, tier: rack > 0.5 ? 2 : 1, focal: rack < 0.5, blur: rack * 7, expr: 'slump', face: -1, pose: {lean: 10, head: 14}}}
      />
    </Cam>
  );
};

function mixHex(a: string, b: string, t: number) {
  const pa = [1, 3, 5].map((i) => parseInt(a.slice(i, i + 2), 16));
  const pb = [1, 3, 5].map((i) => parseInt(b.slice(i, i + 2), 16));
  return '#' + pa.map((v, i) => Math.round(v + (pb[i] - v) * t).toString(16).padStart(2, '0')).join('');
}

export {Pizza};
