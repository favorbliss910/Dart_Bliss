import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Camera, CamKey, FPS, H, W} from '../lib/camera';
import {Defs, Finish, FONT} from '../lib/props';

export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const useT = () => useCurrentFrame() / FPS;
/** 0..1 ramp between seconds a and b */
export const ramp = (t: number, a: number, b: number) => clamp((t - a) / Math.max(0.001, b - a));
export const ease = (p: number) => p * p * (3 - 2 * p);
export const lerp = (a: number, b: number, p: number) => a + (b - a) * p;

export const Frame: React.FC<{
  keys: CamKey[];
  shake?: number;
  drift?: number;
  tint?: string;
  tintOpacity?: number;
  vignette?: number;
  hud?: React.ReactNode;
  bg?: string;
  children: React.ReactNode;
}> = ({keys, shake, drift, tint, tintOpacity, vignette, hud, bg = '#05070d', children}) => (
  <AbsoluteFill style={{background: bg}}>
    <svg width="0" height="0" style={{position: 'absolute'}}>
      <Defs />
    </svg>
    <Camera keys={keys} shake={shake} drift={drift}>
      {children}
    </Camera>
    <Finish tint={tint} tintOpacity={tintOpacity} vignette={vignette} />
    {hud && (
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', left: 0, top: 0}}>
        {hud}
      </svg>
    )}
  </AbsoluteFill>
);

/** big on-screen caption (screen space, not affected by camera) */
export const Caption: React.FC<{text: string; sub?: string; x?: number; y?: number; op?: number; size?: number; align?: 'start' | 'middle'; color?: string}> = ({
  text,
  sub,
  x = W / 2,
  y = H - 170,
  op = 1,
  size = 84,
  align = 'middle',
  color = '#fff',
}) => (
  <g opacity={op} transform={`translate(0,${(1 - op) * 24})`}>
    <rect x={align === 'middle' ? x - text.length * size * 0.36 - 60 : x - 50} y={y - size * 1.0} width={text.length * size * 0.72 + 120} height={size * 1.35 + (sub ? size * 0.7 : 0)} rx={26} fill="#05070d" opacity="0.58" />
    <text x={x} y={y} textAnchor={align} fontFamily={FONT} fontWeight={900} fontSize={size} fill="#000" opacity="0.5" transform="translate(4,6)" letterSpacing="2">
      {text}
    </text>
    <text x={x} y={y} textAnchor={align} fontFamily={FONT} fontWeight={900} fontSize={size} fill={color} letterSpacing="2">
      {text}
    </text>
    {sub && (
      <text x={x} y={y + size * 0.8} textAnchor={align} fontFamily={FONT} fontWeight={600} fontSize={size * 0.5} fill="#ffd89a">
        {sub}
      </text>
    )}
  </g>
);

export const Crowd: React.FC<{x: number; y: number; n: number; gap?: number; s?: number; color?: string; laugh?: boolean; seed?: number}> = ({
  x,
  y,
  n,
  gap = 220,
  s = 1,
  color = '#120d1c',
  laugh,
  seed = 0,
}) => {
  const f = useCurrentFrame();
  return (
    <g>
      {Array.from({length: n}).map((_, i) => {
        const bob = laugh ? Math.abs(Math.sin(f * 0.33 + i * 1.7 + seed)) * 26 * s : Math.sin(f / 50 + i) * 4;
        const hy = y + (i % 2) * 40 * s - bob;
        const cx = x + i * gap;
        return (
          <g key={i} transform={`translate(${cx},${hy})`}>
            <ellipse cx="0" cy={150 * s} rx={120 * s} ry={150 * s} fill={color} />
            <circle cx="0" cy="0" r={64 * s} fill={color} />
            <ellipse cx={-22 * s} cy={-14 * s} rx={26 * s} ry={30 * s} fill="#fff" opacity="0.05" />
          </g>
        );
      })}
    </g>
  );
};

/** airliner window, front view */
export const PlaneWindow: React.FC<{
  x: number;
  y: number;
  s?: number;
  hole?: boolean;
  fog?: number;
  glow?: number;
  fat?: boolean;
  night?: boolean;
  id?: string;
  children?: React.ReactNode;
}> = ({x, y, s = 1, hole = true, fog = 0, glow = 0, fat = false, night = false, id = 'pw', children}) => {
  const f = useCurrentFrame();
  const bez = fat ? 110 : 56;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <defs>
        <clipPath id={`${id}-clip`}>
          <rect x={-270 + bez} y={-370 + bez} width={540 - bez * 2} height={740 - bez * 2} rx={220 - bez * 0.6} />
        </clipPath>
        <linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={night ? '#0a1330' : '#2d6fc4'} />
          <stop offset="1" stopColor={night ? '#1d2a55' : '#bfe0f7'} />
        </linearGradient>
      </defs>
      <rect x="-300" y="-400" width="600" height="800" rx="260" fill="#cfd5dc" />
      <rect x="-300" y="-400" width="600" height="800" rx="260" fill="url(#metal)" opacity="0.55" />
      <rect x={-270} y={-370} width={540} height={740} rx={230} fill="#0d1218" />
      <g clipPath={`url(#${id}-clip)`}>
        <rect x="-300" y="-400" width="600" height="800" fill={`url(#${id}-sky)`} />
        <ellipse cx="-80" cy="170" rx="260" ry="70" fill="#fff" opacity="0.85" />
        <ellipse cx="120" cy="200" rx="220" ry="60" fill="#fff" opacity="0.9" />
        <circle cx="120" cy="-200" r="80" fill="#fff6c8" opacity={night ? 0.5 : 0.95} />
        <path d="M -300,-400 L -60,-400 L -300,60 Z" fill="#fff" opacity="0.12" />
        {fog > 0 && (
          <g>
            <rect x="-300" y="-400" width="600" height="800" fill="#e9f3fa" opacity={fog * 0.88} />
            {Array.from({length: 26}).map((_, i) => (
              <circle key={i} cx={-220 + ((i * 97) % 440)} cy={-300 + ((i * 151) % 620)} r={6 + (i % 4) * 3} fill="#fff" opacity={fog * 0.6} />
            ))}
            <path d={`M -200,${-100 + Math.sin(f / 30) * 10} C -100,-160 100,-40 200,-120`} stroke="#fff" strokeWidth="24" opacity={fog * 0.5} fill="none" />
          </g>
        )}
        {glow > 0 && <rect x="-300" y="-400" width="600" height="800" fill="#bff1ff" opacity={glow * 0.18} />}
      </g>
      {fat && <rect x={-270 + bez / 2} y={-370 + bez / 2} width={540 - bez} height={740 - bez} rx={200} fill="none" stroke="#e6b23a" strokeWidth="14" />}
      {/* glass highlight */}
      <path d="M -210,-290 C -120,-340 60,-340 150,-300 L 40,-150 C -40,-190 -150,-180 -210,-130 Z" fill="#fff" opacity="0.1" />
      {hole && (
        <g transform="translate(0,230)">
          {glow > 0 && <circle r={90 + glow * 40} fill="url(#glowcyan)" opacity={glow} />}
          <circle r="16" fill="#0a0d12" stroke="#e9edf2" strokeWidth="5" />
          <circle cx="-4" cy="-4" r="4" fill="#fff" opacity="0.8" />
        </g>
      )}
      {children}
    </g>
  );
};
