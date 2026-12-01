import React from 'react';
import { Composition } from 'remotion';
import { Film } from './Film';
import { FPS, FRAMES, HEIGHT, WIDTH } from './timeline';

export const RemotionRoot: React.FC = () => (
  <Composition
    id="ClaudeVideoEditing"
    component={Film}
    durationInFrames={FRAMES}
    fps={FPS}
    width={WIDTH}
    height={HEIGHT}
  />
);
