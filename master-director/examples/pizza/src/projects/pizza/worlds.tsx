import React from 'react';
import {Blur, Focal, Label, Tex, Tier, useTier, Shadow} from '../../toolkit/core';
import {Stickman, Pose, Expr} from '../../toolkit/Stickman';
import {CRT, ForumPost, PizzaBox, Stack, ClosedBox} from './props';
import {KAMU, LASZLO, DRIVER, P} from './style';
import {BuildingWindows, CarDetail, CRTDetail, DeskClutter, DormWall, HouseDetail, MuseumDressing, PedestalDetail, Rooftop, StreetBack, StreetFront, VitrineDetail} from './details';

const T3: React.FC<{children: (sw: number) => React.ReactNode}> = ({children}) => <>{children(useTier(3))}</>;

/* ───────────── Scene 1 & 8: Museum vault ───────────── */
export const Museum: React.FC<{
  spot: number; // spotlight 0..1
  mood: 'hook' | 'regret';
  plaqueLit: number;
  boxTier: Tier;
  boxFocal: boolean;
  boxBlur?: number;
  kamu?: {x: number; pose?: Pose; expr?: Expr; look?: number; tier: Tier; focal: boolean; blur?: number; face?: 1 | -1};
  plaqueTier?: Tier;
  plaqueFocal?: boolean;
}> = ({spot, mood, plaqueLit, boxTier, boxFocal, boxBlur = 0, kamu, plaqueTier = 3, plaqueFocal}) => (
  <T3>
    {(sw) => (
      <g>
        <rect x={-600} y={-400} width={2400} height={1700} fill={mood === 'hook' ? P.night : '#171A2E'} />
        <Blur amt={4}>
        {/* back wall arches */}
        {[-120, 1200].map((x) => (
          <g key={x}>
            <rect x={x} y={200} width={90} height={1100} fill="none" stroke={P.inkLight} strokeWidth={sw} opacity={0.35} />
          </g>
        ))}
        <path d="M150 1300 V560 Q540 260 930 560 V1300" fill="none" stroke={P.inkLight} strokeWidth={sw} opacity={0.3} />
        </Blur>
        {/* floor */}
        <rect x={-600} y={1300} width={2400} height={900} fill={P.shadow} />
        <Blur amt={4}>
          <MuseumDressing />
        </Blur>
        <line x1={-600} y1={1300} x2={1800} y2={1300} stroke={P.inkLight} strokeWidth={sw} opacity={0.35} />
        {[0, 1, 2, 3].map((i) => (
          <line key={i} x1={540} y1={1300} x2={-900 + i * 960} y2={2200} stroke={P.inkLight} strokeWidth={sw} opacity={0.12} />
        ))}
        {/* spotlight cone */}
        <path d="M470 -200 L610 -200 L760 1300 L320 1300 Z" fill={mood === 'hook' ? '#FFF6E0' : '#D8DCF0'} opacity={0.16 * spot} />
        <ellipse cx={540} cy={1300} rx={240} ry={34} fill="#FFF6E0" opacity={0.18 * spot} />
        {/* pedestal */}
        <Shadow x={540} y={1300} w={360} o={0.5} />
        <Tex>
        <rect x={400} y={1000} width={280} height={300} fill={P.slate} stroke={P.ink} strokeWidth={sw * 1.6} />
        <rect x={384} y={990} width={312} height={22} fill="#4A5280" stroke={P.ink} strokeWidth={sw * 1.6} />
          <PedestalDetail />
        </Tex>
        {/* plaque */}
        <g>
          <rect x={455} y={1060} width={170} height={64} rx={6} fill={plaqueLit > 0.5 ? '#E9D9A8' : '#6E6760'} stroke={P.ink} strokeWidth={useTierInline(plaqueTier)} />
          <g opacity={0.25 + plaqueLit * 0.75}>
            <Focal on={!!plaqueFocal && plaqueLit > 0.5}>
              <text x={540} y={1087} fontFamily="Inter" fontWeight={900} fontSize={15} textAnchor="middle" fill={P.ink}>
                PIZZA TERMAHAL
              </text>
              <text x={540} y={1107} fontFamily="Inter" fontWeight={900} fontSize={15} textAnchor="middle" fill={P.ink}>
                DI DUNIA
              </text>
            </Focal>
          </g>
          <text x={540} y={1119} fontFamily="Inter" fontWeight={600} fontSize={7} textAnchor="middle" fill={P.ink} opacity={0.6}>
            22 MEI 2010 · 10.000 BTC
          </text>
        </g>
        {/* the box */}
        <Blur amt={boxBlur}>
          <g transform="translate(540 990)">
            <Focal on={boxFocal}>
              <Tex>
                <PizzaBox w={230} tier={boxTier} />
              </Tex>
            </Focal>
          </g>
        </Blur>
        {/* vitrine glass */}
        <rect x={385} y={700} width={310} height={290} fill="#DCEBF2" opacity={0.07} stroke={P.inkLight} strokeWidth={sw} />
        <path d="M410 720 L470 720 L420 800 Z" fill="#FFFFFF" opacity={0.12} />
        <VitrineDetail />
        {/* Kamu */}
        {kamu && (
          <Blur amt={kamu.blur ?? 0}>
            <Focal on={kamu.focal}>
              <Stickman x={kamu.x} y={1330} s={1.55} face={kamu.face ?? -1} st={KAMU} tier={kamu.tier} pose={kamu.pose} expr={kamu.expr} look={kamu.look} />
            </Focal>
          </Blur>
        )}
        {/* velvet rope (foreground) */}
        {[250, 830].map((x) => (
          <g key={x}>
            <rect x={x - 10} y={1320} width={20} height={190} fill="#8C7A3C" stroke={P.ink} strokeWidth={sw} />
            <circle cx={x} cy={1316} r={16} fill="#B89B4A" stroke={P.ink} strokeWidth={sw} />
          </g>
        ))}
        <path d="M250 1335 Q540 1430 830 1335" stroke="#7A1F2B" strokeWidth={16} fill="none" />
        {/* dust motes */}
        {[...Array(14)].map((_, i) => (
          <circle key={i} cx={430 + ((i * 53) % 240)} cy={150 + ((i * 97) % 800)} r={2.2} fill="#FFF6E0" opacity={0.35 * spot} />
        ))}
      </g>
    )}
  </T3>
);
const useTierInline = (t: Tier) => useTier(t);

/* ───────────── Scene 2 & 4: Kamu's dorm ───────────── */
export const Dorm: React.FC<{
  lamp: number;
  screen: React.ReactNode;
  kamu: {pose: Pose; expr: Expr; look?: number; tier: Tier; focal: boolean; blur?: number; back?: boolean; rItem?: React.ReactNode};
  calendar?: {flip: number; tier: Tier; focal: boolean};
  monitorTier?: Tier;
  extra?: React.ReactNode;
}> = ({lamp, screen, kamu, calendar = {flip: 1, tier: 3, focal: false}, monitorTier = 3, extra}) => (
  <T3>
    {(sw) => (
      <g>
        <rect x={-600} y={-300} width={2400} height={1600} fill={P.night} />
        {/* lamp light */}
        <circle cx={1010} cy={820} r={520} fill="#FFC870" opacity={0.18 * lamp} />
        <Blur amt={4}>
        {/* window */}
        <rect x={80} y={300} width={300} height={400} fill="#121630" stroke={P.inkLight} strokeWidth={sw} opacity={0.9} />
        <circle cx={300} cy={390} r={34} fill="#E9E1CF" opacity={0.7} />
        <path d="M150 700 Q160 560 170 520 M170 520 Q120 500 100 530 M170 520 Q210 490 240 520 M170 520 Q140 470 120 480 M170 520 Q200 460 225 470" stroke={P.inkLight} strokeWidth={sw * 1.5} fill="none" opacity={0.5} />
        </Blur>
        <line x1={230} y1={300} x2={230} y2={700} stroke={P.inkLight} strokeWidth={sw} opacity={0.6} />
        <line x1={80} y1={500} x2={380} y2={500} stroke={P.inkLight} strokeWidth={sw} opacity={0.6} />
        {/* poster */}
        <rect x={470} y={330} width={150} height={200} fill={P.slate} stroke={P.inkLight} strokeWidth={sw} opacity={0.7} />
        <circle cx={545} cy={410} r={40} fill="none" stroke={P.inkLight} strokeWidth={sw} opacity={0.5} />
        <Blur amt={4}>
          <DormWall />
        </Blur>
        {/* calendar */}
        <Blur amt={calendar.focal ? 0 : 4}>
        <Focal on={calendar.focal}>
          <g>
            <rect x={760} y={380} width={150} height={180} fill={P.paper} stroke={P.ink} strokeWidth={useTierInline(calendar.tier)} />
            <rect x={760} y={380} width={150} height={40} fill={P.pizza} stroke={P.ink} strokeWidth={useTierInline(calendar.tier)} />
            <text x={835} y={408} fontFamily="Inter" fontWeight={900} fontSize={20} textAnchor="middle" fill={P.paper}>
              {calendar.flip > 0.5 ? 'MEI' : 'APRIL'}
            </text>
            <text x={835} y={480} fontFamily="Inter" fontWeight={900} fontSize={42} textAnchor="middle" fill={calendar.focal && calendar.flip > 0.5 ? '#C25E00' : P.ink}>
              {calendar.flip > 0.5 ? '2010' : '2010'}
            </text>
            {[0, 1, 2].map((r) => (
              <line key={r} x1={775} y1={505 + r * 16} x2={895} y2={505 + r * 16} stroke={P.ink} strokeWidth={1} opacity={0.3} />
            ))}
            {/* page flipping up */}
            {calendar.flip > 0 && calendar.flip < 1 && (
              <rect x={760} y={420} width={150} height={140 * (1 - calendar.flip)} fill={P.paper} stroke={P.ink} strokeWidth={useTierInline(calendar.tier)} />
            )}
          </g>
        </Focal>
        </Blur>
        {/* desk */}
        <Tex>
        <rect x={420} y={1000} width={760} height={28} fill={P.kraft} stroke={P.ink} strokeWidth={sw * 1.5} />
        <rect x={450} y={1028} width={22} height={280} fill={P.kraftDark} stroke={P.ink} strokeWidth={sw} />
        <rect x={1100} y={1028} width={22} height={280} fill={P.kraftDark} stroke={P.ink} strokeWidth={sw} />
        {/* desk lamp */}
        <g>
          <path d="M1010 1000 L1010 900 L960 840" stroke={P.ink} strokeWidth={8} fill="none" strokeLinecap="round" />
          <path d="M930 800 L1000 820 L975 870 Z" fill={lamp > 0.5 ? '#FFC870' : P.slate} stroke={P.ink} strokeWidth={sw} />
          <ellipse cx={1010} cy={1000} rx={40} ry={8} fill={P.slate} stroke={P.ink} strokeWidth={sw} />
        </g>
        </Tex>
        {/* CRT */}
        <g transform="translate(800 1000)">
          <CRT tier={monitorTier}>{screen}</CRT>
          <CRTDetail />
        </g>
        {/* keyboard */}
        <Tex>
        <path d="M660 1000 L940 1000 L925 985 L675 985 Z" fill="#B8B0A6" stroke={P.ink} strokeWidth={sw} />
        </Tex>
        <DeskClutter lamp={lamp} />
        {extra}
        {/* chair */}
        <rect x={420} y={1080} width={170} height={20} rx={6} fill="#2B3354" stroke={P.ink} strokeWidth={sw} />
        <rect x={410} y={880} width={20} height={220} rx={8} fill="#2B3354" stroke={P.ink} strokeWidth={sw} />
        <line x1={505} y1={1100} x2={505} y2={1290} stroke={P.ink} strokeWidth={10} />
        <path d="M440 1300 L570 1300" stroke={P.ink} strokeWidth={10} strokeLinecap="round" />
        {/* Kamu */}
        <Blur amt={kamu.blur ?? 0}>
          <Focal on={kamu.focal}>
            <Stickman x={520} y={1090} s={1.5} face={1} st={KAMU} pose={{sit: true, lh: 80, lk: -82, rh: 76, rk: -78, ...kamu.pose}} expr={kamu.expr} look={kamu.look} tier={kamu.tier} back={kamu.back} rHandItem={kamu.rItem} />
          </Focal>
        </Blur>
        {/* floor */}
        <rect x={-600} y={1300} width={2400} height={700} fill={P.shadow} />
        <line x1={-600} y1={1300} x2={1800} y2={1300} stroke={P.inkLight} strokeWidth={sw} opacity={0.3} />
      </g>
    )}
  </T3>
);

export {ForumPost};

/* ───────────── Scene 3: Laszlo's house, Jacksonville ───────────── */
export const House: React.FC<{driverX: number; driverPose: Pose; boxesTier: Tier; boxesFocal: boolean; door: number}> = ({
  driverX,
  driverPose,
  boxesTier,
  boxesFocal,
  door,
}) => (
  <T3>
    {(sw) => (
      <g>
        <rect x={-1200} y={-300} width={4000} height={1700} fill="#171B36" />
        <Blur amt={4}>
        {[...Array(18)].map((_, i) => (
          <circle key={i} cx={-1000 + i * 210} cy={120 + ((i * 131) % 380)} r={2.5} fill={P.inkLight} opacity={0.5} />
        ))}
        <StreetBack />
        {/* neighbour house left */}
        <path d="M-900 1250 V800 L-650 620 L-400 800 V1250 Z" fill="#262C50" stroke={P.inkLight} strokeWidth={sw} opacity={0.6} />
        </Blur>
        {/* Laszlo's house */}
        <Tex>
        <path d="M200 1250 V780 L620 520 L1040 780 V1250 Z" fill="#3A4170" stroke={P.ink} strokeWidth={sw * 1.5} />
        <path d="M160 800 L620 500 L1080 800" fill="none" stroke={P.ink} strokeWidth={sw * 3} strokeLinecap="round" />
        <rect x={280} y={860} width={150} height={130} fill="#FFC870" opacity={0.75} stroke={P.ink} strokeWidth={sw} />
        <line x1={355} y1={860} x2={355} y2={990} stroke={P.ink} strokeWidth={sw} />
          <HouseDetail />
        </Tex>
        {/* porch light */}
        <circle cx={760} cy={880} r={200} fill="#FFC870" opacity={0.2} />
        <circle cx={760} cy={880} r={14} fill="#FFE2A8" stroke={P.ink} strokeWidth={sw} />
        {/* door */}
        <rect x={620} y={930} width={130} height={320} fill="#FFC870" opacity={0.9} />
        <path d={`M620 930 L${620 + 130 * (1 - door)} ${930 + 10 * door} L${620 + 130 * (1 - door)} ${1250 - 10 * door} L620 1250 Z`} fill={P.kraftDark} stroke={P.ink} strokeWidth={sw * 1.5} />
        {/* pillar */}
        <rect x={880} y={860} width={30} height={390} fill={P.paper} stroke={P.ink} strokeWidth={sw} />
        {/* Laszlo in doorway */}
        {door > 0.4 && <Stickman x={690} y={1250} s={1.3} face={-1} st={LASZLO} tier={2} expr="calm" pose={{rs: 40, re: 40}} />}
        {/* lawn + street */}
        <rect x={-1200} y={1250} width={4000} height={120} fill="#22345A" />
        <rect x={-1200} y={1370} width={4000} height={400} fill="#151829" />
        <line x1={-1200} y1={1370} x2={2800} y2={1370} stroke={P.inkLight} strokeWidth={sw} opacity={0.4} />
        {/* delivery car */}
        <Shadow x={-400} y={1400} w={480} o={0.5} />
        <g transform="translate(-400 1400)" filter="url(#tex)">
          <path d="M-220 0 V-80 Q-200 -150 -90 -160 L60 -160 Q140 -150 180 -80 L230 -70 V0 Z" fill={P.pizza} stroke={P.ink} strokeWidth={sw * 1.5} />
          <rect x={-150} y={-140} width={110} height={56} rx={8} fill="#9FB6C8" stroke={P.ink} strokeWidth={sw} />
          <rect x={-20} y={-140} width={100} height={56} rx={8} fill="#9FB6C8" stroke={P.ink} strokeWidth={sw} />
          <text x={0} y={-40} fontFamily="Inter" fontWeight={900} fontSize={26} textAnchor="middle" fill={P.paper}>
            PIZZA
          </text>
          <circle cx={-130} cy={0} r={34} fill={P.ink} />
          <circle cx={140} cy={0} r={34} fill={P.ink} />
          <CarDetail />
        </g>
        {/* driver with boxes */}
        <Stickman
          x={driverX}
          y={1300}
          s={1.3}
          face={1}
          st={DRIVER}
          tier={2}
          pose={driverPose}
          rHandItem={
            <g transform="translate(18 -8)">
              <Focal on={boxesFocal}>
                <g>
                  <ClosedBox w={150} tier={boxesTier} />
                  <g transform="translate(0 -28)">
                    <ClosedBox w={150} tier={boxesTier} />
                  </g>
                </g>
              </Focal>
            </g>
          }
        />
        {/* haze */}
        <rect x={-1200} y={1100} width={4000} height={300} fill="#FFC870" opacity={0.05} />
      </g>
    )}
  </T3>
);

/* ───────────── Scene 6: City as a scale ruler ───────────── */
export const City: React.FC<{
  sky: [string, string];
  stackSize: number;
  stackTier: Tier;
  stackFocal: boolean;
  crack?: number;
  billboard: string;
  billboardFocal: boolean;
  tag?: {text: string; focal: boolean; y: number; size: number; x?: number};
  billboardX?: number;
  billboardSub?: string;
  flag?: number;
  dust?: number;
  kamu?: {pose?: Pose; expr?: Expr; look?: number; s: number; x: number};
  haze: number;
}> = ({sky, stackSize, stackTier, stackFocal, crack = 0, billboard, billboardFocal, tag, flag = 0, dust = 0, kamu, haze, billboardX = 100, billboardSub}) => (
  <T3>
    {(sw) => {
      const h = stackSize * 0.62;
      return (
        <g>
          <defs>
            <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor={sky[0]} />
              <stop offset="1" stopColor={sky[1]} />
            </linearGradient>
          </defs>
          <rect x={-3000} y={-6000} width={7000} height={7300} fill="url(#sky)" />
          <Blur amt={stackFocal ? 4 : 0}>
          {/* far skyline */}
          {[...Array(16)].map((_, i) => {
            const bw = 120 + ((i * 37) % 80);
            const bh = 260 + ((i * 113) % 420);
            const x = -1400 + i * 240;
            return (
              <g key={i}>
                <rect x={x} y={1300 - bh} width={bw} height={bh} fill={P.slate} stroke={P.inkLight} strokeWidth={sw} opacity={0.75} />
                <BuildingWindows x={x} w={bw} h={bh} lit={stackFocal ? 1 : 0.6} seed={i} />
                <Rooftop x={x} w={bw} h={bh} kind={i} />
              </g>
            );
          })}
          </Blur>
          {/* billboard */}
          <g transform={`translate(${billboardX - 100} 0)`}>
            <rect x={222} y={760} width={16} height={540} fill={P.ink} />
            <Focal on={billboardFocal}>
              <g>
                <rect x={100} y={620} width={260} height={150} fill={P.paper} stroke={P.ink} strokeWidth={useTierInline(billboardFocal ? 1 : 3)} />
                <text x={230} y={billboardSub ? 748 : 725} fontFamily="Inter" fontWeight={900} fontSize={billboardSub ? 66 : 78} textAnchor="middle" fill={billboardFocal ? '#C25E00' : P.ink}>
                  {billboard}
                </text>
                {billboardSub && (
                  <text x={230} y={672} fontFamily="Inter" fontWeight={900} fontSize={34} textAnchor="middle" fill={P.ink}>
                    {billboardSub}
                  </text>
                )}
              </g>
            </Focal>
          </g>
          {/* the Stack */}
          <g transform="translate(540 1300)">
            <Shadow x={0} y={0} w={stackSize * 1.15} o={0.45} />
            <Focal on={stackFocal}>
              <Stack size={stackSize} tier={stackTier} crack={crack} />
            </Focal>
            {flag > 0 && (
              <g transform={`translate(${stackSize * 0.02} ${-h * 1.0})`} opacity={flag}>
                <line x1={0} y1={0} x2={0} y2={-stackSize * 0.18} stroke={P.ink} strokeWidth={stackSize * 0.008} />
                <path d={`M0 ${-stackSize * 0.18} L${stackSize * 0.16} ${-stackSize * 0.15} L0 ${-stackSize * 0.11} Z`} fill={P.pizza} stroke={P.ink} strokeWidth={stackSize * 0.004} />
                <text x={stackSize * 0.055} y={-stackSize * 0.137} fontFamily="Inter" fontWeight={900} fontSize={stackSize * 0.028} textAnchor="middle" fill={P.paper}>
                  REKOR
                </text>
              </g>
            )}
          </g>
          {/* haze around the stack */}
          <ellipse cx={540} cy={1300 - h * 0.5} rx={stackSize * 0.75} ry={h * 0.8} fill="#FFE2A8" opacity={haze} />
          {dust > 0 && (
            <g opacity={dust}>
              {[...Array(10)].map((_, i) => (
                <circle key={i} cx={540 + (i - 5) * stackSize * 0.11} cy={1300 - (i % 3) * 60} r={stackSize * 0.05 + (i % 4) * 20} fill="#B8B0A6" opacity={0.45} />
              ))}
            </g>
          )}
          {/* ground */}
          <rect x={-3000} y={1300} width={7000} height={900} fill="#2A2F4F" />
          <line x1={-3000} y1={1300} x2={4000} y2={1300} stroke={P.ink} strokeWidth={sw * 2} />
          <StreetFront />
          {tag && (
            <Label x={tag.x ?? 540} y={tag.y} size={tag.size} fill={tag.focal ? P.accent : P.paper} ink={P.ink} tier={tag.focal ? 1 : 2}>
              {tag.text}
            </Label>
          )}
          {kamu && (
            <Stickman x={kamu.x} y={1330} s={kamu.s} face={1} st={KAMU} tier={2} pose={kamu.pose} expr={kamu.expr} look={kamu.look} />
          )}
        </g>
      );
    }}
  </T3>
);
