import React from 'react';
import {useCurrentFrame, random} from 'remotion';

export type Expr = {
  mouth?: 'smile' | 'grin' | 'laugh' | 'flat' | 'frown' | 'o' | 'smirk';
  brow?: number; // -1 angry/worried .. +1 raised
  eye?: number; // 0 closed .. 1 open
  lx?: number; // look direction -1..1
  ly?: number;
  tilt?: number; // head roll degrees
  talk?: number; // 0..1 mouth flap amount
};

export type PersonProps = {
  id: string;
  x: number;
  y: number;
  s?: number;
  skin?: [string, string, string]; // light, mid, shadow
  hair?: 'swept' | 'grey' | 'cap' | 'helmet' | 'none' | 'kid' | 'bun';
  hairColor?: string;
  shirt?: string;
  shirt2?: string;
  tie?: string;
  glasses?: boolean;
  stubble?: boolean;
  mustache?: boolean;
  badge?: boolean;
  expr?: Expr;
  flip?: boolean;
  bob?: number;
  body?: boolean;
  rot?: number;
  children?: React.ReactNode;
};

export const SKINS: Record<string, [string, string, string]> = {
  tan: ['#f2c9a0', '#d9a074', '#9c6340'],
  light: ['#f8dcc2', '#e8b793', '#b27a58'],
  deep: ['#a56c48', '#7d4a2e', '#4a2815'],
  brown: ['#c58b5f', '#9a6240', '#5f3a22'],
};

export const Person: React.FC<PersonProps> = ({
  id,
  x,
  y,
  s = 1,
  skin = SKINS.tan,
  hair = 'swept',
  hairColor = '#22160f',
  shirt = '#3b6ea5',
  shirt2 = '#2a5080',
  tie,
  glasses,
  stubble,
  mustache,
  badge,
  expr = {},
  flip,
  bob = 1,
  body = true,
  rot = 0,
  children,
}) => {
  const f = useCurrentFrame();
  const e = {mouth: 'smile', brow: 0, eye: 1, lx: 0, ly: 0, tilt: 0, talk: 0, ...expr} as Required<Expr>;
  const seed = random(id) * 100;
  // blink every ~2.5s
  const bp = (f + seed * 7) % 160;
  const blink = bp < 6 ? Math.abs(bp - 3) / 3 : 1;
  const eyeOpen = Math.max(0.04, e.eye * (0.15 + 0.85 * blink));
  const breathe = Math.sin((f + seed * 20) / 38) * 5 * bob;
  const sway = Math.sin((f + seed * 20) / 90) * 1.2 * bob;
  const talkAmt = e.talk ? (0.35 + 0.65 * Math.abs(Math.sin(f * 0.55 + seed))) * e.talk : 0;
  const [sk1, sk2, sk3] = skin;
  const g = (n: string) => `${id}-${n}`;

  const eye = (sx: number) => {
    const ex = sx * 74;
    return (
      <g transform={`translate(${ex},-28)`} key={sx}>
        <clipPath id={g(`eyeclip${sx}`)}>
          <ellipse cx="0" cy="0" rx="40" ry={25 * eyeOpen} />
        </clipPath>
        <ellipse cx="0" cy="0" rx="44" ry={30 * eyeOpen + 3} fill={sk3} opacity="0.35" />
        <ellipse cx="0" cy="0" rx="40" ry={25 * eyeOpen} fill="#fbf7f1" />
        <g clipPath={`url(#${g(`eyeclip${sx}`)})`}>
          <circle cx={e.lx * 13} cy={e.ly * 7} r="19" fill={`url(#${g('iris')})`} />
          <circle cx={e.lx * 13} cy={e.ly * 7} r="9" fill="#0b0705" />
          <circle cx={e.lx * 13 - 6} cy={e.ly * 7 - 7} r="5.5" fill="#fff" opacity="0.95" />
          <circle cx={e.lx * 13 + 7} cy={e.ly * 7 + 6} r="2.5" fill="#fff" opacity="0.6" />
          <ellipse cx="0" cy={-26 * eyeOpen} rx="46" ry="14" fill={sk3} opacity="0.45" />
        </g>
        <path
          d={`M -42,${2 * eyeOpen} C -24,${-30 * eyeOpen - 4} 24,${-30 * eyeOpen - 4} 42,${2 * eyeOpen}`}
          fill="none"
          stroke="#2a1810"
          strokeWidth="5.5"
          strokeLinecap="round"
        />
        <path
          d={`M -34,${22 * eyeOpen} C -12,${28 * eyeOpen + 2} 12,${28 * eyeOpen + 2} 34,${22 * eyeOpen}`}
          fill="none"
          stroke={sk3}
          strokeWidth="2.5"
          opacity="0.5"
          strokeLinecap="round"
        />
      </g>
    );
  };

  const brow = (sx: number) => (
    <g transform={`translate(${sx * 76},${-92 - e.brow * 16}) rotate(${sx * -e.brow * -14 + (sx > 0 ? 3 : -3)})`} key={sx}>
      <path
        d="M -46,8 C -26,-14 20,-16 46,4 C 22,-4 -22,-2 -46,8 Z"
        fill={hairColor}
        stroke={hairColor}
        strokeWidth="9"
        strokeLinejoin="round"
      />
    </g>
  );

  const mouth = () => {
    const open = e.mouth === 'laugh' ? 1 : e.mouth === 'o' ? 0.8 : talkAmt;
    const lip = '#b4534a';
    switch (e.mouth) {
      case 'laugh':
        return (
          <g transform={`translate(0,${128})`}>
            <path d={`M -98,-14 C -70,${70 + open * 40} 70,${70 + open * 40} 98,-14 C 50,-30 -50,-30 -98,-14 Z`} fill="#4a1414" stroke="#7a2b28" strokeWidth="8" strokeLinejoin="round" />
            <path d="M -88,-14 C -50,-26 50,-26 88,-14 L 82,6 C 40,-6 -40,-6 -82,6 Z" fill="#fff" />
            <ellipse cx="0" cy="62" rx="44" ry="22" fill="#c9585a" />
          </g>
        );
      case 'grin':
        return (
          <g transform="translate(0,124)">
            <path d="M -92,-12 C -50,60 50,60 92,-12 C 50,-24 -50,-24 -92,-12 Z" fill="#4a1414" stroke="#7a2b28" strokeWidth="7" strokeLinejoin="round" />
            <path d="M -82,-12 C -40,-22 40,-22 82,-12 L 74,10 C 36,0 -36,0 -74,10 Z" fill="#fff" />
          </g>
        );
      case 'o':
        return (
          <g transform="translate(0,138)">
            <ellipse cx="0" cy="0" rx="30" ry={26 + open * 10} fill="#4a1414" stroke={lip} strokeWidth="8" />
          </g>
        );
      case 'flat':
        return (
          <g transform="translate(0,134)">
            <path d={`M -58,0 C -20,${4 + talkAmt * 14} 20,${4 + talkAmt * 14} 58,0`} fill="none" stroke={lip} strokeWidth="10" strokeLinecap="round" />
            {talkAmt > 0.1 && <ellipse cx="0" cy="6" rx="34" ry={talkAmt * 12} fill="#4a1414" opacity="0.9" />}
          </g>
        );
      case 'frown':
        return (
          <g transform="translate(0,142)">
            <path d="M -62,10 C -26,-22 26,-22 62,10" fill="none" stroke={lip} strokeWidth="10" strokeLinecap="round" />
          </g>
        );
      case 'smirk':
        return (
          <g transform="translate(0,130)">
            <path d="M -60,8 C -20,16 30,10 66,-16" fill="none" stroke={lip} strokeWidth="10" strokeLinecap="round" />
          </g>
        );
      default:
        return (
          <g transform="translate(0,124)">
            <path d={`M -78,-6 C -40,${46 + talkAmt * 24} 40,${46 + talkAmt * 24} 78,-6`} fill={talkAmt > 0.1 ? '#4a1414' : 'none'} stroke={lip} strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M -84,-8 C -92,-14 -90,-24 -80,-22 M 84,-8 C 92,-14 90,-24 80,-22" fill="none" stroke={sk3} strokeWidth="5" strokeLinecap="round" opacity="0.5" />
          </g>
        );
    }
  };

  const hairEl = () => {
    switch (hair) {
      case 'swept':
        return (
          <g>
            <path d="M -192,-40 C -214,-230 -90,-300 50,-290 C 175,-280 222,-170 196,-30 C 176,-110 126,-150 50,-160 C -30,-150 -110,-140 -192,-40 Z" fill={hairColor} />
            <path d="M -150,-190 C -80,-250 40,-262 130,-210" fill="none" stroke="#ffffff" strokeWidth="9" opacity="0.16" strokeLinecap="round" />
            <path d="M -110,-160 C -40,-215 40,-222 100,-185" fill="none" stroke="#ffffff" strokeWidth="5" opacity="0.12" strokeLinecap="round" />
          </g>
        );
      case 'grey':
        return (
          <g fill={hairColor}>
            <path d="M -186,-20 C -216,-120 -190,-170 -150,-150 C -150,-110 -158,-60 -166,-10 Z" />
            <path d="M 186,-20 C 216,-120 190,-170 150,-150 C 150,-110 158,-60 166,-10 Z" />
            <path d="M -150,-150 C -90,-205 90,-205 150,-150" fill="none" stroke={hairColor} strokeWidth="10" opacity="0.5" />
          </g>
        );
      case 'cap':
        return (
          <g>
            <path d="M -204,-62 C -214,-270 214,-270 204,-62 C 120,-110 -120,-110 -204,-62 Z" fill="#c0392b" />
            <path d="M -204,-62 C -120,-110 120,-110 204,-62 C 250,-60 290,-44 300,-30 C 220,-34 -200,-26 -204,-62 Z" fill="#8e2a20" />
            <path d="M -150,-200 C -60,-250 60,-250 150,-200" fill="none" stroke="#fff" strokeWidth="8" opacity="0.18" strokeLinecap="round" />
            <circle cx="0" cy="-215" r="10" fill="#8e2a20" />
          </g>
        );
      case 'helmet':
        return (
          <g>
            <path d="M -216,40 C -250,-250 250,-250 216,40 L 200,-30 C 120,-90 -120,-90 -200,-30 Z" fill="#eef1f4" stroke="#b8c2cc" strokeWidth="6" />
            <path d="M -200,-30 C -120,-90 120,-90 200,-30 L 196,-6 C 110,-64 -110,-64 -196,-6 Z" fill="#1d2b3a" opacity="0.85" />
            <path d="M -170,-200 C -80,-262 80,-262 170,-200" fill="none" stroke="#fff" strokeWidth="14" opacity="0.5" strokeLinecap="round" />
            <path d="M -20,-262 L -20,-90 M 20,-262 L 20,-90" stroke="#c0392b" strokeWidth="14" opacity="0.9" />
          </g>
        );
      case 'kid':
        return (
          <g fill={hairColor}>
            <path d="M -190,-40 C -230,-210 -90,-290 20,-270 C 140,-300 230,-190 192,-40 C 160,-100 120,-140 60,-150 L 40,-110 L 10,-160 L -40,-120 L -60,-165 C -120,-140 -160,-100 -190,-40 Z" />
          </g>
        );
      case 'bun':
        return (
          <g fill={hairColor}>
            <path d="M -196,-30 C -222,-230 -80,-290 50,-282 C 190,-270 228,-170 198,-30 C 170,-110 120,-150 40,-160 C -50,-150 -120,-140 -196,-30 Z" />
            <circle cx="0" cy="-300" r="62" />
          </g>
        );
      default:
        return null;
    }
  };

  const flipT = flip ? 'scale(-1,1)' : '';
  return (
    <g transform={`translate(${x},${y + breathe}) rotate(${rot + sway}) scale(${s}) ${flipT}`}>
      <defs>
        <radialGradient id={g('skin')} cx="38%" cy="32%" r="80%">
          <stop offset="0" stopColor={sk1} />
          <stop offset="0.55" stopColor={sk2} />
          <stop offset="1" stopColor={sk3} />
        </radialGradient>
        <linearGradient id={g('neck')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={sk3} />
          <stop offset="0.6" stopColor={sk2} />
        </linearGradient>
        <radialGradient id={g('iris')} cx="50%" cy="40%" r="60%">
          <stop offset="0" stopColor="#8b5a2b" />
          <stop offset="0.7" stopColor="#4a2c12" />
          <stop offset="1" stopColor="#1f1008" />
        </radialGradient>
        <linearGradient id={g('shirt')} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={shirt} />
          <stop offset="1" stopColor={shirt2} />
        </linearGradient>
        <linearGradient id={g('jaw')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0.55" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity="0.28" />
        </linearGradient>
        <pattern id={g('stub')} width="9" height="9" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.3" fill="#1a1008" opacity="0.55" />
          <circle cx="6.5" cy="6" r="1.1" fill="#1a1008" opacity="0.4" />
        </pattern>
        <clipPath id={g('headclip')}>
          <path d="M 0,-235 C 130,-235 186,-120 182,0 C 176,120 124,236 0,248 C -124,236 -176,120 -182,0 C -186,-120 -130,-235 0,-235 Z" />
        </clipPath>
      </defs>

      {/* torso */}
      {body && (
        <g>
          <path d="M -360,560 C -350,360 -200,300 -80,288 L 80,288 C 200,300 350,360 360,560 L 380,900 L -380,900 Z" fill={`url(#${g('shirt')})`} />
          <path d="M -360,560 C -350,360 -200,300 -80,288 C -130,330 -250,400 -300,560 Z" fill="#fff" opacity="0.08" />
          <path d="M 360,560 C 350,360 200,300 80,288 C 150,350 260,420 300,640 Z" fill="#000" opacity="0.18" />
          <path d="M -78,288 L 0,420 L -120,360 Z" fill="#f4f6f8" />
          <path d="M 78,288 L 0,420 L 120,360 Z" fill="#e1e6ea" />
          {tie && (
            <g>
              <path d="M -26,392 L 26,392 L 40,420 L -40,420 Z" fill={tie} />
              <path d="M -38,420 L 38,420 L 70,700 L 0,760 L -70,700 Z" fill={tie} />
              <path d="M -38,420 L -10,420 L -20,700 L -70,700 Z" fill="#fff" opacity="0.12" />
            </g>
          )}
          {badge && (
            <g transform="translate(180,520) rotate(-6)">
              <rect x="-54" y="-70" width="108" height="140" rx="10" fill="#f9f9f4" stroke="#ccc" strokeWidth="3" />
              <rect x="-40" y="-56" width="80" height="62" rx="6" fill={sk2} />
              <rect x="-40" y="16" width="80" height="10" rx="4" fill="#888" />
              <rect x="-40" y="36" width="56" height="8" rx="4" fill="#aaa" />
            </g>
          )}
        </g>
      )}

      {/* neck */}
      <path d="M -78,150 L 78,150 C 84,230 92,290 110,330 L -110,330 C -92,290 -84,230 -78,150 Z" fill={`url(#${g('neck')})`} />

      <g transform={`rotate(${e.tilt})`}>
        {/* ears */}
        <ellipse cx="-184" cy="14" rx="30" ry="54" fill={sk2} />
        <ellipse cx="-184" cy="14" rx="14" ry="30" fill={sk3} opacity="0.5" />
        <ellipse cx="184" cy="14" rx="30" ry="54" fill={sk2} />
        <ellipse cx="184" cy="14" rx="14" ry="30" fill={sk3} opacity="0.5" />
        {/* head */}
        <path d="M 0,-235 C 130,-235 186,-120 182,0 C 176,120 124,236 0,248 C -124,236 -176,120 -182,0 C -186,-120 -130,-235 0,-235 Z" fill={`url(#${g('skin')})`} />
        <g clipPath={`url(#${g('headclip')})`}>
          <rect x="-200" y="-260" width="400" height="520" fill={`url(#${g('jaw')})`} />
          {stubble && <path d="M -170,50 C -150,160 -100,240 0,250 C 100,240 150,160 170,50 C 120,130 -120,130 -170,50 Z" fill={`url(#${g('stub')})`} />}
          <ellipse cx="-110" cy="60" rx="50" ry="34" fill="#e86a6a" opacity="0.16" />
          <ellipse cx="110" cy="60" rx="50" ry="34" fill="#e86a6a" opacity="0.14" />
          <path d="M 130,-200 C 190,-100 190,100 120,200" fill="none" stroke="#000" strokeWidth="26" opacity="0.1" />
        </g>
        {/* brows & eyes */}
        {brow(-1)}
        {brow(1)}
        {eye(-1)}
        {eye(1)}
        {/* nose */}
        <path d="M -8,-40 C -4,10 -2,36 -4,52" fill="none" stroke={sk3} strokeWidth="6" opacity="0.28" strokeLinecap="round" />
        <path d="M 12,-20 C 32,18 44,44 40,64 C 26,82 -26,82 -40,64 C -44,52 -30,40 -22,36" fill="none" stroke={sk3} strokeWidth="6" opacity="0.5" strokeLinecap="round" />
        <ellipse cx="0" cy="62" rx="38" ry="19" fill={sk3} opacity="0.2" />
        <ellipse cx="-15" cy="66" rx="8" ry="5.5" fill="#2a140d" opacity="0.7" />
        <ellipse cx="15" cy="66" rx="8" ry="5.5" fill="#2a140d" opacity="0.7" />
        <ellipse cx="-10" cy="40" rx="9" ry="14" fill="#fff" opacity="0.13" />
        {mustache && (
          <path d="M 0,100 C -30,88 -80,96 -96,122 C -60,118 -26,116 0,112 C 26,116 60,118 96,122 C 80,96 30,88 0,100 Z" fill={hairColor} />
        )}
        {mouth()}
        {hairEl()}
        {glasses && (
          <g fill="none" stroke="#1c1c24" strokeWidth="9">
            <rect x="-126" y="-70" width="104" height="82" rx="26" fill="#cfe6f5" fillOpacity="0.14" />
            <rect x="22" y="-70" width="104" height="82" rx="26" fill="#cfe6f5" fillOpacity="0.14" />
            <path d="M -22,-34 Q 0,-48 22,-34" />
            <path d="M -126,-40 L -182,-52 M 126,-40 L 182,-52" strokeWidth="6" />
            <path d="M -110,-54 L -70,-60 M 38,-54 L 78,-60" stroke="#fff" strokeWidth="5" opacity="0.5" />
          </g>
        )}
      </g>
      {children}
    </g>
  );
};
