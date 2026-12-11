import React from 'react';
import {Composition, staticFile} from 'remotion';
import {getAudioDurationInSeconds} from '@remotion/media-utils';
import {Reel, Script} from './Reel';
import script from './script.json';

const FPS = 30;
const words = (s: string) => s.split(/\s+/).filter(Boolean).length;

export const Root: React.FC = () => (
  <Composition
    id="Reel"
    component={Reel as any}
    width={1080}
    height={1920}
    fps={FPS}
    durationInFrames={300}
    defaultProps={{script: script as Script}}
    calculateMetadata={async ({props}) => {
      const s = (props as {script: Script}).script;
      const beats = await Promise.all(
        s.beats.map(async (b) => {
          // length of a beat: its voice file if it has one, else "seconds", else about 2.6 words per second
          let sec = b.seconds ?? words(b.say) / 2.6 + 0.6;
          if (b.voice) sec = (await getAudioDurationInSeconds(staticFile(b.voice))) + 0.35;
          return {...b, frames: Math.round(sec * FPS)};
        }),
      );
      const total = beats.reduce((a, b) => a + b.frames, 0) + FPS; // hold the last frame 1 s
      return {durationInFrames: total, props: {script: {...s, beats}}};
    }}
  />
);
