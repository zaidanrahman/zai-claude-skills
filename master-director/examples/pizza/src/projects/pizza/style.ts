import {CharStyle} from '../../toolkit/Stickman';

// Palette "Midnight Kraft" (PRODUCTION.md v2)
export const P = {
  night: '#1E2340',
  slate: '#3B4266',
  shadow: '#141729',
  paper: '#F2E8D5',
  kraft: '#C8A575',
  kraftDark: '#9C7C52',
  ink: '#0F1120',
  inkLight: '#E9E1CF',
  teal: '#3F7F7A',
  mustard: '#B89B4A',
  pizza: '#B5523B',
  cheese: '#E8C877',
  accent: '#FF9F1C',
  gold: '#E8A33D',
  goldHi: '#FFD27A',
};

export const KAMU: CharStyle = {
  hair: [
    'M-20 -30 Q-8 -46 4 -36',
    'M-4 -33 Q8 -48 20 -35',
    'M10 -31 Q24 -42 30 -26',
    'M-26 -22 Q-34 -32 -24 -38',
  ],
  costume: 'hoodie',
  main: P.teal,
  legs: '#2B3354',
  ink: P.ink,
  skin: P.paper,
  shoe: P.paper,
};

export const LASZLO: CharStyle = {
  hair: ['M-28 -18 Q-20 -50 6 -40', 'M-6 -36 Q14 -54 30 -20', 'M2 -34 L-2 -50 M8 -34 L12 -50 M14 -32 L22 -46'],
  costume: 'tee',
  main: P.mustard,
  legs: P.slate,
  ink: P.ink,
  skin: P.paper,
  shoe: P.slate,
  glasses: true,
};

export const DRIVER: CharStyle = {
  hair: ['M-30 -6 Q-40 2 -34 10', 'M-26 -4 Q-34 8 -26 14'],
  costume: 'driver',
  main: P.pizza,
  legs: '#2B3354',
  ink: P.ink,
  skin: P.paper,
  shoe: P.slate,
  cap: P.pizza,
};
