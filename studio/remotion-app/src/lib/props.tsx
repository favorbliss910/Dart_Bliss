import React from 'react';
import {AbsoluteFill, random, staticFile, useCurrentFrame} from 'remotion';
import {FPS, H, W} from './camera';

export const FONT = 'Inter, "DejaVu Sans", sans-serif';

/* ---------- finishing: vignette + film grain + tint ---------- */
export const Finish: React.FC<{tint?: string; tintOpacity?: number; vignette?: number}> = ({
  tint = '#000',
  tintOpacity = 0,
  vignette = 0.55,
}) => {
  const f = useCurrentFrame();
  const ox = (f * 137) % 1024;
  const oy = (f * 71) % 1024;
  return (
    <>
      <AbsoluteFill style={{background: tint, opacity: tintOpacity, mixBlendMode: 'soft-light'}} />
      <AbsoluteFill
        style={{
          backgroundImage: `url(${staticFile('grain.png')})`,
          backgroundSize: '1024px 1024px',
          backgroundPosition: `${ox}px ${oy}px`,
          opacity: 0.09,
          mixBlendMode: 'overlay',
        }}
      />
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse at 50% 48%, rgba(0,0,0,0) 48%, rgba(0,0,0,${vignette}) 100%)`,
        }}
      />
    </>
  );
};

/* ---------- text helpers ---------- */
export const Label: React.FC<{
  x: number;
  y: number;
  text: string;
  sub?: string;
  size?: number;
  color?: string;
  bg?: string;
  anchor?: 'start' | 'middle' | 'end';
  opacity?: number;
  rot?: number;
}> = ({x, y, text, sub, size = 72, color = '#fff', bg = 'rgba(12,16,28,0.78)', anchor = 'middle', opacity = 1, rot = 0}) => {
  const w = text.length * size * 0.62 + 90;
  const h = size * 1.5 + (sub ? size * 0.7 : 0);
  const x0 = anchor === 'middle' ? -w / 2 : anchor === 'end' ? -w : 0;
  return (
    <g transform={`translate(${x},${y}) rotate(${rot})`} opacity={opacity}>
      <rect x={x0} y={-size * 1.05} width={w} height={h} rx={22} fill={bg} />
      <rect x={x0} y={-size * 1.05} width="12" height={h} rx={6} fill="#ffb84a" />
      <text x={x0 + 44} y={0} fontFamily={FONT} fontWeight={800} fontSize={size} fill={color} letterSpacing="1">
        {text}
      </text>
      {sub && (
        <text x={x0 + 44} y={size * 0.72} fontFamily={FONT} fontWeight={500} fontSize={size * 0.5} fill="#c9d3e6">
          {sub}
        </text>
      )}
    </g>
  );
};

export const Bubble: React.FC<{
  x: number;
  y: number;
  text: string[];
  size?: number;
  tail?: 'left' | 'right' | 'down';
  opacity?: number;
  scale?: number;
}> = ({x, y, text, size = 64, tail = 'down', opacity = 1, scale = 1}) => {
  const w = Math.max(...text.map((t) => t.length)) * size * 0.56 + 120;
  const h = text.length * size * 1.25 + 70;
  return (
    <g transform={`translate(${x},${y}) scale(${scale})`} opacity={opacity}>
      <path
        d={`M ${-w / 2},${-h / 2} Q ${-w / 2},${-h / 2 - 20} ${-w / 2 + 50},${-h / 2 - 20} L ${w / 2 - 50},${-h / 2 - 20} Q ${w / 2},${-h / 2 - 20} ${w / 2},${-h / 2} L ${w / 2},${h / 2} Q ${w / 2},${h / 2 + 20} ${w / 2 - 50},${h / 2 + 20} L ${
          tail === 'down' ? 60 : w / 2 - 50
        },${h / 2 + 20} L ${tail === 'down' ? 10 : tail === 'right' ? w / 2 - 10 : -w / 2 + 10},${h / 2 + 110} L ${
          tail === 'down' ? -40 : -w / 2 + 50
        },${h / 2 + 20} L ${-w / 2 + 50},${h / 2 + 20} Q ${-w / 2},${h / 2 + 20} ${-w / 2},${h / 2} Z`}
        fill="#fffdf6"
        stroke="#1b1b22"
        strokeWidth="8"
        strokeLinejoin="round"
        filter="url(#softshadow)"
      />
      {text.map((t, i) => (
        <text key={i} x="0" y={-h / 2 + size * 1.15 + 20 + i * size * 1.25} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={size} fill="#1b1b22">
          {t}
        </text>
      ))}
    </g>
  );
};

/* ---------- shared defs ---------- */
export const Defs: React.FC = () => (
  <defs>
    <filter id="softshadow" x="-20%" y="-20%" width="140%" height="150%">
      <feDropShadow dx="0" dy="14" stdDeviation="14" floodColor="#000" floodOpacity="0.35" />
    </filter>
    <linearGradient id="glass" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stopColor="#bfe9ff" stopOpacity="0.55" />
      <stop offset="0.5" stopColor="#7cc3ea" stopOpacity="0.35" />
      <stop offset="1" stopColor="#d9f3ff" stopOpacity="0.6" />
    </linearGradient>
    <linearGradient id="metal" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#e9edf2" />
      <stop offset="0.45" stopColor="#9aa5b1" />
      <stop offset="1" stopColor="#5d6773" />
    </linearGradient>
    <linearGradient id="metalH" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stopColor="#5d6773" />
      <stop offset="0.35" stopColor="#e9edf2" />
      <stop offset="1" stopColor="#7d8894" />
    </linearGradient>
    <linearGradient id="warmwall" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#2b2438" />
      <stop offset="1" stopColor="#6b4a3b" />
    </linearGradient>
    <radialGradient id="glow" cx="50%" cy="50%" r="50%">
      <stop offset="0" stopColor="#ffd98a" stopOpacity="0.95" />
      <stop offset="1" stopColor="#ffd98a" stopOpacity="0" />
    </radialGradient>
    <radialGradient id="glowcyan" cx="50%" cy="50%" r="50%">
      <stop offset="0" stopColor="#7fe3ff" stopOpacity="0.9" />
      <stop offset="1" stopColor="#7fe3ff" stopOpacity="0" />
    </radialGradient>
    <linearGradient id="skyalt" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#050b24" />
      <stop offset="0.45" stopColor="#12408a" />
      <stop offset="0.85" stopColor="#5fa8e6" />
      <stop offset="1" stopColor="#cfe9fb" />
    </linearGradient>
    <linearGradient id="cloudg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset="1" stopColor="#b7cde6" />
    </linearGradient>
    <linearGradient id="fuselage" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset="0.55" stopColor="#e2e8ef" />
      <stop offset="1" stopColor="#8d9bab" />
    </linearGradient>
    <linearGradient id="beam" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#fff2c8" stopOpacity="0.5" />
      <stop offset="1" stopColor="#fff2c8" stopOpacity="0" />
    </linearGradient>
  </defs>
);

/* ---------- environment sets ---------- */
export const Rect: React.FC<{x: number; y: number; w: number; h: number; fill: string; rx?: number; op?: number}> = ({x, y, w, h, fill, rx = 0, op = 1}) => (
  <rect x={x} y={y} width={w} height={h} rx={rx} fill={fill} opacity={op} />
);

export const FactoryWall: React.FC<{tone?: 'warm' | 'cold'}> = ({tone = 'warm'}) => {
  const top = tone === 'warm' ? '#241d33' : '#0f2230';
  const bot = tone === 'warm' ? '#7a5640' : '#35617a';
  return (
    <g>
      <defs>
        <linearGradient id={`fw-${tone}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={top} />
          <stop offset="1" stopColor={bot} />
        </linearGradient>
      </defs>
      <rect x={-1600} y={-900} width={W + 3200} height={H + 1800} fill={`url(#fw-${tone})`} />
      {/* big arched factory windows with light */}
      {[-1000, 40, 1080, 2120, 3160].map((x, i) => (
        <g key={i} transform={`translate(${x},120)`}>
          <path d="M 0,700 L 0,260 Q 0,40 220,40 Q 440,40 440,260 L 440,700 Z" fill={tone === 'warm' ? '#ffcf8a' : '#a9dcff'} opacity="0.85" />
          {[110, 220, 330].map((gx) => (
            <line key={gx} x1={gx} y1="40" x2={gx} y2="700" stroke="#1a1426" strokeWidth="10" />
          ))}
          <line x1="0" y1="260" x2="440" y2="260" stroke="#1a1426" strokeWidth="10" />
          <line x1="0" y1="480" x2="440" y2="480" stroke="#1a1426" strokeWidth="10" />
          <path d={`M 20,700 L 440,700 L ${700 + i * 20},1500 L -200,1500 Z`} fill="url(#beam)" opacity="0.5" />
        </g>
      ))}
      {/* steel trusses */}
      <g stroke="#15101f" strokeWidth="16" opacity="0.9" fill="none">
        <path d="M -1600,60 L 4200,60" />
        <path d="M -1600,200 L 4200,200" strokeWidth="10" />
        {Array.from({length: 22}).map((_, i) => (
          <path key={i} d={`M ${-1600 + i * 280},60 L ${-1460 + i * 280},200 L ${-1320 + i * 280},60`} strokeWidth="9" />
        ))}
      </g>
      {/* hanging lamps */}
      {[300, 1100, 1900, 2700, -500].map((x, i) => (
        <g key={i} transform={`translate(${x},200)`}>
          <line x1="0" y1="0" x2="0" y2="120" stroke="#15101f" strokeWidth="8" />
          <path d="M -70,170 Q 0,90 70,170 Z" fill="#2a2338" />
          <ellipse cx="0" cy="176" rx="70" ry="12" fill="#fff3c9" />
          <circle cx="0" cy="180" r="170" fill="url(#glow)" opacity="0.38" />
        </g>
      ))}
      {/* distant machines */}
      <g fill="#150f20" opacity="0.8">
        <rect x="-300" y="820" width="380" height="380" />
        <rect x="-300" y="760" width="160" height="60" />
        <rect x="500" y="900" width="460" height="300" />
        <rect x="560" y="840" width="120" height="60" />
        <rect x="1500" y="840" width="300" height="360" />
        <rect x="2100" y="880" width="520" height="320" />
        <circle cx="2300" cy="860" r="80" />
      </g>
      {/* floor */}
      <rect x={-1600} y={1180} width={W + 3200} height={900} fill="#201a2b" />
      <rect x={-1600} y={1180} width={W + 3200} height={18} fill="#ffcf8a" opacity="0.35" />
      <rect x={-1600} y={1200} width={W + 3200} height={300} fill="url(#beam)" opacity="0.2" />
    </g>
  );
};

export const Cloud: React.FC<{x: number; y: number; s?: number; op?: number}> = ({x, y, s = 1, op = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={op}>
    <ellipse cx="0" cy="40" rx="320" ry="60" fill="#9db8d6" opacity="0.5" />
    {[
      [-210, 0, 120],
      [-90, -50, 150],
      [60, -70, 170],
      [200, -20, 130],
      [300, 20, 100],
    ].map(([cx, cy, r], i) => (
      <circle key={i} cx={cx} cy={cy} r={r} fill="url(#cloudg)" />
    ))}
  </g>
);

export const Jet: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {/* far wing */}
    <path d="M 260,60 L 620,-120 L 700,-120 L 480,70 Z" fill="#aab6c4" />
    {/* tail */}
    <path d="M -980,-30 L -1280,-420 L -1160,-420 L -820,-60 Z" fill="#f4f7fb" />
    <path d="M -980,-30 L -1280,-420 L -1230,-420 L -940,-40 Z" fill="#1f5fae" />
    <path d="M -1000,10 L -1260,-40 L -1180,-60 L -780,-10 Z" fill="#d7dee8" />
    {/* fuselage */}
    <path d="M -1000,-60 C -700,-120 600,-130 1000,-40 C 1180,-4 1200,40 1000,80 C 600,150 -600,150 -1000,70 C -1050,50 -1050,-40 -1000,-60 Z" fill="url(#fuselage)" />
    {/* livery stripe */}
    <path d="M -980,26 C -600,70 600,72 1040,14 L 1060,40 C 600,110 -600,108 -990,56 Z" fill="#1f5fae" />
    <path d="M -980,8 C -600,50 600,52 1030,-4 L 1036,6 C 600,66 -600,64 -984,18 Z" fill="#ffb84a" />
    {/* panel lines */}
    <g stroke="#9aa6b4" strokeWidth="2" opacity="0.7" fill="none">
      <path d="M -300,-100 C -300,-20 -300,60 -300,130" />
      <path d="M 120,-114 C 120,-30 120,60 120,138" />
      <path d="M 640,-96 C 640,-20 640,60 640,118" />
    </g>
    {/* windows */}
    {Array.from({length: 26}).map((_, i) => (
      <rect key={i} x={-760 + i * 36} y="-52" width="18" height="26" rx="9" fill="#2d4a6b" stroke="#fff" strokeWidth="2" />
    ))}
    {/* cockpit */}
    <path d="M 820,-60 C 900,-62 950,-50 980,-26 L 900,-20 C 870,-24 850,-30 820,-34 Z" fill="#203550" />
    {/* near wing */}
    <path d="M 160,52 L -140,420 L 0,430 L 520,70 Z" fill="#e6ebf2" />
    <path d="M 160,52 L -140,420 L -100,424 L 220,54 Z" fill="#ffffff" opacity="0.6" />
    <path d="M 520,70 L 0,430 L 40,432 L 560,72 Z" fill="#8f9cab" opacity="0.7" />
    {/* engine */}
    <g transform="translate(250,190)">
      <ellipse cx="0" cy="0" rx="150" ry="54" fill="url(#fuselage)" />
      <ellipse cx="150" cy="0" rx="28" ry="50" fill="#1b2330" />
      <ellipse cx="150" cy="0" rx="12" ry="26" fill="#6b7a90" />
      <path d="M -120,-30 L 100,-36" stroke="#fff" strokeWidth="6" opacity="0.5" />
    </g>
  </g>
);

export const Drill: React.FC<{x: number; y: number; s?: number; rot?: number; spin?: boolean}> = ({x, y, s = 1, rot = 0, spin = true}) => {
  const f = useCurrentFrame();
  const off = spin ? (f * 26) % 40 : 0;
  return (
    <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
      {/* bit */}
      <path d="M -600,0 L -350,-14 L -350,14 Z" fill="#c8d0d9" />
      <path d="M -590,0 L -350,-12" stroke="#7a8794" strokeWidth="3" />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <path key={i} d={`M ${-560 + ((i * 40 + off) % 240)},-8 l 14,16`} stroke="#6b7783" strokeWidth="5" />
      ))}
      {/* chuck */}
      <path d="M -350,-48 L -230,-60 L -230,60 L -350,48 Z" fill="url(#metal)" />
      <path d="M -300,-52 L -300,52 M -270,-56 L -270,56" stroke="#4a545f" strokeWidth="4" />
      {/* body */}
      <path d="M -230,-100 C -80,-130 220,-128 360,-92 C 420,-70 420,-20 380,10 L -230,70 Z" fill="#f2c500" />
      <path d="M -230,-100 C -80,-130 220,-128 360,-92 C 250,-100 0,-100 -230,-60 Z" fill="#fff" opacity="0.35" />
      <path d="M -230,70 L 380,10 C 392,40 380,60 340,70 L -230,110 Z" fill="#c79b00" />
      <rect x="-60" y="-70" width="260" height="34" rx="12" fill="#1f1f24" opacity="0.88" />
      <text x="-40" y="-44" fontFamily={FONT} fontWeight={800} fontSize="26" fill="#f2c500">
        POWER DRILL
      </text>
      {/* grip */}
      <path d="M 70,60 L 250,40 C 290,200 300,360 260,470 L 110,490 C 120,330 100,170 70,60 Z" fill="#26262c" />
      <path d="M 110,120 L 238,104 M 114,190 L 252,172 M 118,260 L 260,240 M 120,330 L 264,312" stroke="#46464e" strokeWidth="8" />
      <path d="M 70,60 L 110,490 L 130,486 L 100,66 Z" fill="#fff" opacity="0.12" />
      {/* trigger */}
      <path d="M 40,86 L 100,80 L 96,150 L 54,156 Z" fill="#d93a2f" />
      {/* battery */}
      <path d="M 90,486 L 290,466 L 300,566 L 80,588 Z" fill="#32323a" />
      <rect x="130" y="506" width="120" height="14" rx="7" fill="#f2c500" />
    </g>
  );
};

export const Arrow: React.FC<{x1: number; y1: number; x2: number; y2: number; color?: string; w?: number; op?: number}> = ({x1, y1, x2, y2, color = '#ff6b4a', w = 22, op = 1}) => {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len;
  const uy = dy / len;
  const hx = x2 - ux * w * 1.9;
  const hy = y2 - uy * w * 1.9;
  return (
    <g opacity={op}>
      <line x1={x1} y1={y1} x2={hx} y2={hy} stroke={color} strokeWidth={w} strokeLinecap="round" />
      <path d={`M ${x2},${y2} L ${hx - uy * w * 1.3},${hy + ux * w * 1.3} L ${hx + uy * w * 1.3},${hy - ux * w * 1.3} Z`} fill={color} />
    </g>
  );
};

/** dots drifting along a straight line, looping */
export const Flow: React.FC<{
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  n?: number;
  r?: number;
  color?: string;
  speed?: number;
  spread?: number;
  seed?: string;
  op?: number;
}> = ({x1, y1, x2, y2, n = 18, r = 9, color = '#bff1ff', speed = 0.35, spread = 40, seed = 'a', op = 0.9}) => {
  const f = useCurrentFrame();
  return (
    <g opacity={op}>
      {Array.from({length: n}).map((_, i) => {
        const ph = (random(seed + i) + (f / FPS) * speed * (0.7 + random(seed + 's' + i) * 0.6)) % 1;
        const o = (random(seed + 'o' + i) - 0.5) * spread;
        const nx = -(y2 - y1);
        const ny = x2 - x1;
        const nl = Math.hypot(nx, ny) || 1;
        const px = x1 + (x2 - x1) * ph + (nx / nl) * o;
        const py = y1 + (y2 - y1) * ph + (ny / nl) * o;
        const fade = Math.sin(ph * Math.PI);
        return <circle key={i} cx={px} cy={py} r={r * (0.6 + random(seed + 'r' + i) * 0.8)} fill={color} opacity={fade} />;
      })}
    </g>
  );
};

/** Side-section of the three-layer window. x,y = centre of whole stack. */
export const WindowSection: React.FC<{
  x: number;
  y: number;
  s?: number;
  hole?: boolean;
  outerGlow?: number; // 0..1 stress tint on outer pane
  midGlow?: number;
  crack?: number; // 0..1
  gap?: number; // spacing between panes
  holeY?: number;
  sep?: number; // separation animation
}> = ({x, y, s = 1, hole = true, outerGlow = 0, midGlow = 0, crack = 0, gap = 150, holeY = 250, sep = 1}) => {
  const g = gap * sep;
  const panes = [
    {name: 'outer', cx: -g, w: 120, h: 920, c1: '#8fd0f0', c2: '#3b8cc0'},
    {name: 'mid', cx: 0, w: 60, h: 880, c1: '#a8e0f5', c2: '#5aa6d0'},
    {name: 'inner', cx: g, w: 26, h: 840, c1: '#d3f1fb', c2: '#8cc8e2'},
  ];
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      {/* frame */}
      <rect x={-g - 130} y={-520} width={2 * g + 260} height="100" rx="26" fill="url(#metalH)" />
      <rect x={-g - 130} y={420} width={2 * g + 260} height="100" rx="26" fill="url(#metalH)" />
      {panes.map((p, i) => {
        const glow = p.name === 'outer' ? outerGlow : p.name === 'mid' ? midGlow : 0;
        const top = -p.h / 2;
        const holeTop = holeY - 14;
        return (
          <g key={p.name}>
            <defs>
              <linearGradient id={`pg-${p.name}`} x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" stopColor={p.c1} />
                <stop offset="0.5" stopColor={p.c2} />
                <stop offset="1" stopColor={p.c1} />
              </linearGradient>
            </defs>
            {p.name === 'mid' && hole ? (
              <>
                <rect x={p.cx - p.w / 2} y={top} width={p.w} height={holeTop - top} fill={`url(#pg-${p.name})`} stroke="#e8fbff" strokeWidth="4" opacity="0.92" />
                <rect x={p.cx - p.w / 2} y={holeTop + 28} width={p.w} height={p.h / 2 - holeTop - 28} fill={`url(#pg-${p.name})`} stroke="#e8fbff" strokeWidth="4" opacity="0.92" />
              </>
            ) : (
              <rect x={p.cx - p.w / 2} y={top} width={p.w} height={p.h} fill={`url(#pg-${p.name})`} stroke="#e8fbff" strokeWidth="4" opacity="0.92" />
            )}
            <rect x={p.cx - p.w / 2 + 6} y={top + 10} width={Math.max(6, p.w * 0.12)} height={p.h - 20} fill="#fff" opacity="0.35" />
            {glow > 0 && <rect x={p.cx - p.w / 2 - 6} y={top} width={p.w + 12} height={p.h} fill="#ff6a3d" opacity={glow * 0.55} />}
            {p.name === 'outer' && crack > 0 && (
              <g stroke="#fff" strokeLinecap="round" fill="none" opacity="0.95">
                <path d={`M ${p.cx},${-380 + 760 * (1 - crack)} L ${p.cx - 26},${-200} L ${p.cx + 16},${0} L ${p.cx - 20},${200} L ${p.cx + 10},${380}`} strokeWidth="9" strokeDasharray={`${crack * 1000} 2000`} />
                <path d={`M ${p.cx - 26},-200 L ${p.cx - 50},-150 M ${p.cx + 16},0 L ${p.cx + 48},40 M ${p.cx - 20},200 L ${p.cx - 52},230`} strokeWidth="5" opacity={crack} />
              </g>
            )}
          </g>
        );
      })}
    </g>
  );
};

export const Gauge: React.FC<{x: number; y: number; s?: number; value: number; label?: string; max?: number}> = ({x, y, s = 1, value, label = 'PSI', max = 100}) => {
  const a0 = -210;
  const a1 = 30;
  const ang = a0 + (a1 - a0) * (value / max);
  const pt = (a: number, r: number) => [Math.cos((a * Math.PI) / 180) * r, Math.sin((a * Math.PI) / 180) * r];
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <circle r="330" fill="url(#metal)" />
      <circle r="300" fill="#0e131a" />
      <circle r="290" fill="#f4f1e8" />
      {/* red zone */}
      <path d={`M ${pt(a0 + (a1 - a0) * 0.8, 250)[0]},${pt(a0 + (a1 - a0) * 0.8, 250)[1]} A 250 250 0 0 1 ${pt(a1, 250)[0]},${pt(a1, 250)[1]}`} fill="none" stroke="#d93a2f" strokeWidth="28" />
      {Array.from({length: 21}).map((_, i) => {
        const a = a0 + ((a1 - a0) * i) / 20;
        const [x1, y1] = pt(a, i % 5 === 0 ? 210 : 232);
        const [x2, y2] = pt(a, 270);
        return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#1b1b22" strokeWidth={i % 5 === 0 ? 8 : 4} />;
      })}
      {[0, 5, 10, 15, 20].map((i) => {
        const [tx, ty] = pt(a0 + ((a1 - a0) * i) / 20, 165);
        return (
          <text key={i} x={tx} y={ty + 14} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize="44" fill="#1b1b22">
            {Math.round((max * i) / 20)}
          </text>
        );
      })}
      <text y="200" textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize="40" fill="#555">
        {label}
      </text>
      <g transform={`rotate(${ang})`}>
        <path d="M -40,-8 L 250,0 L -40,8 Z" fill="#d93a2f" />
        <circle r="24" fill="#2b2b33" />
      </g>
      <path d="M -250,-120 C -150,-290 150,-290 250,-120 C 150,-210 -150,-210 -250,-120 Z" fill="#fff" opacity="0.28" />
    </g>
  );
};

export const Sparkles: React.FC<{x: number; y: number; n?: number; r?: number; color?: string; seed?: string; rate?: number}> = ({x, y, n = 16, r = 220, color = '#ffd36a', seed = 'sp', rate = 1}) => {
  const f = useCurrentFrame();
  return (
    <g>
      {Array.from({length: n}).map((_, i) => {
        const life = ((f * rate + random(seed + i) * 40) % 40) / 40;
        const ang = random(seed + 'a' + i) * Math.PI * 2;
        const d = life * r * (0.4 + random(seed + 'd' + i));
        return <circle key={i} cx={x + Math.cos(ang) * d} cy={y + Math.sin(ang) * d + life * life * 60} r={7 * (1 - life)} fill={color} opacity={1 - life} />;
      })}
    </g>
  );
};

export const Confetti = Sparkles;

export const ScreenFade: React.FC<{opacity: number; color?: string}> = ({opacity, color = '#000'}) => (
  <AbsoluteFill style={{background: color, opacity}} />
);

export const Canvas = {W, H};
