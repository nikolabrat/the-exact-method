// Animated Reel template (1080x1920, 30 fps). Everything on screen comes from src/script.json.
// Each beat = one thing said + one thing shown. Claude edits script.json (and this file for new looks).
import React from 'react';
import {AbsoluteFill, Audio, Easing, interpolate, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';

// fonts ship with the project (public/fonts, SIL Open Font License), so renders work offline
const SERIF = 'Newsreader', SANS = 'Archivo', MONO = 'Plex';
const Fonts: React.FC = () => (
  <style>{`
@font-face{font-family:Newsreader;src:url(${staticFile('fonts/newsreader-variable.woff2')}) format('woff2');font-weight:200 800}
@font-face{font-family:Archivo;src:url(${staticFile('fonts/archivo-variable.woff2')}) format('woff2');font-weight:100 900}
@font-face{font-family:Plex;src:url(${staticFile('fonts/plex-mono-500.woff2')}) format('woff2');font-weight:500}
`}</style>
);

// ---- the look: change these to make it yours ----
export const THEME = {
  paper: '#F1EEE4', grid: '#E2DDD0', card: '#FCFBF7', ink: '#1F1D1A',
  accent: '#6BE0A0', tape: '#F2B632', alert: '#D9534A', muted: '#7A7468',
};
const T = THEME;

export type Show =
  | {type: 'headline'; text: string; highlight?: string}
  | {type: 'card'; label?: string; text: string}
  | {type: 'list'; title?: string; items: string[]}
  | {type: 'number'; value: number; label: string}
  | {type: 'compare'; before: string; after: string}
  | {type: 'cta'; line?: string};
export type Beat = {say: string; show: Show; stamp?: string; voice?: string; seconds?: number; frames?: number};
export type Script = {title: string; keyword: string; beats: Beat[]};

const ease = Easing.bezier(0.16, 1, 0.3, 1);
const r = (f: number, a: number, b: number) => interpolate(f, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease});

// ---- pieces ----
const Paper: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: T.paper}}>
      <AbsoluteFill style={{backgroundImage: `linear-gradient(${T.grid} 2px, transparent 2px), linear-gradient(90deg, ${T.grid} 2px, transparent 2px)`, backgroundSize: '72px 72px', transform: `translateY(${-(f * 0.3) % 72}px)`}} />
    </AbsoluteFill>
  );
};

const Card: React.FC<{children: React.ReactNode; rot?: number; style?: React.CSSProperties}> = ({children, rot = -1.5, style}) => (
  <div style={{position: 'relative', background: T.card, border: `5px solid ${T.ink}`, borderRadius: 28, boxShadow: `14px 14px 0 ${T.ink}`, padding: '48px 52px', transform: `rotate(${rot}deg)`, ...style}}>
    <div style={{position: 'absolute', top: -24, left: '50%', marginLeft: -80, width: 160, height: 46, background: T.tape, opacity: 0.9, transform: 'rotate(-4deg)'}} />
    {children}
  </div>
);

const Pop: React.FC<{at?: number; children: React.ReactNode}> = ({at = 0, children}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = spring({frame: f - at, fps, config: {damping: 13, stiffness: 160}});
  return <div style={{transform: `scale(${0.6 + 0.4 * s}) translateY(${(1 - s) * 60}px)`, opacity: Math.min(1, (f - at) / 4)}}>{children}</div>;
};

const Headline: React.FC<{text: string; highlight?: string}> = ({text, highlight}) => {
  const parts = highlight ? text.split(new RegExp(`(${highlight})`, 'i')) : [text];
  return (
    <div style={{fontFamily: SERIF, fontWeight: 700, fontSize: 108, lineHeight: 1.02, letterSpacing: -3, color: T.ink, textAlign: 'center', padding: '0 20px'}}>
      {parts.map((p, i) => highlight && p.toLowerCase() === highlight.toLowerCase()
        ? <span key={i} style={{background: `linear-gradient(transparent 58%, ${T.accent} 58%, ${T.accent} 92%, transparent 92%)`, padding: '0 8px'}}>{p}</span>
        : <span key={i}>{p}</span>)}
    </div>
  );
};

const List: React.FC<{title?: string; items: string[]; frames: number}> = ({title, items, frames}) => {
  const f = useCurrentFrame();
  const step = Math.max(8, Math.floor((frames * 0.7) / items.length));
  return (
    <Card rot={1}>
      {title && <div style={{fontFamily: SERIF, fontWeight: 700, fontSize: 76, marginBottom: 26}}>{title}</div>}
      {items.map((it, i) => {
        const at = 6 + i * step, on = r(f, at, at + 8);
        return (
          <div key={i} style={{display: 'flex', alignItems: 'center', gap: 26, fontFamily: SANS, fontWeight: 800, fontSize: 56, margin: '18px 0', opacity: on, transform: `translateX(${(1 - on) * 40}px)`}}>
            <span style={{width: 70, height: 70, borderRadius: 16, border: `5px solid ${T.ink}`, background: on > 0.6 ? T.accent : T.card, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: 44}}>{on > 0.6 ? '✓' : ''}</span>
            {it}
          </div>
        );
      })}
    </Card>
  );
};

const NumberShow: React.FC<{value: number; label: string; frames: number}> = ({value, label, frames}) => {
  const f = useCurrentFrame();
  const v = Math.round(value * r(f, 4, Math.min(frames - 4, 40)));
  return (
    <div style={{textAlign: 'center'}}>
      <div style={{fontFamily: SANS, fontWeight: 900, fontSize: 300, lineHeight: 1, color: T.ink, fontVariantNumeric: 'tabular-nums'}}>{v.toLocaleString('en-US')}</div>
      <div style={{fontFamily: MONO, fontSize: 40, color: T.muted, letterSpacing: 4, marginTop: 16}}>{label.toUpperCase()}</div>
    </div>
  );
};

const Compare: React.FC<{before: string; after: string; frames: number}> = ({before, after, frames}) => {
  const f = useCurrentFrame();
  const swap = Math.floor(frames * 0.4);
  const strike = r(f, swap - 6, swap + 4);
  return (
    <div style={{display: 'flex', flexDirection: 'column', gap: 70, alignItems: 'center'}}>
      <Card rot={-2} style={{opacity: 1 - strike * 0.45}}>
        <div style={{fontFamily: MONO, fontSize: 32, color: T.alert, letterSpacing: 3}}>BEFORE</div>
        <div style={{position: 'relative', fontFamily: SANS, fontWeight: 800, fontSize: 58, marginTop: 10}}>
          {before}
          <div style={{position: 'absolute', left: 0, right: 0, top: '52%', height: 8, background: T.alert, transformOrigin: 'left', transform: `scaleX(${strike})`}} />
        </div>
      </Card>
      {f >= swap && <Pop at={swap}><Card rot={2}>
        <div style={{fontFamily: MONO, fontSize: 32, color: '#2F7A52', letterSpacing: 3}}>AFTER</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 58, marginTop: 10}}>{after}</div>
      </Card></Pop>}
    </div>
  );
};

const Cta: React.FC<{keyword: string; line?: string}> = ({keyword, line}) => {
  const f = useCurrentFrame();
  const n = Math.max(0, Math.min(keyword.length, Math.floor((f - 10) / 2)));
  return (
    <div style={{textAlign: 'center'}}>
      <div style={{fontFamily: SANS, fontStyle: 'italic', fontWeight: 900, fontSize: 128, letterSpacing: -5, color: T.ink}}>comment</div>
      <div style={{display: 'inline-block', marginTop: 20, background: T.accent, border: `6px solid ${T.ink}`, borderRadius: 26, boxShadow: `10px 10px 0 ${T.ink}`, padding: '8px 44px', minWidth: 360, fontFamily: SANS, fontWeight: 900, fontSize: 104}}>{keyword.slice(0, n) || ' '}</div>
      {line && <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 48, color: T.muted, marginTop: 40}}>{line}</div>}
    </div>
  );
};

const Stamp: React.FC<{text: string; at: number}> = ({text, at}) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const p = r(f, at, at + 7);
  return (
    <div style={{position: 'absolute', right: 90, top: 330, transform: `rotate(10deg) scale(${2 - p})`, opacity: p, fontFamily: MONO, fontWeight: 700, fontSize: 64, color: T.alert, border: `8px solid ${T.alert}`, borderRadius: 18, padding: '10px 30px', letterSpacing: 6, background: '#F1EEE4dd'}}>{text}</div>
  );
};

// captions: max 3 words, spread evenly over the beat (or over its voice file)
const Captions: React.FC<{say: string; frames: number}> = ({say, frames}) => {
  const f = useCurrentFrame();
  const words = say.split(/\s+/).filter(Boolean);
  const chunks: string[][] = [];
  for (let i = 0; i < words.length; i += 3) chunks.push(words.slice(i, i + 3));
  const per = (frames - 6) / Math.max(1, chunks.length);
  const ci = Math.min(chunks.length - 1, Math.floor(f / per));
  return (
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 230, display: 'flex', justifyContent: 'center'}}>
      <div style={{background: T.ink, color: T.card, fontFamily: SANS, fontWeight: 900, fontSize: 64, padding: '12px 30px', borderRadius: 18}}>{chunks[ci]?.join(' ')}</div>
    </div>
  );
};

const BeatView: React.FC<{beat: Beat; keyword: string; index: number}> = ({beat, keyword, index}) => {
  const f = useCurrentFrame();
  const frames = beat.frames ?? 90;
  const punch = index === 0 ? 1 : 1 + 0.06 * (1 - r(f, 0, 10)); // first frame is still: the hook must be readable at once
  const s = beat.show;
  const body =
    s.type === 'headline' ? <Headline text={s.text} highlight={s.highlight} /> :
    s.type === 'card' ? <Card>{s.label && <div style={{fontFamily: MONO, fontSize: 34, color: T.muted, letterSpacing: 4}}>{s.label}</div>}<div style={{fontFamily: SERIF, fontWeight: 700, fontSize: 80, lineHeight: 1.05, marginTop: 16}}>{s.text}</div></Card> :
    s.type === 'list' ? <List title={s.title} items={s.items} frames={frames} /> :
    s.type === 'number' ? <NumberShow value={s.value} label={s.label} frames={frames} /> :
    s.type === 'compare' ? <Compare before={s.before} after={s.after} frames={frames} /> :
    <Cta keyword={keyword} line={s.line} />;
  return (
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', padding: '0 0 260px', transform: `scale(${punch})`}}>
      <div style={{transform: 'scale(1.3)', width: 740, display: 'flex', justifyContent: 'center'}}>{index === 0 ? body : <Pop>{body}</Pop>}</div>
      {beat.stamp && <Stamp text={beat.stamp} at={Math.floor(frames * 0.45)} />}
      {beat.voice && <Audio src={staticFile(beat.voice)} />}
      <Captions say={beat.say} frames={frames} />
    </AbsoluteFill>
  );
};

export const Reel: React.FC<{script: Script}> = ({script}) => {
  let from = 0;
  return (
    <AbsoluteFill>
      <Fonts />
      <Paper />
      {script.beats.map((b, i) => {
        const start = from;
        from += b.frames ?? 90;
        const last = i === script.beats.length - 1; // last beat stays on screen through the 1 s hold
        return <Sequence key={i} from={start} durationInFrames={last ? Infinity : b.frames ?? 90}><BeatView beat={b} keyword={script.keyword} index={i} /></Sequence>;
      })}
    </AbsoluteFill>
  );
};
