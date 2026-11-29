import React from 'react';
import {random, useCurrentFrame} from 'remotion';
import {Layer, W, H} from '../lib/camera';
import {Person, SKINS} from '../lib/person';
import {Arrow, Bubble, Cloud, Drill, FactoryWall, Flow, Jet, Label, Sparkles, WindowSection, FONT} from '../lib/props';
import {Caption, Crowd, Frame, PlaneWindow, ease, lerp, ramp, useT} from './kit';

const CX = W / 2;
const CY = H / 2;

const Engineer: React.FC<{x: number; y: number; s?: number; expr?: any; flip?: boolean; rot?: number; id?: string}> = ({x, y, s = 2.4, expr, flip, rot, id = 'eng'}) => (
  <Person id={id} x={x} y={y} s={s} skin={SKINS.tan} hair="swept" hairColor="#241811" shirt="#4b7fb5" shirt2="#2d557f" glasses badge stubble expr={expr} flip={flip} rot={rot} />
);

/* 1 ─────────────────────────────── cold open */
export const S01: React.FC = () => {
  const t = useT();
  return (
    <Frame
      keys={[
        {t: 0, x: -140, y: 40, z: 1.0, r: 1.2},
        {t: 1, x: 60, y: -20, z: 1.32, r: -0.8},
      ]}
      tint="#ffb35a"
      tintOpacity={0.25}
      hud={<Caption text="THE WINDOW WITH A HOLE" sub="a true-to-engineering story" x={150} y={1200} align="start" op={ramp(t, 0.4, 1.2) * (1 - ramp(t, 3.6, 4.3))} size={86} />}
    >
      <Layer d={0.35} blur={7}>
        <FactoryWall />
      </Layer>
      <Layer d={0.7} blur={3}>
        <Crowd x={-200} y={760} n={9} gap={330} s={1.5} laugh />
      </Layer>
      <Layer d={1}>
        <PlaneWindow x={2050} y={700} s={1.25} hole glow={0.5 + 0.3 * Math.sin(t * 3)} id="s1w" />
        <Engineer x={1050} y={820} s={2.6} expr={{mouth: 'smirk', brow: -0.3, lx: 0.9, ly: 0.1, tilt: -2}} />
      </Layer>
      <Layer d={1.6}>
        <Drill x={W * 0.52 + (1 - ease(ramp(t, 0, 1.6))) * 400} y={1330} s={1.0} rot={-12} />
      </Layer>
    </Frame>
  );
};

/* 2 ─────────────────────────────── 7 miles up */
export const S02: React.FC = () => {
  const t = useT();
  const f = useCurrentFrame();
  const alt = Math.round(lerp(31000, 37000, ease(ramp(t, 0.2, 4.2))) / 10) * 10;
  return (
    <Frame
      keys={[
        {t: 0, x: -520, y: 60, z: 1.0},
        {t: 0.6, x: 180, y: 40, z: 1.1},
        {t: 1, x: 460, y: 90, z: 1.9},
      ]}
      tint="#7fb4ff"
      tintOpacity={0.12}
      hud={
        <g>
          <Label x={150} y={150} anchor="start" text={`${alt.toLocaleString('en-US')} FT`} sub="≈ 7 MILES UP" size={86} />
          <Caption text="AIR TOO THIN TO BREATHE" x={W / 2} y={1260} op={ramp(t, 2.6, 3.4)} size={80} />
        </g>
      }
    >
      <Layer d={0.1}>
        <rect x={-800} y={-600} width={W + 1600} height={H + 1200} fill="url(#skyalt)" />
        {Array.from({length: 70}).map((_, i) => (
          <circle key={i} cx={random('st' + i) * (W + 1000) - 500} cy={random('sy' + i) * 700 - 300} r={1 + random('sr' + i) * 3} fill="#fff" opacity={0.3 + random('so' + i) * 0.7} />
        ))}
      </Layer>
      <Layer d={0.35}>
        {[0, 1, 2, 3].map((i) => (
          <Cloud key={i} x={((i * 900 - f * 2.2) % 3600) - 500} y={1560 + (i % 2) * 90} s={2.6} op={0.85} />
        ))}
      </Layer>
      <Layer d={0.7}>
        {[0, 1, 2].map((i) => (
          <Cloud key={i} x={((i * 1400 - f * 6) % 4200) - 700} y={1500 + (i % 2) * 120} s={2.0} />
        ))}
      </Layer>
      <Layer d={1}>
        <Jet x={1100} y={640 + Math.sin(t * 1.3) * 12} s={1.0} />
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <rect key={i} x={-1600 - i * 40} y={600 + i * 12 + 60} width={1200 - i * 80} height={6} rx={3} fill="#fff" opacity={0.18 - i * 0.02} />
        ))}
      </Layer>
      <Layer d={1.5} opacity={0.85}>
        <Cloud x={((-f * 16) % 5400) + 3600} y={1900} s={3.4} />
      </Layer>
    </Frame>
  );
};

/* 3 ─────────────────────────────── cabin is a balloon */
export const S03: React.FC = () => {
  const t = useT();
  const f = useCurrentFrame();
  const pulse = 1 + Math.sin(f / 14) * 0.012;
  const R = 520;
  const cx = CX - 80;
  const cy = CY - 60;
  const ang = -38;
  const wx = cx + Math.cos((ang * Math.PI) / 180) * R;
  const wy = cy + Math.sin((ang * Math.PI) / 180) * R;
  const crack = ramp(t, 8.6, 9.8);
  return (
    <Frame
      keys={[
        {t: 0, x: 0, y: 0, z: 0.82},
        {t: 0.55, x: 40, y: -40, z: 1.0},
        {t: 0.9, x: wx - CX, y: wy - CY, z: 3.1, r: -2},
        {t: 1, x: wx - CX + 20, y: wy - CY, z: 3.5, r: -3},
      ]}
      shake={crack > 0 ? 3 : 0}
      tint="#4a7bd8"
      tintOpacity={0.16}
      hud={
        <g>
          <Caption text="CABIN AIR PUSHES OUT" sub="on every wall — including every window" y={1240} op={ramp(t, 2.0, 2.8) * (1 - ramp(t, 7.6, 8.2))} size={78} />
          <Caption text="ONE CRACKED WINDOW…" sub="and everything goes wrong" y={1240} op={ramp(t, 8.4, 9.2)} size={78} color="#ff8a7a" />
        </g>
      }
    >
      <Layer d={0.2}>
        <rect x={-800} y={-600} width={W + 1600} height={H + 1200} fill="url(#skyalt)" />
        <rect x={-800} y={-600} width={W + 1600} height={H + 1200} fill="#050b24" opacity="0.55" />
      </Layer>
      <Layer d={1}>
        <g transform={`translate(${cx},${cy}) scale(${pulse}) translate(${-cx},${-cy})`}>
          {/* balloon-like halo */}
          <circle cx={cx} cy={cy} r={R + 120} fill="#8cc8ff" opacity="0.12" />
          <circle cx={cx} cy={cy} r={R + 40} fill="#0d1b36" />
          <circle cx={cx} cy={cy} r={R} fill="#f1e6cf" />
          <circle cx={cx} cy={cy} r={R} fill="url(#glow)" opacity="0.55" />
          {/* floor + seats */}
          <path d={`M ${cx - R + 30},${cy + 140} L ${cx + R - 30},${cy + 140}`} stroke="#9a8f7c" strokeWidth="14" />
          {[-380, -200, -20, 160, 340].map((sx, i) => (
            <g key={i} transform={`translate(${cx + sx},${cy + 40})`}>
              <rect x="-56" y="-120" width="112" height="170" rx="40" fill="#2f4d7f" />
              <rect x="-46" y="-110" width="92" height="64" rx="30" fill="#3d63a0" />
              <circle cx="0" cy="-168" r="42" fill="#2a2038" />
              <rect x="-70" y="40" width="140" height="60" rx="20" fill="#223a63" />
            </g>
          ))}
          <ellipse cx={cx} cy={cy - 200} rx="380" ry="70" fill="#fff" opacity="0.18" />
          {/* wall ring */}
          <circle cx={cx} cy={cy} r={R + 18} fill="none" stroke="url(#metalH)" strokeWidth="46" />
          {/* windows on the wall */}
          {[-120, -80, -38, 4, 46, 88, 130, 172, 214].map((a, i) => {
            const rad = (a * Math.PI) / 180;
            const px = cx + Math.cos(rad) * R;
            const py = cy + Math.sin(rad) * R;
            const hot = a === -38;
            return (
              <g key={a} transform={`translate(${px},${py}) rotate(${a + 90})`}>
                <rect x="-26" y="-40" width="52" height="76" rx="22" fill={hot ? '#bff1ff' : '#7fa7cf'} stroke="#e9edf2" strokeWidth="6" />
              </g>
            );
          })}
        </g>
        {/* air molecules pushing outward from centre */}
        {Array.from({length: 22}).map((_, i) => {
          const a = (i / 22) * Math.PI * 2;
          return <Flow key={i} x1={cx + Math.cos(a) * 160} y1={cy + Math.sin(a) * 160} x2={cx + Math.cos(a) * (R - 40)} y2={cy + Math.sin(a) * (R - 40)} n={5} r={11} color="#fff7d6" speed={0.35} seed={'b' + i} spread={30} />;
        })}
      </Layer>
      <Layer d={1.2}>
        {Array.from({length: 18}).map((_, i) => {
          const a = (i / 18) * Math.PI * 2 + 0.1;
          const push = 40 + 26 * Math.sin(f / 10 + i);
          const r0 = R + 70;
          return <Arrow key={i} x1={cx + Math.cos(a) * r0} y1={cy + Math.sin(a) * r0} x2={cx + Math.cos(a) * (r0 + 110 + push)} y2={cy + Math.sin(a) * (r0 + 110 + push)} w={20} />;
        })}
      </Layer>
      <Layer d={1.3}>
        <circle cx={wx} cy={wy} r={90 + Math.sin(f / 6) * 10} fill="url(#glowcyan)" opacity={0.9} />
        {crack > 0 && (
          <g stroke="#fff" strokeWidth="6" strokeLinecap="round" fill="none" transform={`translate(${wx},${wy}) rotate(${ang + 90})`}>
            <path d={`M 0,-34 L -8,-10 L 7,6 L -4,${34 * crack}`} strokeDasharray={`${crack * 140} 300`} />
          </g>
        )}
        {crack > 0 && <circle cx={wx} cy={wy} r={150} fill="#ff3b30" opacity={0.2 * crack * (0.6 + 0.4 * Math.sin(f / 3))} />}
      </Layer>
    </Frame>
  );
};

/* 4 ─────────────────────────────── grabs a drill */
export const S04: React.FC = () => {
  const t = useT();
  const f = useCurrentFrame();
  return (
    <Frame
      keys={[
        {t: 0, x: -200, y: 60, z: 1.0, r: -2.2},
        {t: 1, x: 80, y: -30, z: 1.38, r: 1.2},
      ]}
      tint="#ffa24a"
      tintOpacity={0.22}
      shake={ramp(t, 3.0, 5.6) * 1.4}
    >
      <Layer d={0.35} blur={8}>
        <FactoryWall />
        {/* pegboard */}
        <rect x="1500" y="260" width="1300" height="700" fill="#4a3a30" />
        {Array.from({length: 7}).map((_, i) => (
          <rect key={i} x={1560 + i * 180} y={330 + (i % 3) * 120} width="40" height={260 - (i % 2) * 70} rx="12" fill="#c8d0d9" />
        ))}
      </Layer>
      <Layer d={1}>
        <Engineer x={900} y={810} s={2.7} expr={{mouth: 'grin', brow: -0.5, lx: 1, ly: 0.2, tilt: 3}} />
      </Layer>
      <Layer d={1.7}>
        <g transform={`translate(${Math.sin(f * 2.2) * 2},${Math.cos(f * 2.8) * 2})`}>
          <Drill x={2500 - ease(ramp(t, 0, 1.4)) * 250} y={1300 - ease(ramp(t, 0, 1.4)) * 60} s={1.4} rot={-6} />
        </g>
        <Sparkles x={1500} y={1280} n={14} r={120} seed="s4" />
      </Layer>
    </Frame>
  );
};

/* 5 ─────────────────────────────── three layers */
export const S05: React.FC = () => {
  const t = useT();
  const sep = ease(ramp(t, 0.2, 1.8));
  const s = 1.0;
  const g = 210 * sep;
  const px = (cx: number) => CX + cx * s;
  return (
    <Frame
      keys={[
        {t: 0, x: -200, y: 0, z: 1.0},
        {t: 0.4, x: -200, y: 20, z: 1.15},
        {t: 0.7, x: 30, y: 20, z: 1.2},
        {t: 1, x: 220, y: 20, z: 1.3},
      ]}
      tint="#58c8ff"
      tintOpacity={0.18}
    >
      <Layer d={0.2}>
        <rect x={-800} y={-600} width={W + 1600} height={H + 1200} fill="#0a1626" />
        {Array.from({length: 40}).map((_, i) => (
          <line key={i} x1={-800 + i * 130} y1={-600} x2={-800 + i * 130} y2={H + 600} stroke="#1f4466" strokeWidth="2" opacity="0.5" />
        ))}
        {Array.from({length: 20}).map((_, i) => (
          <line key={i} x1={-800} y1={-600 + i * 130} x2={W + 800} y2={-600 + i * 130} stroke="#1f4466" strokeWidth="2" opacity="0.5" />
        ))}
      </Layer>
      <Layer d={1}>
        <WindowSection x={CX} y={CY + 30} s={s} hole={false} gap={210} sep={sep} />
        <Label x={px(-g) - 90} y={CY - 150} anchor="end" text="OUTER" sub="thick — takes the load" size={60} opacity={ramp(t, 1.4, 2.0)} />
        <Label x={px(0)} y={CY - 590} text="MIDDLE" sub="the backup" size={60} opacity={ramp(t, 2.2, 2.8)} />
        <Label x={px(g) + 90} y={CY - 150} anchor="start" text="INNER" sub="thin — the one you can touch" size={60} opacity={ramp(t, 3.0, 3.6)} />
      </Layer>
      <Layer d={1.4}>
        {/* a hand reaching to touch the inner pane */}
        <g transform={`translate(${px(g) + 140 - (1 - ease(ramp(t, 2.8, 4.0))) * 520},${CY + 80}) rotate(-10)`}>
          <path d="M -40,-40 C 20,-60 120,-50 160,-10 L 200,40 L 130,70 C 80,70 20,60 -40,60 Z" fill="#e8b793" />
          <path d="M -40,-40 L -240,-30 L -240,100 L -40,60 Z" fill="#3b6ea5" />
          <rect x="-110" y="-60" width="130" height="38" rx="19" fill="#f3c9a3" />
          <circle cx="40" cy="10" r="12" fill="#d49a76" opacity="0.5" />
        </g>
      </Layer>
    </Frame>
  );
};

/* 6 ─────────────────────────────── drills the hole */
export const S06: React.FC = () => {
  const t = useT();
  const bore = ease(ramp(t, 0.3, 2.0));
  const s = 2.0;
  const wy = CY + 40;
  const holeWorldY = wy + 250 * s;
  const reveal = ramp(t, 2.1, 3.0);
  return (
    <Frame
      keys={[
        {t: 0, x: 0, y: 250, z: 1.0},
        {t: 0.5, x: 330, y: holeWorldY - CY - 30, z: 1.3},
        {t: 0.62, x: 330, y: holeWorldY - CY - 30, z: 1.4},
        {t: 1, x: 620, y: 120, z: 1.1},
      ]}
      tint="#ffb35a"
      tintOpacity={0.18}
      shake={t < 2.0 ? 2.2 : 0}
    >
      <Layer d={0.3} blur={6}>
        <FactoryWall />
      </Layer>
      <Layer d={1}>
        <WindowSection x={CX} y={wy} s={s} hole={t > 1.7} gap={260} sep={1} holeY={250} />
        <Sparkles x={CX} y={holeWorldY} n={20} r={150} seed="s6" rate={t < 2 ? 1.2 : 0.2} color="#e9f7ff" />
        {t > 1.8 && <circle cx={CX} cy={holeWorldY} r={80 + 20 * Math.sin(t * 5)} fill="url(#glow)" opacity={0.7} />}
      </Layer>
      <Layer d={1}>
        <Drill x={CX + 1700 - bore * 650 + (t > 2.0 ? ramp(t, 2.0, 2.4) * 900 : 0)} y={holeWorldY + 26} s={1.3} rot={0} />
      </Layer>
      <Layer d={1.05} opacity={reveal}>
        <Engineer x={CX + 1500} y={CY + 80} s={2.3} flip expr={{mouth: 'smile', brow: 0.4, lx: 0.9, ly: 0.1, tilt: -3}} id="e6" />
        <Bubble x={CX + 1180} y={CY - 520} text={['like a newborn', 'baby…']} size={58} tail="right" opacity={ramp(t, 2.8, 3.4)} />
      </Layer>
    </Frame>
  );
};

/* 7 ─────────────────────────────── it needs to breathe */
export const S07: React.FC = () => {
  const t = useT();
  const f = useCurrentFrame();
  const breath = (ramp(t, 0.5, 1.5) * (1 - ramp(t, 2.6, 3.4))) * (0.6 + 0.4 * Math.sin(t * 6));
  return (
    <Frame
      keys={[
        {t: 0, x: -760, y: 30, z: 1.15},
        {t: 0.32, x: -700, y: 20, z: 1.3},
        {t: 0.55, x: 80, y: 20, z: 1.05},
        {t: 0.78, x: 880, y: 20, z: 1.1},
        {t: 1, x: 1180, y: 10, z: 1.45},
      ]}
      tint="#7cd6ff"
      tintOpacity={0.3}
      vignette={0.62}
      hud={<Caption text="FREEZER TEST ROOM  −40°" sub="his window never fogs" y={1250} op={ramp(t, 4.4, 5.2)} size={72} color="#cfeeff" />}
    >
      <Layer d={0.35} blur={6}>
        <FactoryWall tone="cold" />
        {/* frost edges */}
        <rect x={-1600} y={-900} width={W + 3200} height={H + 1800} fill="#cfeeff" opacity="0.1" />
      </Layer>
      <Layer d={0.75} blur={3}>
        <Crowd x={1200} y={780} n={6} gap={380} s={1.35} color="#0b1c2b" seed={3} />
        {[0, 1, 2].map((i) => (
          <rect key={i} x={1180 + i * 760 + 60} y={1000} width="110" height="150" rx="8" fill="#e9f3fa" opacity="0.7" />
        ))}
      </Layer>
      <Layer d={1}>
        <Engineer x={330} y={800} s={2.35} expr={{mouth: t < 3.4 ? 'flat' : 'smile', talk: t > 0.4 && t < 3.4 ? 1 : 0, brow: 0.3, lx: 0.4}} />
        <Bubble x={820} y={330} text={['It needs', 'to breathe.']} size={70} tail="left" opacity={ramp(t, 0.5, 1.0) * (1 - ramp(t, 3.2, 3.8))} />
        <circle cx={620} cy={900} r={90 * breath} fill="#e9f7ff" opacity={0.5 * breath} />
        <PlaneWindow x={1650} y={760} s={1.25} hole fog={0.95} id="s7a" />
        <Label x={1650} y={240} text="OTHER WINDOW" sub="fogged solid" size={56} opacity={ramp(t, 4.0, 4.6)} />
        <PlaneWindow x={2520} y={760} s={1.25} hole glow={0.4 + 0.2 * Math.sin(f / 20)} id="s7b" />
        <Label x={2520} y={240} text="HIS WINDOW" sub="crystal clear" size={56} opacity={ramp(t, 6.2, 6.8)} />
        <Sparkles x={2520} y={760} n={10} r={300} seed="s7" color="#dff6ff" rate={0.4} />
      </Layer>
    </Frame>
  );
};

/* 8 ─────────────────────────────── salt shaker */
export const S08: React.FC = () => {
  const t = useT();
  const f = useCurrentFrame();
  const nod = Math.sin(f / 9) * 4 * ramp(t, 3.2, 3.8);
  return (
    <Frame
      keys={[
        {t: 0, x: -150, y: 60, z: 1.02, r: 1.5},
        {t: 0.5, x: -80, y: 10, z: 1.22, r: -1},
        {t: 0.64, x: 1400, y: 20, z: 1.0},
        {t: 1, x: 1450, y: 10, z: 1.18},
      ]}
      tint="#ffb35a"
      tintOpacity={0.2}
    >
      <Layer d={0.35} blur={7}>
        <FactoryWall />
      </Layer>
      <Layer d={0.7} blur={3}>
        <Crowd x={1000} y={760} n={8} gap={340} s={1.5} laugh seed={2} />
      </Layer>
      <Layer d={1}>
        <Person id="boss" x={780} y={820} s={2.7} skin={SKINS.light} hair="grey" hairColor="#a9a9b0" shirt="#d9dde3" shirt2="#aab1bb" tie="#b3202a" mustache expr={{mouth: t < 1.1 ? 'flat' : 'laugh', talk: t < 3 ? 0.7 : 0, brow: 0.6, lx: 0.8, tilt: -4}} />
        <Bubble x={1620} y={300} text={['Is that a window', 'or a salt shaker?']} size={72} tail="left" opacity={ramp(t, 0.9, 1.4) * (1 - ramp(t, 3.0, 3.4))} />
        <Engineer x={3050} y={830} s={2.5} id="e8" expr={{mouth: 'flat', brow: 0, lx: -0.2, tilt: nod}} rot={0} />
      </Layer>
      <Layer d={1.6}>
        {/* salt shaker */}
        <g transform="translate(1900,1210) rotate(18)">
          <path d="M -90,-40 L 90,-40 L 110,260 L -110,260 Z" fill="#f4f7fb" opacity="0.92" stroke="#cfd6df" strokeWidth="8" />
          <path d="M -90,-40 L 90,-40 L 60,-170 Q 0,-230 -60,-170 Z" fill="#c9d1db" />
          {[-30, 0, 30].map((x) => (
            <circle key={x} cx={x} cy={-130 + Math.abs(x) * 0.3} r="7" fill="#343a44" />
          ))}
          <path d="M -70,0 L -80,240" stroke="#fff" strokeWidth="14" opacity="0.7" />
          {Array.from({length: 14}).map((_, i) => {
            const ph = ((f / 2 + i * 7) % 60) / 60;
            return <circle key={i} cx={-20 + (i % 5) * 12} cy={-220 - ph * 150} r={5} fill="#fff" opacity={1 - ph} />;
          })}
        </g>
      </Layer>
    </Frame>
  );
};

/* 9 ─────────────────────────────── the joke of the factory */
export const S09: React.FC = () => {
  const t = useT();
  const f = useCurrentFrame();
  const aOp = 1 - ramp(t, 4.0, 4.6);
  const bOp = ramp(t, 4.0, 4.6);
  const draw = ramp(t, 4.9, 7.8);
  const faceR = 150;
  const hx = 0;
  const hy = 230;
  const circ = 2 * Math.PI * faceR;
  const tipAng = -Math.PI / 2 + draw * Math.PI * 2;
  const wx = 1900;
  const wy = 760;
  const sW = 1.6;
  return (
    <Frame
      keys={[
        {t: 0, x: -400, y: 40, z: 1.0},
        {t: 0.42, x: 520, y: 40, z: 1.5},
        {t: 0.48, x: 500, y: 140, z: 1.25},
        {t: 1, x: 420, y: 260, z: 1.7},
      ]}
      tint="#ffb35a"
      tintOpacity={0.18}
      hud={<Caption text="BY FRIDAY: THE JOKE OF THE FACTORY" y={1270} op={ramp(t, 7.6, 8.3)} size={76} />}
    >
      <Layer d={0.35} blur={7}>
        <FactoryWall />
      </Layer>
      <Layer d={1} opacity={aOp}>
        <Engineer x={620} y={820} s={2.5} expr={{mouth: 'flat', brow: 0.2, lx: 1, ly: 0.1}} />
        <WindowSection x={2200} y={CY + 20} s={1.3} hole gap={190} outerGlow={0.35 + 0.3 * Math.sin(t * 4)} />
        <Label x={2000} y={230} text="THE THICK OUTSIDE PANE" sub="the one nobody ever talks about" size={58} opacity={ramp(t, 1.4, 2.2)} />
      </Layer>
      <Layer d={1} opacity={bOp}>
        <PlaneWindow x={wx} y={wy} s={sW} hole id="s9w">
          <g stroke="#111" strokeWidth="14" strokeLinecap="round" fill="none">
            <circle cx={hx} cy={hy} r={faceR} strokeDasharray={`${circ * draw} ${circ}`} transform={`rotate(-90 ${hx} ${hy})`} />
            {draw > 0.45 && <circle cx={-52} cy={hy - 40} r="14" fill="#111" />}
            {draw > 0.6 && <circle cx={52} cy={hy - 40} r="14" fill="#111" />}
            {draw > 0.8 && <path d={`M -70,${hy + 56} Q 0,${hy + 120} 70,${hy + 56}`} />}
          </g>
        </PlaneWindow>
        <Person id="mech" x={620} y={840} s={2.4} skin={SKINS.brown} hair="cap" hairColor="#2a1c14" shirt="#6b7280" shirt2="#454b56" mustache expr={{mouth: 'grin', brow: 0.4, lx: 0.9, ly: 0, tilt: 3}} />
      </Layer>
      <Layer d={1.5} opacity={bOp}>
        {/* hand + marker */}
        <g transform={`translate(${wx + Math.cos(tipAng) * faceR * sW},${wy + (hy + Math.sin(tipAng) * faceR) * sW}) rotate(-30)`}>
          <rect x="0" y="-24" width="300" height="48" rx="14" fill="#111" />
          <rect x="0" y="-24" width="80" height="48" rx="12" fill="#ff3b30" />
          <path d="M 290,-34 C 380,-60 500,-20 520,70 L 390,96 C 350,50 310,36 290,34 Z" fill="#c58b5f" />
        </g>
      </Layer>
    </Frame>
  );
};

/* 10 ────────────────────────────── pilots, fat windows, the report */
export const S10: React.FC = () => {
  const t = useT();
  const f = useCurrentFrame();
  const rep = ease(ramp(t, 7.6, 8.8));
  return (
    <Frame
      keys={[
        {t: 0, x: 0, y: 40, z: 1.15},
        {t: 0.3, x: 40, y: 20, z: 1.22},
        {t: 0.42, x: 2400, y: 20, z: 1.0},
        {t: 0.62, x: 2440, y: 0, z: 1.1},
        {t: 0.72, x: 4800, y: 30, z: 1.05},
        {t: 1, x: 4840, y: 20, z: 1.3},
      ]}
      tint="#ffb35a"
      tintOpacity={0.16}
    >
      <Layer d={0.3} blur={6}>
        <FactoryWall />
        <g transform="translate(2600,0)">
          <FactoryWall />
        </g>
      </Layer>
      {/* Tableau 1: test pilot recoils */}
      <Layer d={1}>
        <Person id="pilot" x={CX - 280} y={800} s={2.4} skin={SKINS.light} hair="helmet" shirt="#e2872b" shirt2="#b8641a" expr={{mouth: 'o', brow: 0.9, lx: 1, ly: 0.1, tilt: -8 - Math.sin(f / 5) * 1.5}} badge />
        <PlaneWindow x={CX + 860} y={760} s={1.1} hole glow={0.3} id="s10a" />
        <Label x={CX + 100} y={200} text="TEST PILOTS REFUSE" sub="to sit anywhere near it" size={60} opacity={ramp(t, 0.8, 1.4)} />
      </Layer>
      {/* Tableau 2: fat windows */}
      <Layer d={1}>
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <PlaneWindow x={CX + 2400 + (i - 1) * 640} y={750} s={0.95} hole={false} fat id={`s10f${i}`} />
            <g transform={`translate(${CX + 2400 + (i - 1) * 640},${290 + Math.sin(f / 15 + i) * 6})`}>
              <circle r="58" fill="#e6b23a" />
              <path d="M -26,36 L -42,100 L 0,76 L 42,100 L 26,36 Z" fill="#c0392b" />
              <text textAnchor="middle" y="18" fontFamily={FONT} fontWeight={900} fontSize="52" fill="#fff">★</text>
            </g>
          </g>
        ))}
        <Label x={CX + 2400} y={1280} text="OTHER TEAMS: FAT, SOLID WINDOWS" sub="“the real ones”" size={58} opacity={ramp(t, 4.6, 5.2)} />
        <Sparkles x={CX + 2400} y={500} n={26} r={600} seed="s10" color="#ffe08a" />
      </Layer>
      {/* Tableau 3: the report lands */}
      <Layer d={1}>
        <g transform={`translate(${CX + 4800},${CY - 80 - (1 - rep) * 700}) rotate(${(1 - rep) * 8 - 2})`}>
          <rect x="-470" y="-560" width="940" height="1180" rx="20" fill="#fbfbf4" filter="url(#softshadow)" />
          <text x="0" y="-460" textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize="64" fill="#222">TEST REPORT</text>
          <line x1="-380" y1="-420" x2="380" y2="-420" stroke="#222" strokeWidth="6" />
          {[0, 1, 2, 3, 4].map((i) => (
            <rect key={i} x={-340 + i * 140} y={120 - [200, 260, 190, 330, 520][i]} width="90" height={[200, 260, 190, 330, 520][i]} fill={i === 4 ? '#d93a2f' : '#4b7fb5'} />
          ))}
          <line x1="-380" y1="120" x2="380" y2="120" stroke="#222" strokeWidth="6" />
          <g transform="translate(0,330) rotate(-8)" opacity={ramp(t, 8.8, 9.4)}>
            <rect x="-300" y="-90" width="600" height="180" rx="16" fill="none" stroke="#d93a2f" strokeWidth="18" />
            <text textAnchor="middle" y="40" fontFamily={FONT} fontWeight={900} fontSize="130" fill="#d93a2f">LEAK!</text>
          </g>
        </g>
        <Flow x1={CX + 4800 + 360} y1={CY + 40} x2={CX + 4800 + 700} y2={CY - 200} n={14} color="#bff1ff" seed="leak" spread={50} />
      </Layer>
    </Frame>
  );
};

/* 11 ────────────────────────────── wait, what? */
export const S11: React.FC = () => {
  const t = useT();
  const f = useCurrentFrame();
  const s = 1.45;
  const wy = CY + 30;
  const hy = wy + 250 * s;
  const g = 150 * s;
  return (
    <Frame
      keys={[
        {t: 0, x: 0, y: 0, z: 0.95},
        {t: 0.3, x: 0, y: 40, z: 1.1},
        {t: 0.58, x: 0, y: hy - CY + 10, z: 2.6},
        {t: 1, x: 90, y: hy - CY + 10, z: 3.1, r: -1.5},
      ]}
      tint="#58c8ff"
      tintOpacity={0.16}
      hud={
        <g>
          <Caption text="WAIT, WHAT?!" y={220} size={150} op={ramp(t, 0.2, 0.6) * (1 - ramp(t, 3.4, 3.9))} color="#ffd36a" />
          <Caption text="WHO BUILDS A LEAK INTO A PLANE?" y={1250} size={76} op={ramp(t, 2.2, 2.8) * (1 - ramp(t, 5.0, 5.4))} />
          <Caption text="BUT THE AIR ONLY SLIPS INTO THE GAP" sub="behind the middle pane — not outside" y={1250} size={74} op={ramp(t, 5.8, 6.6)} />
        </g>
      }
    >
      <Layer d={0.2}>
        <rect x={-800} y={-600} width={W + 1600} height={H + 1200} fill="#081423" />
      </Layer>
      <Layer d={1}>
        <WindowSection x={CX} y={wy} s={s} hole gap={150} />
        {/* cabin-side air */}
        <Flow x1={CX + g * 0.95} y1={hy - 140} x2={CX + g * 0.95} y2={hy + 140} n={10} r={10} color="#fff3b0" seed="c1" spread={60} />
        {/* through the hole into the outer gap */}
        <Flow x1={CX + g * 0.8} y1={hy} x2={CX - g * 0.8} y2={hy} n={12} r={10} color="#aef0ff" speed={0.6} seed="h1" spread={10} />
        {/* trapped dots in outer gap */}
        {Array.from({length: 16}).map((_, i) => (
          <circle key={i} cx={CX - g * 0.2 - random('tg' + i) * g * 0.7} cy={hy - 340 + random('ty' + i) * 700 + Math.sin(f / 20 + i) * 8} r={7} fill="#aef0ff" opacity={0.7} />
        ))}
        <Arrow x1={CX + g * 1.7} y1={hy - 150} x2={CX + g * 0.3} y2={hy - 20} color="#ffd36a" w={14} op={ramp(t, 4.6, 5.2)} />
        <Label x={CX - g * 0.1} y={hy - 440} text="TRAPPED GAP" sub="air can't escape outside" size={46} opacity={ramp(t, 6.6, 7.2)} />
      </Layer>
      <Layer d={1.25} opacity={ramp(t, 7.8, 8.6)}>
        <g transform={`translate(${CX + 560},${hy + 230})`}>
          <circle r="190" fill="#16263d" stroke="#ffd36a" strokeWidth="10" />
          <clipPath id="c11"><circle r="182" /></clipPath>
          <g clipPath="url(#c11)">
            <rect x="-200" y="-200" width="400" height="400" fill="#243a5a" />
            <Person id="e11" x={0} y={30} s={0.7} skin={SKINS.tan} hair="swept" glasses stubble shirt="#4b7fb5" expr={{mouth: 'smirk', brow: 0.3, lx: -0.5}} />
          </g>
        </g>
      </Layer>
    </Frame>
  );
};
