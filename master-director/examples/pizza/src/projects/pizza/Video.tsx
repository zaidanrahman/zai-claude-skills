import React from 'react';
import {AbsoluteFill, Sequence, useCurrentFrame} from 'remotion';
import {Defs, Finish, H, W} from '../../toolkit/core';
import {Brand, Caption, SafeGuide} from '../../toolkit/Overlay';
import * as S from './shots';
import {P} from './style';

/**
 * Shot timeline. Times are ESTIMATES from word counts until the ElevenLabs VO
 * exists; then every `from` is re-locked to the word timestamps.
 * `text` is the exact script, split per shot.
 */
export const SHOTS: {id: string; scene: number; from: number; to: number; text: string; C: React.FC<S.ShotProps>}[] = [
  {id: '1A', scene: 1, from: 0, to: 42, text: 'Pizza termahal di dunia,', C: S.S1A},
  {id: '1B', scene: 1, from: 42, to: 90, text: 'dan kamu yang terima bayarannya.', C: S.S1B},
  {id: '2A', scene: 2, from: 90, to: 117, text: 'Mei 2010.', C: S.S2A},
  {id: '2B', scene: 2, from: 117, to: 186, text: 'Seorang programmer di Florida, Laszlo Hanyecz,', C: S.S2B},
  {id: '2C', scene: 2, from: 186, to: 255, text: 'nawarin 10.000 bitcoin buat dua pizza.', C: S.S2C},
  {id: '2D', scene: 2, from: 255, to: 297, text: 'Kamu umur 19 tahun,', C: S.S2D},
  {id: '2E', scene: 2, from: 297, to: 339, text: 'dan kamu bilang oke.', C: S.S2E},
  {id: '2F', scene: 2, from: 339, to: 378, text: "Kamu telepon Papa John's,", C: S.S2F},
  {id: '3A', scene: 3, from: 378, to: 438, text: 'dan pizzanya dikirim ke rumah dia.', C: S.S3A},
  {id: '3B', scene: 3, from: 438, to: 477, text: 'Tagihannya 25 dolar.', C: S.S3B},
  {id: '4A', scene: 4, from: 477, to: 588, text: 'Bitcoin yang kamu terima waktu itu bernilai sekitar 41 dolar.', C: S.S4A},
  {id: '4B', scene: 4, from: 588, to: 630, text: 'Follow Alpha Cuan dulu,', C: S.S4B},
  {id: '4C', scene: 4, from: 630, to: 696, text: 'karena bitcoin itu nggak lama kamu pegang.', C: S.S4C},
  {id: '5A', scene: 5, from: 696, to: 750, text: 'Kamu cairkan buat jalan-jalan.', C: S.S5A},
  {id: '6A', scene: 6, from: 750, to: 780, text: 'Tahun 2018,', C: S.S6A},
  {id: '6B', scene: 6, from: 780, to: 885, text: '10.000 bitcoin itu bernilai sekitar 83 juta dolar.', C: S.S6B},
  {id: '6C', scene: 6, from: 885, to: 969, text: 'Mei 2025, waktu bitcoin lagi cetak rekor harga,', C: S.S6C},
  {id: '6D', scene: 6, from: 969, to: 1050, text: 'nilainya sekitar 1,1 miliar dolar.', C: S.S6D},
  {id: '6E', scene: 6, from: 1050, to: 1164, text: 'Per 8 Desember 2026, sekitar 463 juta dolar.', C: S.S6E},
  {id: '7A', scene: 7, from: 1164, to: 1224, text: 'Laszlo bilang dia nggak nyesel.', C: S.S7A},
  {id: '8A', scene: 8, from: 1224, to: 1314, text: 'Sementara kamu menyesal nggak nyimpan bitcoin itu.', C: S.S8A},
  {id: '8B', scene: 8, from: 1314, to: 1362, text: 'Itu sebabnya ini disebut', C: S.S8B},
];
export const DURATION = 1362;

export const PizzaVideo: React.FC<{guides?: boolean; finish?: boolean}> = ({guides = false, finish = true}) => {
  const frame = useCurrentFrame();
  const cur = SHOTS.find((s) => frame >= s.from && frame < s.to) ?? SHOTS[SHOTS.length - 1];
  return (
    <AbsoluteFill style={{backgroundColor: P.night}}>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
        <Defs accent={P.accent} frame={frame} />
        {SHOTS.map((s) => (
          <Sequence key={s.id} from={s.from} durationInFrames={s.to - s.from} layout="none">
            <ShotFrame C={s.C} d={s.to - s.from} />
          </Sequence>
        ))}
        {finish ? <Finish /> : <rect width={W} height={H} filter="url(#grain)" />}
        <Brand handle="@alphacuan" disclaimer="Konten edukasi, bukan saran keuangan" />
        <Caption text={cur.text} />
        {guides && <SafeGuide />}
      </svg>
    </AbsoluteFill>
  );
};

const ShotFrame: React.FC<{C: React.FC<S.ShotProps>; d: number}> = ({C, d}) => {
  const f = useCurrentFrame();
  return <C f={f} d={d} />;
};
