import React from 'react';
import {AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';
import scenes from './scenes.json';
import {FPS, SceneCtx} from './lib/camera';
import {S01, S02, S03, S04, S05, S06, S07, S08, S09, S10, S11} from './scenes/ScenesA';
import {S12, S13, S14, S15, S16, S17, S18, S19, S20, S21} from './scenes/ScenesB';

const COMPONENTS = [S01, S02, S03, S04, S05, S06, S07, S08, S09, S10, S11, S12, S13, S14, S15, S16, S17, S18, S19, S20, S21];
const OVERLAP = 18; // frames of cross-dissolve between scenes
export const TOTAL_SECONDS = 144.74;
export const TOTAL_FRAMES = Math.ceil(TOTAL_SECONDS * FPS);

const Dissolve: React.FC<{first: boolean; last: boolean; children: React.ReactNode}> = ({first, last, children}) => {
  const f = useCurrentFrame();
  const inOp = first ? interpolate(f, [0, 20], [0, 1], {extrapolateRight: 'clamp'}) : interpolate(f, [0, OVERLAP], [0, 1], {extrapolateRight: 'clamp'});
  return <AbsoluteFill style={{opacity: inOp}}>{children}</AbsoluteFill>;
};

export const Main: React.FC = () => {
  const f = useCurrentFrame();
  const fadeOut = interpolate(f, [TOTAL_FRAMES - 60, TOTAL_FRAMES - 4], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <Audio src={staticFile('voiceover.wav')} />
      {scenes.map((sc, i) => {
        const Comp = COMPONENTS[i];
        const from = Math.round(sc.start * FPS);
        const end = i === scenes.length - 1 ? TOTAL_FRAMES : Math.round(sc.end * FPS) + OVERLAP;
        const dur = end - from;
        return (
          <Sequence key={sc.id} from={from} durationInFrames={dur} name={`${i + 1}-${sc.id}`}>
            <SceneCtx.Provider value={{dur}}>
              <Dissolve first={i === 0} last={i === scenes.length - 1}>
                <Comp />
              </Dissolve>
            </SceneCtx.Provider>
          </Sequence>
        );
      })}
      <AbsoluteFill style={{background: '#000', opacity: fadeOut, pointerEvents: 'none'}} />
    </AbsoluteFill>
  );
};
