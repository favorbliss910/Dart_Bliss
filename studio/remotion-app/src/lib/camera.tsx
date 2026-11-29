import React, {createContext, useContext} from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';

export const W = 2560;
export const H = 1440;
export const FPS = 60;

export type CamKey = {t: number; x?: number; y?: number; z?: number; r?: number};
type Cam = {x: number; y: number; z: number; r: number};

const CamCtx = createContext<Cam>({x: 0, y: 0, z: 1, r: 0});
export const SceneCtx = createContext<{dur: number}>({dur: 300});
export const useDur = () => useContext(SceneCtx).dur;

/** Normalised scene progress 0..1 */
export const useProgress = () => {
  const f = useCurrentFrame();
  const {dur} = useContext(SceneCtx);
  return Math.min(1, Math.max(0, f / Math.max(1, dur)));
};

/** progress of a sub-window (in seconds) inside the scene, eased */
export const useWin = (a: number, b: number, ease = Easing.bezier(0.45, 0, 0.2, 1)) => {
  const f = useCurrentFrame();
  return interpolate(f / FPS, [a, b], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: ease,
  });
};

const ease = Easing.bezier(0.45, 0, 0.2, 1);

/**
 * 2.5D virtual camera. x/y are offsets (px) from the centre of the 2560x1440 canvas,
 * z is zoom, r is roll in degrees. Layers placed inside <Layer d=...> react to the camera
 * with parallax so a flat drawing reads as a real dolly / pan / push-in.
 */
export const Camera: React.FC<{keys: CamKey[]; shake?: number; drift?: number; children: React.ReactNode}> = ({
  keys,
  shake = 0,
  drift = 1,
  children,
}) => {
  const f = useCurrentFrame();
  const {dur} = useContext(SceneCtx);
  const p = f / Math.max(1, dur);
  const ts = keys.map((k) => k.t);
  const get = (key: 'x' | 'y' | 'z' | 'r', def: number) =>
    interpolate(p, ts, keys.map((k) => (k[key] ?? def) as number), {
      easing: ease,
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
  const t = f / FPS;
  // gentle handheld breathing so it never feels locked off
  const dx = Math.sin(t * 0.9) * 9 * drift + Math.sin(t * 2.3) * 3 * drift;
  const dy = Math.cos(t * 0.7) * 7 * drift + Math.cos(t * 1.9) * 2.5 * drift;
  const dr = Math.sin(t * 0.5) * 0.12 * drift;
  const sx = shake ? (Math.sin(f * 7.3) + Math.sin(f * 13.1)) * shake : 0;
  const sy = shake ? (Math.cos(f * 6.1) + Math.sin(f * 11.7)) * shake : 0;
  const cam: Cam = {
    x: get('x', 0) + dx + sx,
    y: get('y', 0) + dy + sy,
    z: get('z', 1),
    r: get('r', 0) + dr,
  };
  return (
    <CamCtx.Provider value={cam}>
      <AbsoluteFill style={{overflow: 'hidden'}}>{children}</AbsoluteFill>
    </CamCtx.Provider>
  );
};

/**
 * d = depth factor. 1 = focal plane. <1 = far background (moves/zooms less),
 * >1 = foreground (moves/zooms more). Negative-free, usually 0.1 .. 2.
 */
export const Layer: React.FC<{d?: number; blur?: number; opacity?: number; children?: React.ReactNode}> = ({
  d = 1,
  blur = 0,
  opacity = 1,
  children,
}) => {
  const c = useContext(CamCtx);
  const s = Math.pow(c.z, d);
  // camera transform lives INSIDE the svg (vector-level) so Chromium re-rasterises at final
  // resolution instead of scaling a composited layer (which produced tiled-texture glitches).
  const tf = `translate(${W / 2} ${H / 2}) rotate(${c.r * Math.min(d, 1.4)}) scale(${s}) translate(${-(W / 2 + c.x * d)} ${-(H / 2 + c.y * d)})`;
  // Blur/opacity are applied on a screen-sized wrapper (not on the huge transformed svg),
  // which avoids Chromium tiling glitches on very large filtered surfaces.
  return (
    <div style={{position: 'absolute', left: 0, top: 0, width: W, height: H, opacity}}>
      <svg
        width={W}
        height={H}
        viewBox={`0 0 ${W} ${H}`}
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          overflow: 'visible',
        }}
      >
        <g transform={tf}>{children}</g>
      </svg>
    </div>
  );
};
