import React from 'react';
import {
  AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, interpolate, spring,
  staticFile, useCurrentFrame, useVideoConfig, Easing,
} from 'remotion';
import {Doc, El, Scene, Word} from './types';
import {canvas, contentBox, safeArea} from './safe';

const DEF_BRAND = {ink: '#0E0E10', paper: '#F4F2EE', accent: '#F2C94C', sans: 'Inter, Helvetica, Arial, sans-serif', serif: 'Georgia, "Times New Roman", serif'};
const src = (s?: string) => (s && /^https?:/.test(s) ? s : staticFile(s ?? ''));
const db = (v: number) => Math.pow(10, v / 20);

// ---------- elements ----------
const Caption: React.FC<{el: El; words: Word[]; t0: number; brand: typeof DEF_BRAND; dark: boolean}> = ({el, words, t0, brand, dark}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const now = t0 + frame / fps;
  const toks = (el.text ?? '').split(' ');
  // word i becomes visible when the i-th spoken word inside the window starts
  const spoken = words.filter((w) => w.start >= (el.from ?? 0) - 0.4 && w.start < (el.to ?? 1e9));
  return (
    <div style={{position: 'absolute', left: el.x, top: el.y, width: el.w, height: el.h, display: 'flex', flexWrap: 'wrap',
      alignContent: 'center', justifyContent: 'center', borderRadius: 18,
      background: el.plate ? (dark ? 'rgba(10,10,12,.62)' : 'rgba(255,255,255,.78)') : undefined, padding: el.plate ? '0 24px' : undefined, boxSizing: 'border-box', gap: `0 ${(el.fontSize ?? 48) * 0.28}px`, textAlign: 'center'}}>
      {toks.map((tk, i) => {
        const at = spoken[i]?.start ?? (el.from ?? 0) + i * 0.25;
        const p = interpolate(now, [at - 0.05, at + 0.12], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
        const em = el.emphasis?.some((e) => tk.toLowerCase().includes(e.toLowerCase()));
        return (
          <span key={i} style={{
            fontFamily: em ? brand.serif : brand.sans, fontStyle: em ? 'italic' : 'normal', fontWeight: em ? 500 : 700,
            fontSize: (el.fontSize ?? 48) * (em ? 1.12 : 1), lineHeight: 1.15, letterSpacing: em ? 0 : '-0.02em',
            color: em ? brand.accent : dark ? '#fff' : brand.ink, opacity: 0.25 + 0.75 * p,
            transform: `translateY(${(1 - p) * 10}px)`, textShadow: dark ? '0 2px 18px rgba(0,0,0,.45)' : 'none',
          }}>{tk}</span>
        );
      })}
    </div>
  );
};

const Card: React.FC<{el: El}> = ({el}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const p = spring({frame, fps, config: {damping: 200}, durationInFrames: 18});
  const enter = el.enter ?? 'rise';
  const ty = enter === 'rise' || enter === 'tilt' ? (1 - p) * 40 : 0;
  const rx = enter === 'tilt' ? (1 - p) * 18 : 0;
  return (
    <div style={{position: 'absolute', left: el.x, top: el.y, width: el.w, height: el.h, opacity: enter === 'none' ? 1 : p,
      transform: `perspective(1400px) translateY(${ty}px) rotateX(${rx}deg)`, borderRadius: 14, overflow: 'hidden',
      boxShadow: '0 24px 60px rgba(0,0,0,.28), 0 4px 12px rgba(0,0,0,.18)', background: '#fff'}}>
      {/\.(mp4|mov|webm)$/i.test(el.src ?? '')
        ? <OffthreadVideo src={src(el.src)} muted style={{width: '100%', height: '100%', objectFit: 'cover'}} />
        : <Img src={src(el.src)} style={{width: '100%', height: '100%', objectFit: 'cover'}} />}
    </div>
  );
};

const Bleed: React.FC<{el: El; dur: number}> = ({el, dur}) => {
  const frame = useCurrentFrame();
  const s = el.punchIn === false ? 1 : interpolate(frame, [0, dur], [1, 1.06], {easing: Easing.inOut(Easing.ease)});
  const style: React.CSSProperties = {width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${s})`};
  return (
    <AbsoluteFill>
      {/\.(mp4|mov|webm)$/i.test(el.src ?? '') ? <OffthreadVideo src={src(el.src)} style={style} /> : <Img src={src(el.src)} style={style} />}
    </AbsoluteFill>
  );
};

// ---------- scene ----------
const SceneView: React.FC<{doc: Doc; sc: Scene; words: Word[]; debug: boolean}> = ({doc, sc, words, debug}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const brand = {...DEF_BRAND, ...doc.brand};
  const dur = Math.round((sc.to - sc.from) * fps);
  const dark = sc.bg !== 'light';
  const panels = sc.panels ?? [{id: 'main', x: 0, y: 0, w: 1, h: 1}];
  const {W, H} = canvas(doc);
  const blur = sc.transitionIn === 'blur' ? interpolate(frame, [0, 8], [18, 0], {extrapolateRight: 'clamp'}) : 0;
  const dip = sc.transitionIn === 'dip' ? interpolate(frame, [0, 6], [1, 0], {extrapolateRight: 'clamp'}) : 0;
  return (
    <AbsoluteFill style={{background: dark ? brand.ink : brand.paper, filter: blur ? `blur(${blur}px)` : undefined}}>
      {sc.ghost && (
        <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontFamily: brand.sans, fontWeight: 800, fontSize: H * 0.62, letterSpacing: '-0.06em', whiteSpace: 'nowrap',
          color: dark ? 'rgba(255,255,255,.04)' : 'rgba(0,0,0,.05)'}}>{sc.ghost}</div>
      )}
      {sc.elements.map((el) => {
        const f0 = Math.round(((el.from ?? sc.from) - sc.from) * fps);
        const f1 = Math.round(((el.to ?? sc.to) - sc.from) * fps);
        if (el.type === 'focal') return null; // a region of the footage, not drawn
        let node: React.ReactNode = null;
        if (el.bleed) node = <Bleed el={el} dur={f1 - f0} />;
        else if (el.type === 'text') node = <Caption el={el} words={words} t0={el.from ?? sc.from} brand={brand} dark={dark} />;
        else if (el.type === 'image' || el.type === 'video') node = <Card el={el} />;
        return <Sequence key={el.id} from={f0} durationInFrames={Math.max(1, f1 - f0)} layout="none">{node}</Sequence>;
      })}
      {dip > 0 && <AbsoluteFill style={{background: brand.ink, opacity: dip}} />}
      {debug && <DebugOverlay doc={doc} sc={sc} panels={panels} W={W} H={H} />}
    </AbsoluteFill>
  );
};

const DebugOverlay: React.FC<{doc: Doc; sc: Scene; panels: NonNullable<Scene['panels']>; W: number; H: number}> = ({doc, sc, panels}) => {
  const s = safeArea(doc);
  const box = (b: {x: number; y: number; w: number; h: number}, c: string, dash = false) => ({
    position: 'absolute' as const, left: b.x, top: b.y, width: b.w, height: b.h,
    border: `3px ${dash ? 'dashed' : 'solid'} ${c}`, boxSizing: 'border-box' as const});
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      <div style={box(s, '#ff3b30')} />
      {panels.map((p) => <div key={p.id} style={box(contentBox(doc, p, panels.length), '#34c759', true)} />)}
      {sc.elements.filter((e) => !e.bleed).map((e) => (
        <div key={e.id} style={{...box({x: e.x ?? 0, y: e.y ?? 0, w: e.w ?? 0, h: e.h ?? 0}, e.type === 'focal' ? '#af52de' : '#0a84ff'),
          color: '#0a84ff', fontSize: 18, fontFamily: 'monospace'}}>{e.id}</div>
      ))}
    </AbsoluteFill>
  );
};

// ---------- root composition ----------
export const VSL: React.FC<{doc: Doc; words: Word[]; debug?: boolean}> = ({doc, words, debug = false}) => {
  const {fps} = useVideoConfig();
  const a = doc.audio;
  return (
    <AbsoluteFill style={{background: '#000'}}>
      {doc.scenes.map((sc) => (
        <Sequence key={sc.id} from={Math.round(sc.from * fps)} durationInFrames={Math.max(1, Math.round((sc.to - sc.from) * fps))}>
          <SceneView doc={doc} sc={sc} words={words} debug={debug} />
        </Sequence>
      ))}
      {a?.vo && <Audio src={src(a.vo)} />}
      {a?.music && (
        <Audio src={src(a.music)} loop volume={(f) => db((a.musicDb ?? -20) + (a.duckFrom !== undefined && f / fps >= a.duckFrom ? a.duckDb ?? -5 : 0))} />
      )}
      {a?.sfx?.map((s, i) => (
        <Sequence key={i} from={Math.round(s.at * fps)} layout="none"><Audio src={src(s.src)} volume={db(s.db ?? -12)} /></Sequence>
      ))}
    </AbsoluteFill>
  );
};
