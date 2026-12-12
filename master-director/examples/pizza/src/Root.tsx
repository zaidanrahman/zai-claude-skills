import React from 'react';
import {Composition} from 'remotion';
import {DURATION, PizzaVideo} from './projects/pizza/Video';

export const Root: React.FC = () => (
  <>
    <Composition id="Pizza" component={PizzaVideo} durationInFrames={DURATION} fps={30} width={1080} height={1920} defaultProps={{guides: false}} />
  </>
);
