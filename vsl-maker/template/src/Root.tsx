import React from 'react';
import {Composition} from 'remotion';
import {VSL} from './VSL';
import {Doc, Word} from './types';
import {canvas} from './safe';
import doc from '../public/scenes.json';
import words from '../public/words.json';

const d = doc as unknown as Doc;
// words.json is [{word,start,end}] (run scripts/to_words.py on ElevenLabs alignment or a whisper transcript)
const w = words as unknown as Word[];
const {W, H} = canvas(d);
const fps = d.fps ?? 30;
const end = d.scenes[d.scenes.length - 1].to;

export const Root: React.FC = () => (
  <Composition id="VSL" component={VSL} width={W} height={H} fps={fps}
    durationInFrames={Math.ceil(end * fps)} defaultProps={{doc: d, words: w, debug: false}} />
);
