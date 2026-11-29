import React from 'react';
import {random, useCurrentFrame} from 'remotion';
import {Layer, W, H} from '../lib/camera';
import {Person, SKINS} from '../lib/person';
import {Arrow, Bubble, FactoryWall, Flow, Gauge, Label, Sparkles, WindowSection, FONT} from '../lib/props';
import {Caption, Crowd, Frame, PlaneWindow, ease, lerp, ramp, useT} from './kit';

const CX = W / 2;
const CY = H / 2;

const Engineer: React.FC<{x: number; y: number; s?: number; expr?: any; flip?: boolean; rot?: number; id?: string; body?: boolean}> = ({x, y, s = 2.4, expr, flip, rot, id = 'engb', body = true}) => (
  <Person id={id} x={x} y={y} s={s} skin={SKINS.tan} hair="swept" hairColor="#241811" shirt="#4b7fb5" shirt2="#2d557f" glasses badge stubble expr={expr} flip={flip} rot={rot} body={body} />
);
const Boss: React.FC<{x: number; y: number; s?: number; expr?: any; flip?: boolean; id?: string}> = ({x, y, s = 2.5, expr, flip, id = 'bossb'}) => (
  <Person id={id} x={x} y={y} s={s} skin={SKINS.light} hair="grey" hairColor="#a9a9b0" shirt="#d9dde3" shirt2="#aab1bb" tie="#b3202a" mustache expr={expr} flip={flip} />
);

/* 12 ────────────────────────────── fat windows get the praise, boss jokes */
export const S12: React.FC = () => {
  const t = useT();
  const f = useCurrentFrame();
  return (
    <Frame
      keys={[
        {t: 0, x: -520, y: 20, z: 1.1},
        {t: 0.38, x: -300, y: 20, z: 1.18},
        {t: 0.6, x: 1100, y: 40, z: 1.15},
        {t: 1, x: 1250, y: 300, z: 1.45},
      ]}
      tint="#ffb35a"
      tintOpacity={0.2}
      hud={
        <g>
          <Caption text="END OF THE MONTH" y={160} size={90} op={ramp(t, 0.1, 0.7) * (1 - ramp(t, 3.0, 3.5))} color="#ffd36a" />
        </g>
      }
    >
      <Layer d={0.35} blur={7}>
        <FactoryWall />
      </Layer>
      <Layer d={1}>
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <PlaneWindow x={380 + i * 620} y={760} s={0.92} hole={false} fat id={`s12f${i}`} />
            <g transform={`translate(${380 + i * 620},${260 + Math.sin(f / 14 + i) * 8})`}>
              <circle r="60" fill="#e6b23a" />
              <text textAnchor="middle" y="20" fontFamily={FONT} fontWeight={900} fontSize="56" fill="#fff">★</text>
            </g>
          </g>
        ))}
        <Sparkles x={1000} y={480} n={30} r={620} seed="s12" color="#ffe08a" />
        <Boss x={2800} y={830} s={2.5} expr={{mouth: 'laugh', brow: 0.7, lx: -0.6, tilt: -4}} />
        <Bubble x={2200} y={290} text={['Maybe next he’ll cut', 'a door in the floor!']} size={66} tail="right" opacity={ramp(t, 4.6, 5.2)} />
        <Crowd x={3500} y={880} n={3} gap={340} s={1.4} laugh seed={9} />
        <text x="3560" y="500" fontFamily={FONT} fontWeight={900} fontSize="130" fill="#ffd36a" opacity={ramp(t, 6.4, 7.0)} transform={`rotate(${Math.sin(f / 5) * 3} 3560 500)`}>
          HA HA HA
        </text>
      </Layer>
      <Layer d={1.5}>
        {/* trapdoor in the floor */}
        <g transform="translate(1800,1400)" opacity={ramp(t, 5.0, 5.8)}>
          <path d="M -420,0 L 420,0 L 560,200 L -560,200 Z" fill="#5a4332" stroke="#2a1d14" strokeWidth="10" />
          <path d="M -300,30 L 300,30 L 400,170 L -400,170 Z" fill="#3a2b20" />
          <circle cx="0" cy="100" r="22" fill="#c8d0d9" />
        </g>
      </Layer>
    </Frame>
  );
};

/* 13 ────────────────────────────── cupholders */
export const S13: React.FC = () => {
  const t = useT();
  return (
    <Frame
      keys={[
        {t: 0, x: 420, y: 120, z: 1.8},
        {t: 1, x: 0, y: 0, z: 1.0},
      ]}
      tint="#4a6a9a"
      tintOpacity={0.35}
      vignette={0.72}
      hud={<Caption text="REASSIGNED: CUPHOLDERS" y={1260} op={ramp(t, 0.6, 1.4) * (1 - ramp(t, 4.4, 5.0))} size={80} color="#c9d7ee" />}
    >
      <Layer d={0.4} blur={4}>
        <rect x={-800} y={-500} width={W + 1600} height={H + 1000} fill="#2b2f3a" />
        <rect x={-800} y={1120} width={W + 1600} height={600} fill="#1b1e26" />
        <rect x="780" y="200" width="800" height="160" rx="10" fill="#e9e4d4" />
        <text x="1180" y="310" textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize="84" fill="#333">CUPHOLDER DEPT.</text>
      </Layer>
      <Layer d={0.9}>
        {/* dusty shelf with the window */}
        <rect x="1620" y="900" width="900" height="26" fill="#4a3f36" />
        <PlaneWindow x={2070} y={620} s={0.62} hole glow={0.2} id="s13w" />
        <g stroke="#cfd6df" strokeWidth="3" opacity="0.5" fill="none">
          <path d="M 1800,360 L 1760,520 L 1900,470 M 1800,360 L 1880,560 M 1800,360 L 1720,400" />
          <path d="M 1800,360 L 1830,330" />
        </g>
      </Layer>
      <Layer d={1.05}>
        <Engineer x={760} y={830} s={1.9} expr={{mouth: 'frown', brow: -0.5, eye: 0.7, lx: 0.8, ly: 0.6, tilt: 4}} id="e13" />
        {/* box of cupholders */}
        <g transform="translate(1120,1150)">
          <path d="M -260,0 L 260,0 L 300,240 L -300,240 Z" fill="#b08a5c" />
          <path d="M -260,0 L 260,0 L 220,-30 L -220,-30 Z" fill="#c9a171" />
          {[-150, 0, 150].map((cx) => (
            <g key={cx}>
              <ellipse cx={cx} cy="-14" rx="62" ry="16" fill="#2a2a30" />
              <ellipse cx={cx} cy="-20" rx="44" ry="10" fill="#4a4a54" />
            </g>
          ))}
        </g>
      </Layer>
    </Frame>
  );
};

/* 14 ────────────────────────────── pressure test */
export const S14: React.FC = () => {
  const t = useT();
  const f = useCurrentFrame();
  const val = lerp(0, 96, ease(ramp(t, 0.8, 6.4)));
  const crack = ramp(t, 7.4, 8.2);
  const red = (Math.sin(f / 7) * 0.5 + 0.5) * ramp(t, 2, 6);
  return (
    <Frame
      keys={[
        {t: 0, x: -520, y: 30, z: 1.05},
        {t: 0.45, x: -480, y: 20, z: 1.9},
        {t: 0.62, x: -380, y: 40, z: 1.5},
        {t: 0.7, x: 760, y: 50, z: 1.1},
        {t: 1, x: 780, y: 40, z: 2.0},
      ]}
      shake={lerp(0.4, 4, ramp(t, 1, 8)) * (t > 9.6 ? 0.2 : 1)}
      tint="#ff3b30"
      tintOpacity={0.06 + red * 0.16}
      vignette={0.75}
      hud={
        <g>
          <Caption text="2×  FLIGHT PRESSURE" y={170} size={96} op={ramp(t, 0.3, 1.0)} color="#ffd36a" />
          {t > 9.4 && <Caption text="NOBODY BREATHES." y={1270} size={96} op={ramp(t, 9.4, 10.0)} />}
        </g>
      }
    >
      <Layer d={0.3}>
        <rect x={-800} y={-500} width={W + 1600} height={H + 1000} fill="#10151d" />
        {Array.from({length: 16}).map((_, i) => (
          <g key={i}>
            <rect x={-800 + i * 280} y={-500} width="40" height={H + 1000} fill="#1a212c" />
            {Array.from({length: 10}).map((__, j) => (
              <circle key={j} cx={-780 + i * 280} cy={-300 + j * 220} r="7" fill="#3a4658" />
            ))}
          </g>
        ))}
      </Layer>
      <Layer d={0.8} blur={4}>
        <Crowd x={-700} y={820} n={3} gap={300} s={1.2} color="#07090e" seed={5} />
      </Layer>
      <Layer d={1}>
        <circle cx={CX - 620} cy={CY} r={460} fill="#ff3b30" opacity={0.08 + red * 0.16} />
        <Gauge x={CX - 620} y={CY + 20} s={1.3} value={val + Math.sin(f * 1.7) * (val > 80 ? 1.5 : 0)} label="PSI × 100" />
        <g transform={`translate(${CX + 780},${CY + 30})`}>
          <rect x="-520" y="-640" width="1040" height="1280" rx="40" fill="#242d3a" stroke="#5d6773" strokeWidth="14" />
          <WindowSection x={0} y={0} s={1.15} hole gap={150} crack={crack} outerGlow={ramp(t, 3, 8) * 0.45} />
          {Array.from({length: 7}).map((_, i) => (
            <Arrow key={i} x1={420} y1={-440 + i * 150} x2={240} y2={-440 + i * 150} color="#ff6b4a" w={16 + red * 6} op={0.55 + red * 0.4} />
          ))}
          <Label x={0} y={-690} text="WINDOW UNDER TEST" size={54} />
        </g>
        {crack > 0 && <rect x={-800} y={-500} width={W + 1600} height={H + 1000} fill="#fff" opacity={Math.max(0, 0.55 - ramp(t, 7.4, 7.7)) * 0.6} />}
      </Layer>
    </Frame>
  );
};

/* 15 ────────────────────────────── the needle holds */
export const S15: React.FC = () => {
  const t = useT();
  const f = useCurrentFrame();
  return (
    <Frame
      keys={[
        {t: 0, x: -640, y: 40, z: 1.7},
        {t: 0.5, x: -300, y: 10, z: 1.25},
        {t: 1, x: 40, y: 0, z: 1.0},
      ]}
      tint="#58e0a0"
      tintOpacity={0.14}
      hud={<Caption text="THE MIDDLE PANE DOESN'T EVEN FLINCH" y={1270} size={76} op={ramp(t, 0.8, 1.5)} />}
    >
      <Layer d={0.3}>
        <rect x={-800} y={-500} width={W + 1600} height={H + 1000} fill="#10151d" />
      </Layer>
      <Layer d={1}>
        <Gauge x={CX - 760} y={CY + 20} s={1.0} value={96 + Math.sin(f * 1.9) * 0.4} label="PSI × 100" />
        <g transform={`translate(${CX - 20},${CY + 20})`}>
          <WindowSection x={0} y={0} s={0.8} hole gap={150} crack={1} midGlow={0} />
          <rect x="-12" y="-450" width="24" height="900" fill="#5dff9a" opacity={0.12 + 0.06 * Math.sin(f / 10)} />
          <Label x={0} y={-470} text="MIDDLE PANE: PERFECT" sub="zero strain" size={50} color="#bff7d6" />
        </g>
        <Boss x={2120} y={880} s={1.55} expr={{mouth: 'o', brow: 0.9, lx: -0.7, tilt: -3}} id="b15" />
        <Engineer x={2520} y={820} s={1.35} expr={{mouth: 'smile', brow: 0.4, lx: -0.4}} id="e15" />
      </Layer>
      <Layer d={1.4}>
        <Sparkles x={CX + 200} y={CY} n={16} r={500} seed="s15" color="#8affc0" rate={0.5} />
      </Layer>
    </Frame>
  );
};

/* 16 ────────────────────────────── equal push, no strain */
export const S16: React.FC = () => {
  const t = useT();
  const f = useCurrentFrame();
  const s = 1.0;
  const wy = CY + 10;
  const g = 150 * s;
  const len = 170 + Math.sin(f / 9) * 18;
  return (
    <Frame
      keys={[
        {t: 0, x: -300, y: 0, z: 0.95, r: 1.5},
        {t: 0.45, x: 0, y: 40, z: 1.1, r: 0},
        {t: 1, x: 120, y: 60, z: 1.3, r: -1.5},
      ]}
      tint="#58c8ff"
      tintOpacity={0.16}
      hud={
        <g>
          <Caption text="EQUAL PUSH  =  NO STRAIN" y={190} size={106} color="#ffd36a" op={ramp(t, 4.6, 5.4)} />
          <Caption text="the hole lets cabin air flow into the gap" y={1270} size={70} op={ramp(t, 0.5, 1.2) * (1 - ramp(t, 4.2, 4.8))} />
        </g>
      }
    >
      <Layer d={0.2}>
        <rect x={-800} y={-600} width={W + 1600} height={H + 1200} fill="#081423" />
      </Layer>
      <Layer d={1}>
        <WindowSection x={CX} y={wy} s={s} hole gap={150} />
        <Flow x1={CX + g * 0.9} y1={wy + 250 * s} x2={CX - g * 0.9} y2={wy + 250 * s} n={10} r={9} color="#aef0ff" speed={0.7} seed="e16" spread={8} />
        {/* push from outer-gap side → */}
        {[-240, -60, 120].map((dy, i) => (
          <Arrow key={'l' + i} x1={CX - g * 0.95} y1={wy + dy} x2={CX - g * 0.95 + len * 0.55} y2={wy + dy} color="#ffb84a" w={18} />
        ))}
        {/* push from cabin-gap side ← */}
        {[-240, -60, 120].map((dy, i) => (
          <Arrow key={'r' + i} x1={CX + g * 0.95} y1={wy + dy} x2={CX + g * 0.95 - len * 0.55} y2={wy + dy} color="#ffb84a" w={18} />
        ))}
        <text x={CX} y={wy - 560} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize="170" fill="#fff" opacity={ramp(t, 3.2, 4.0)}>
          =
        </text>
        <Label x={CX} y={wy + 560} text="MIDDLE PANE" sub="pushed equally from both sides" size={50} opacity={ramp(t, 3.0, 3.8)} />
      </Layer>
    </Frame>
  );
};

/* 17 ────────────────────────────── outer pane carries the load */
export const S17: React.FC = () => {
  const t = useT();
  const f = useCurrentFrame();
  const s = 1.0;
  const wy = CY + 10;
  const g = 150 * s;
  return (
    <Frame
      keys={[
        {t: 0, x: -g - 40, y: 20, z: 1.0},
        {t: 0.55, x: -g - 20, y: 20, z: 1.08},
        {t: 1, x: 40, y: 20, z: 1.05},
      ]}
      tint="#ff8a4a"
      tintOpacity={0.14}
    >
      <Layer d={0.2}>
        <rect x={-800} y={-600} width={W + 1600} height={H + 1200} fill="#081423" />
      </Layer>
      <Layer d={1}>
        <WindowSection x={CX} y={wy} s={s} hole gap={150} outerGlow={0.5 + 0.3 * Math.sin(f / 8)} midGlow={0} />
        {[-300, -150, 0, 150, 300].map((dy, i) => (
          <Arrow key={i} x1={CX - g + 40} y1={wy + dy * s * 0.9} x2={CX - g - 330} y2={wy + dy * s * 0.9} color="#ff5a3a" w={26 + Math.sin(f / 6 + i) * 3} />
        ))}
        <Label x={CX - g} y={wy - 560} text="OUTER PANE" sub="carries the WHOLE load" size={56} />
        <Label x={CX} y={wy + 570} text="MIDDLE PANE" sub="brand-new spare" size={56} opacity={ramp(t, 2.2, 3.0)} color="#bff7d6" />
        <Sparkles x={CX} y={wy - 100} n={14} r={260} seed="s17" color="#8affc0" rate={0.5} />
      </Layer>
    </Frame>
  );
};

/* 18 ────────────────────────────── moisture escapes */
export const S18: React.FC = () => {
  const t = useT();
  const f = useCurrentFrame();
  return (
    <Frame
      keys={[
        {t: 0, x: 0, y: 40, z: 1.0},
        {t: 1, x: 580, y: 140, z: 1.6},
      ]}
      tint="#7cd6ff"
      tintOpacity={0.22}
      hud={<Caption text="MOISTURE ESCAPES  →  NO FOG" y={1270} size={82} op={ramp(t, 0.5, 1.2)} />}
    >
      <Layer d={0.3} blur={5}>
        <FactoryWall tone="cold" />
      </Layer>
      <Layer d={1}>
        <PlaneWindow x={820} y={720} s={1.5} hole fog={0.95} id="s18a" />
        <Label x={820} y={110} text="NO HOLE" sub="fogs up" size={56} color="#ffb3a8" />
        <PlaneWindow x={1900} y={720} s={1.5} hole glow={0.35} id="s18b" />
        <Label x={1900} y={110} text="BLEED HOLE" sub="stays clear" size={56} color="#bff7d6" />
        {/* wisps leaving through the hole */}
        {Array.from({length: 9}).map((_, i) => {
          const ph = ((f / 60) * 0.5 + i / 9) % 1;
          return <circle key={i} cx={1900 + Math.sin(ph * 9 + i) * 40 * ph} cy={720 + 230 * 1.5 - ph * 420} r={10 + ph * 22} fill="#e9f7ff" opacity={(1 - ph) * 0.7} />;
        })}
        <Sparkles x={1900} y={1070} n={8} r={160} seed="s18" color="#dff6ff" rate={0.5} />
      </Layer>
    </Frame>
  );
};

/* 19 ────────────────────────────── two kids, one door */
export const S19: React.FC = () => {
  const t = useT();
  const f = useCurrentFrame();
  const strain = Math.sin(f / 7) * 1.2;
  return (
    <Frame
      keys={[
        {t: 0, x: -260, y: 20, z: 1.15, r: 1.5},
        {t: 1, x: 260, y: 10, z: 1.3, r: -1.5},
      ]}
      tint="#ffb35a"
      tintOpacity={0.18}
      hud={<Caption text="SAME STRENGTH  →  THE DOOR DOESN'T MOVE" y={1270} size={74} op={ramp(t, 0.8, 1.6)} />}
    >
      <Layer d={0.3} blur={5}>
        <rect x={-800} y={-600} width={W + 1600} height={H + 1200} fill="#6c8fb8" />
        <rect x={-800} y={1120} width={W + 1600} height={700} fill="#7a5c43" />
        {Array.from({length: 12}).map((_, i) => (
          <rect key={i} x={-300 + i * 300} y={-100} width="200" height="360" rx="14" fill="#d9e8f5" opacity="0.7" />
        ))}
      </Layer>
      <Layer d={1}>
        <rect x={CX - 90} y={150} width="180" height="1160" rx="10" fill="#8a5a36" stroke="#4a2f1b" strokeWidth="12" />
        <rect x={CX - 60} y={200} width="120" height="480" rx="8" fill="#9b6a42" />
        <rect x={CX - 60} y={740} width="120" height="480" rx="8" fill="#9b6a42" />
        <circle cx={CX + 40} cy={720} r="20" fill="#e6b23a" />
        <Person id="kidL" x={CX - 720} y={760} s={1.9} skin={SKINS.light} hair="kid" hairColor="#5a3418" shirt="#e2543a" shirt2="#b2381f" rot={10 + strain} expr={{mouth: 'flat', brow: -0.6, eye: 0.8, lx: 1, tilt: 6, talk: 0.2}} />
        <Person id="kidR" x={CX + 720} y={760} s={1.9} skin={SKINS.deep} hair="kid" hairColor="#150d08" shirt="#2e9f6b" shirt2="#1f7a50" rot={-10 - strain} flip expr={{mouth: 'flat', brow: -0.6, eye: 0.8, lx: 1, tilt: 6, talk: 0.2}} />
        {/* hands on the door */}
        <circle cx={CX - 120} cy={820} r="46" fill="#e8b793" />
        <circle cx={CX + 120} cy={820} r="46" fill="#7d4a2e" />
        <Arrow x1={CX - 600} y1={1090} x2={CX - 260} y2={1090} color="#ffb84a" w={26} />
        <Arrow x1={CX + 600} y1={1090} x2={CX + 260} y2={1090} color="#ffb84a" w={26} />
        <Sparkles x={CX} y={820} n={8} r={150} seed="s19" color="#fff" rate={0.7} />
      </Layer>
    </Frame>
  );
};

/* 20 ────────────────────────────── bleed hole, 2 feet from your face */
export const S20: React.FC = () => {
  const t = useT();
  const f = useCurrentFrame();
  const hx = 1900;
  const hy = 690 + 230 * 1.35;
  return (
    <Frame
      keys={[
        {t: 0, x: -100, y: 40, z: 1.0},
        {t: 0.6, x: 300, y: 200, z: 1.5},
        {t: 1, x: hx - CX, y: hy - CY, z: 3.0},
      ]}
      tint="#ffd9a0"
      tintOpacity={0.16}
      hud={
        <g>
          <Caption text="IT'S CALLED A BLEED HOLE" y={190} size={96} color="#ffd36a" op={ramp(t, 0.2, 0.9)} />
          <Caption text="about two feet from your face" sub="on your next flight" y={1250} size={78} op={ramp(t, 1.6, 2.4)} />
        </g>
      }
    >
      <Layer d={0.3} blur={8}>
        <rect x={-800} y={-600} width={W + 1600} height={H + 1200} fill="#a9b6c6" />
        {Array.from({length: 8}).map((_, i) => (
          <rect key={i} x={-300 + i * 520} y="120" width="260" height="360" rx="120" fill="#d7e8f7" opacity="0.5" />
        ))}
      </Layer>
      <Layer d={1}>
        <PlaneWindow x={hx} y={690} s={1.35} hole glow={0.8 + 0.2 * Math.sin(f / 8)} id="s20w" />
        <path d={`M ${hx - 600} 1380 L ${hx + 600} 1380`} stroke="#fff" strokeWidth="0" />
      </Layer>
      <Layer d={1.2}>
        <Person id="pax" x={760} y={840} s={2.0} skin={SKINS.brown} hair="bun" hairColor="#1a0f0a" shirt="#7a3b8c" shirt2="#582a66" expr={{mouth: 'smile', brow: 0.4, lx: 1, ly: 0.5, tilt: -3}} />
        <path d={`M 820,${hy - 40} L ${hx - 60},${hy - 40}`} stroke="#ffd36a" strokeWidth="8" strokeDasharray="22 16" opacity={ramp(t, 1.4, 2.0)} />
      </Layer>
    </Frame>
  );
};

/* 21 ────────────────────────────── the safest window */
export const S21: React.FC = () => {
  const t = useT();
  return (
    <Frame
      keys={[
        {t: 0, x: -200, y: 40, z: 1.55},
        {t: 0.55, x: 0, y: 0, z: 1.15},
        {t: 1, x: 40, y: -20, z: 0.9},
      ]}
      tint="#ffd36a"
      tintOpacity={0.2}
      hud={
        <g>
          <rect x="0" y={H - 420} width={W} height="420" fill="#000" opacity={0.45 * ramp(t, 3.4, 4.2)} />
          <Caption text="THE SAFEST WINDOW ON THE PLANE" y={H - 240} size={104} op={ramp(t, 3.6, 4.4)} />
          <Caption text="IS THE ONE WITH THE HOLE." y={H - 110} size={104} color="#ffd36a" op={ramp(t, 5.0, 5.8)} />
        </g>
      }
    >
      <Layer d={0.35} blur={7}>
        <FactoryWall />
      </Layer>
      <Layer d={0.8} blur={3}>
        <Boss x={380} y={860} s={1.7} expr={{mouth: 'flat', brow: -0.3, eye: 0.8, lx: 0.9, ly: 0.3, tilt: -2}} id="b21" />
      </Layer>
      <Layer d={1}>
        <Engineer x={1020} y={800} s={2.5} expr={{mouth: 'smile', brow: 0.4, lx: 0.8, ly: -0.1, tilt: 2}} id="e21" />
        <circle cx={2000} cy={700} r={520} fill="url(#glow)" opacity="0.55" />
        <PlaneWindow x={2000} y={700} s={1.25} hole glow={0.9} id="s21w" />
        <Sparkles x={2000} y={700} n={28} r={520} seed="s21" color="#ffe08a" />
      </Layer>
    </Frame>
  );
};
