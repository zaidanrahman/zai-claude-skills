import React from 'react';
import {useTier} from '../../toolkit/core';
import {P} from './style';

/* Set dressing and object detail. All background-tier (thin lines) unless noted. */

const useT3 = () => useTier(3);

/* ───────── Museum ───────── */
export const MuseumDressing: React.FC = () => {
  const sw = useT3();
  return (
    <g>
      {/* baseboard + floor tiles */}
      <rect x={-600} y={1272} width={2400} height={28} fill="#252A48" stroke={P.ink} strokeWidth={sw} />
      {[...Array(14)].map((_, i) => (
        <line key={i} x1={-600} y1={1340 + i * i * 9} x2={1800} y2={1340 + i * i * 9} stroke={P.inkLight} strokeWidth={sw} opacity={0.07} />
      ))}
      {/* framed info panel on the wall */}
      <g opacity={0.85}>
        <rect x={-20} y={720} width={150} height={190} fill="#2C3256" stroke={P.inkLight} strokeWidth={sw} />
        <rect x={0} y={740} width={110} height={60} fill="#3D4675" />
        {[0, 1, 2, 3, 4].map((r) => (
          <rect key={r} x={0} y={815 + r * 16} width={110 - (r % 2) * 30} height={6} rx={3} fill={P.inkLight} opacity={0.3} />
        ))}
      </g>
      {/* wall sconces */}
      {[150, 930].map((x) => (
        <g key={x}>
          <ellipse cx={x} cy={520} rx={70} ry={120} fill="#FFE2A8" opacity={0.06} />
          <path d={`M${x - 14} 470 H${x + 14} L${x + 8} 500 H${x - 8} Z`} fill="#8C7A3C" stroke={P.ink} strokeWidth={sw} />
        </g>
      ))}
    </g>
  );
};

/** Pedestal molding, brass screws, vitrine frame and reflections. Drawn over the base pedestal. */
export const PedestalDetail: React.FC = () => {
  const sw = useT3();
  return (
    <g>
      <rect x={420} y={1030} width={240} height={250} fill="none" stroke={P.inkLight} strokeWidth={sw} opacity={0.18} />
      <rect x={390} y={1280} width={300} height={20} fill="#2E3458" stroke={P.ink} strokeWidth={sw * 1.4} />
      {[
        [461, 1066],
        [619, 1066],
        [461, 1118],
        [619, 1118],
      ].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={2.6} fill="#8C7A3C" stroke={P.ink} strokeWidth={0.8} />
      ))}
    </g>
  );
};

export const VitrineDetail: React.FC = () => {
  const sw = useT3();
  return (
    <g>
      <rect x={378} y={690} width={324} height={14} fill="#4A5280" stroke={P.ink} strokeWidth={sw * 1.2} />
      {[385, 695].map((x) => (
        <line key={x} x1={x} y1={704} x2={x} y2={990} stroke={P.inkLight} strokeWidth={sw * 1.5} opacity={0.5} />
      ))}
      <path d="M640 720 L660 720 L600 980 L580 980 Z" fill="#FFFFFF" opacity={0.06} />
      <path d="M672 720 L678 720 L618 980 L612 980 Z" fill="#FFFFFF" opacity={0.08} />
    </g>
  );
};

/* ───────── Dorm ───────── */
export const DormWall: React.FC = () => {
  const sw = useT3();
  return (
    <g>
      {/* shelf with books */}
      <rect x={1000} y={560} width={220} height={12} fill={P.kraftDark} stroke={P.ink} strokeWidth={sw} />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <rect key={i} x={1010 + i * 26} y={480 + (i % 3) * 8} width={22} height={80 - (i % 3) * 8} fill={['#7A1F2B', '#3F7F7A', '#B89B4A', '#5A6390', '#C8A575', '#3B4266'][i]} stroke={P.ink} strokeWidth={sw} />
      ))}
      {/* corkboard */}
      <rect x={650} y={600} width={90} height={120} fill="#9C7C52" stroke={P.ink} strokeWidth={sw} />
      <rect x={660} y={612} width={36} height={44} fill={P.paper} transform="rotate(-4 678 634)" />
      <rect x={700} y={650} width={30} height={30} fill="#E8C877" transform="rotate(5 715 665)" />
      {/* light switch + outlet */}
      <rect x={590} y={760} width={22} height={34} rx={3} fill="#B8B0A6" stroke={P.ink} strokeWidth={sw} />
    </g>
  );
};

export const DeskClutter: React.FC<{lamp: number}> = ({lamp}) => {
  const sw = useT3();
  return (
    <g>
      {/* wood grain on the desk top */}
      <path d="M440 1010 Q700 1006 980 1012 M600 1020 Q800 1016 1160 1021" stroke={P.kraftDark} strokeWidth={1.4} fill="none" opacity={0.7} />
      {/* books stack */}
      <rect x={440} y={968} width={130} height={16} fill="#5A6390" stroke={P.ink} strokeWidth={sw} />
      <rect x={450} y={952} width={115} height={16} fill="#7A1F2B" stroke={P.ink} strokeWidth={sw} />
      <rect x={446} y={984} width={124} height={16} fill={P.mustard} stroke={P.ink} strokeWidth={sw} />
      {/* mug */}
      <path d="M590 960 H624 V996 Q624 1000 620 1000 H594 Q590 1000 590 996 Z" fill={P.paper} stroke={P.ink} strokeWidth={sw} />
      <path d="M624 968 Q638 970 636 982 Q634 990 624 990" stroke={P.ink} strokeWidth={sw} fill="none" />
      {lamp > 0.5 && <path d="M600 950 Q596 936 604 926 M612 950 Q608 934 616 922" stroke={P.inkLight} strokeWidth={2} fill="none" opacity={0.5} />}
      {/* mouse + pad */}
      <rect x={950} y={994} width={70} height={6} rx={2} fill="#2B3354" />
      <ellipse cx={985} cy={990} rx={13} ry={8} fill="#B8B0A6" stroke={P.ink} strokeWidth={sw} />
      <path d="M985 982 Q980 960 960 948 Q940 936 930 910" stroke={P.ink} strokeWidth={2} fill="none" />
      {/* sticky notes on the monitor */}
      <rect x={952} y={730} width={26} height={26} fill="#E8C877" stroke={P.ink} strokeWidth={0.8} transform="rotate(6 965 743)" />
      <rect x={622} y={760} width={22} height={22} fill="#F2A65A" stroke={P.ink} strokeWidth={0.8} transform="rotate(-8 633 771)" />
      {/* soda can */}
      <rect x={1050} y={956} width={22} height={44} rx={4} fill="#B5523B" stroke={P.ink} strokeWidth={sw} />
      <rect x={1050} y={970} width={22} height={8} fill={P.paper} opacity={0.8} />
      {/* cable */}
      <path d="M940 980 Q960 1060 1000 1090 Q1040 1120 1030 1300" stroke={P.ink} strokeWidth={3} fill="none" opacity={0.8} />
    </g>
  );
};

/** CRT body details: vents, brand plate, buttons, inner bezel shading. Origin like CRT. */
export const CRTDetail: React.FC = () => {
  const sw = useT3();
  return (
    <g>
      <rect x={-150} y={-282} width={300} height={10} rx={4} fill="#FFFFFF" opacity={0.18} />
      <rect x={-136} y={-266} width={272} height={222} rx={12} fill="none" stroke="#8E8778" strokeWidth={4} />
      {[0, 1, 2, 3, 4].map((i) => (
        <line key={i} x1={-120 + i * 12} y1={-38} x2={-120 + i * 12} y2={-28} stroke={P.ink} strokeWidth={1.4} opacity={0.5} />
      ))}
      <rect x={-20} y={-40} width={40} height={10} rx={2} fill="#8E8778" stroke={P.ink} strokeWidth={sw * 0.6} />
      {[100, 112].map((x) => (
        <circle key={x} cx={x} cy={-34} r={3.5} fill="#8E8778" stroke={P.ink} strokeWidth={0.8} />
      ))}
    </g>
  );
};

/* ───────── House ───────── */
export const HouseDetail: React.FC = () => {
  const sw = useT3();
  return (
    <g>
      {/* siding */}
      {[...Array(14)].map((_, i) => (
        <line key={i} x1={204} y1={800 + i * 32} x2={1036} y2={800 + i * 32} stroke={P.ink} strokeWidth={sw * 0.8} opacity={0.25} />
      ))}
      {/* shingles */}
      {[0, 1, 2, 3, 4].map((r) => (
        <path key={r} d={`M${250 + r * 70} ${760 - r * 45} L${990 - r * 70} ${760 - r * 45}`} stroke={P.ink} strokeWidth={sw} opacity={0.3} />
      ))}
      {/* window: frame, curtains, sill */}
      <path d="M284 864 Q310 930 300 986 L284 986 Z M426 864 Q400 930 410 986 L426 986 Z" fill="#B5523B" opacity={0.85} />
      <rect x={270} y={988} width={170} height={12} fill={P.paper} stroke={P.ink} strokeWidth={sw} />
      {/* steps */}
      <rect x={600} y={1250} width={170} height={20} fill="#8E8778" stroke={P.ink} strokeWidth={sw} />
      <rect x={590} y={1270} width={190} height={20} fill="#8E8778" stroke={P.ink} strokeWidth={sw} />
      {/* porch railing */}
      <line x1={780} y1={1150} x2={1030} y2={1150} stroke={P.paper} strokeWidth={8} />
      {[800, 840, 880, 920, 960, 1000].map((x) => (
        <line key={x} x1={x} y1={1150} x2={x} y2={1250} stroke={P.paper} strokeWidth={5} />
      ))}
      {/* house number + mailbox */}
      <g transform="translate(1120 1250)">
        <line x1={0} y1={0} x2={0} y2={-110} stroke={P.ink} strokeWidth={6} />
        <rect x={-30} y={-150} width={60} height={40} rx={18} fill="#5A6390" stroke={P.ink} strokeWidth={sw} />
        <rect x={26} y={-148} width={6} height={20} fill={P.pizza} />
      </g>
      {/* bushes */}
      {[230, 330, 1000].map((x, i) => (
        <ellipse key={x} cx={x} cy={1240} rx={60 + i * 6} ry={40} fill="#2E5A4A" stroke={P.ink} strokeWidth={sw} />
      ))}
    </g>
  );
};

/** Florida palm + street lamp (background, behind the house). */
export const StreetBack: React.FC = () => {
  const sw = useT3();
  return (
    <g opacity={0.85}>
      <path d="M1250 1260 Q1240 1000 1270 760" stroke="#3B2F2A" strokeWidth={22} fill="none" />
      {[-60, -25, 15, 50, 85].map((a, i) => (
        <path key={i} d={`M1270 760 q${Math.cos((a * Math.PI) / 180) * 90} ${Math.sin((a * Math.PI) / 180) * 60 - 40} ${Math.cos((a * Math.PI) / 180) * 170} ${50 + i * 6}`} stroke="#2E5A4A" strokeWidth={18} fill="none" strokeLinecap="round" />
      ))}
      <line x1={-150} y1={1370} x2={-150} y2={900} stroke={P.ink} strokeWidth={10} />
      <path d="M-150 900 Q-150 870 -100 870" stroke={P.ink} strokeWidth={8} fill="none" />
      <ellipse cx={-90} cy={876} rx={22} ry={9} fill="#FFE2A8" stroke={P.ink} strokeWidth={sw} />
      <path d="M-110 880 L-180 1370 L20 1370 L-70 880 Z" fill="#FFE2A8" opacity={0.06} />
    </g>
  );
};

/** Delivery car extras (origin = car origin). */
export const CarDetail: React.FC = () => (
  <g>
    <rect x={-60} y={-200} width={120} height={36} rx={6} fill={P.paper} stroke={P.ink} strokeWidth={3} />
    <text x={0} y={-175} fontFamily="Inter" fontWeight={900} fontSize={18} textAnchor="middle" fill={P.pizza}>
      DELIVERY
    </text>
    <line x1={-40} y1={-140} x2={-40} y2={-10} stroke={P.ink} strokeWidth={2} opacity={0.6} />
    <rect x={190} y={-90} width={30} height={16} rx={6} fill="#FFE2A8" stroke={P.ink} strokeWidth={2} />
    <rect x={-60} y={-80} width={26} height={6} rx={3} fill={P.ink} />
    <circle cx={-130} cy={0} r={14} fill="#8E8778" />
    <circle cx={140} cy={0} r={14} fill="#8E8778" />
  </g>
);

/* ───────── City ───────── */
export const BuildingWindows: React.FC<{x: number; w: number; h: number; lit: number; seed: number}> = ({x, w, h, lit, seed}) => {
  const cols = Math.max(2, Math.floor(w / 34));
  const rows = Math.floor(h / 44);
  const out: React.ReactNode[] = [];
  for (let r = 0; r < rows; r++)
    for (let c = 0; c < cols; c++) {
      const on = ((r * 7 + c * 13 + seed) % 5 === 0 ? 1 : 0) * lit;
      out.push(<rect key={`${r}-${c}`} x={x + 12 + c * ((w - 24) / cols)} y={1300 - h + 16 + r * 44} width={(w - 24) / cols - 10} height={22} fill={on ? '#FFE2A8' : '#2A2F4F'} opacity={on ? 0.85 : 0.35} />);
    }
  return <>{out}</>;
};

export const Rooftop: React.FC<{x: number; w: number; h: number; kind: number}> = ({x, w, h, kind}) => {
  const top = 1300 - h;
  return kind % 3 === 0 ? (
    <g opacity={0.8}>
      <rect x={x + w * 0.3} y={top - 50} width={40} height={40} fill={P.slate} stroke={P.inkLight} strokeWidth={1.5} />
      <path d={`M${x + w * 0.3 - 4} ${top - 50} L${x + w * 0.3 + 20} ${top - 70} L${x + w * 0.3 + 44} ${top - 50} Z`} fill={P.slate} stroke={P.inkLight} strokeWidth={1.5} />
    </g>
  ) : kind % 3 === 1 ? (
    <line x1={x + w * 0.6} y1={top} x2={x + w * 0.6} y2={top - 70} stroke={P.inkLight} strokeWidth={2} opacity={0.7} />
  ) : null;
};

export const StreetFront: React.FC = () => (
  <g>
    {[-700, -100, 500, 1100, 1700].map((x) => (
      <g key={x}>
        <line x1={x} y1={1300} x2={x} y2={1160} stroke={P.ink} strokeWidth={6} />
        <ellipse cx={x} cy={1156} rx={14} ry={7} fill="#FFE2A8" stroke={P.ink} strokeWidth={2} />
      </g>
    ))}
    {[...Array(14)].map((_, i) => (
      <rect key={i} x={-2000 + i * 400} y={1420} width={180} height={12} fill={P.inkLight} opacity={0.25} />
    ))}
  </g>
);

/* ───────── Kitchen ───────── */
export const Kitchen: React.FC = () => (
  <g>
    {/* upper cabinets */}
    {[0, 1].map((i) => (
      <g key={i}>
        <rect x={40 + i * 760} y={360} width={240} height={300} fill="#D9C29A" stroke={P.ink} strokeWidth={2} />
        <rect x={60 + i * 760} y={380} width={95} height={260} fill="none" stroke={P.ink} strokeWidth={1.2} opacity={0.5} />
        <rect x={165 + i * 760} y={380} width={95} height={260} fill="none" stroke={P.ink} strokeWidth={1.2} opacity={0.5} />
      </g>
    ))}
    {/* backsplash tiles */}
    {[...Array(6)].map((_, r) => (
      <line key={r} x1={0} y1={940 + r * 40} x2={1080} y2={940 + r * 40} stroke={P.ink} strokeWidth={1} opacity={0.12} />
    ))}
    {/* fridge */}
    <rect x={850} y={700} width={200} height={480} rx={14} fill="#E9E1CF" stroke={P.ink} strokeWidth={2} />
    <line x1={850} y1={860} x2={1050} y2={860} stroke={P.ink} strokeWidth={2} />
    <rect x={870} y={760} width={8} height={70} rx={4} fill="#8E8778" />
    <rect x={900} y={900} width={36} height={44} fill={P.paper} stroke={P.ink} strokeWidth={1} transform="rotate(-6 918 922)" />
    <circle cx={980} cy={920} r={9} fill={P.pizza} />
    {/* plant on the sill */}
    <rect x={380} y={810} width={46} height={40} fill={P.pizza} stroke={P.ink} strokeWidth={2} />
    <path d="M403 810 Q380 770 395 750 M403 810 Q420 760 440 760 M403 810 Q402 770 410 740" stroke="#2E5A4A" strokeWidth={8} fill="none" strokeLinecap="round" />
    {/* kettle + pizza box on the counter */}
    <path d="M90 1180 Q90 1110 140 1110 Q190 1110 190 1180 Z" fill="#5A6390" stroke={P.ink} strokeWidth={2} />
    <path d="M190 1150 L220 1130" stroke={P.ink} strokeWidth={6} strokeLinecap="round" />
    <rect x={650} y={1150} width={170} height={30} fill={P.kraft} stroke={P.ink} strokeWidth={2} />
    <circle cx={735} cy={1165} r={9} fill={P.pizza} />
  </g>
);

/* ───────── Highway ───────── */
export const DesertProps: React.FC<{offset: number}> = ({offset}) => (
  <g transform={`translate(${offset % 1200} 0)`}>
    {[-1200, 0, 1200].map((b) => (
      <g key={b}>
        <g transform={`translate(${b + 150} 1170)`}>
          <path d="M0 0 V-110 M0 -60 H-24 V-90 M0 -75 H22 V-100" stroke="#2E5A4A" strokeWidth={16} fill="none" strokeLinecap="round" />
        </g>
        <g transform={`translate(${b + 820} 1170)`}>
          <line x1={0} y1={0} x2={0} y2={-150} stroke={P.ink} strokeWidth={6} />
          <rect x={-70} y={-220} width={140} height={74} rx={6} fill="#2E5A4A" stroke={P.ink} strokeWidth={3} />
          <text x={0} y={-188} fontFamily="Inter" fontWeight={800} fontSize={20} textAnchor="middle" fill={P.paper}>
            GAS · FOOD
          </text>
          <text x={0} y={-162} fontFamily="Inter" fontWeight={800} fontSize={18} textAnchor="middle" fill={P.paper}>
            NEXT EXIT
          </text>
        </g>
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <line key={i} x1={b + i * 200} y1={1176} x2={b + i * 200} y2={1140} stroke={P.kraftDark} strokeWidth={5} />
        ))}
      </g>
    ))}
  </g>
);
