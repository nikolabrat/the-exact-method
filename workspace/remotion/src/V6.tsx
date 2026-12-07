// V-6 "This Claude setup" (VIDEO). Direct copy of @adiletfndr oneskill (46 s, 257k): one headline per scene, paper props in the
// middle, presenter bottom-right, halftone dot wipes between the three objections, comment box at the end.
// Voice + word frames: public/v6v (ElevenLabs forced alignment) -> src/v6timing_<p>.json, src/v6cues_<p>.json (make_cues.py).
import React from 'react';
import {AbsoluteFill, Audio, Easing, Img, interpolate, staticFile, useCurrentFrame, random} from 'remotion';
import TIG from './v6timing_ig.json';
import TTT from './v6timing_tt.json';
import MIG from './v6mouth_ig.json';
import MTT from './v6mouth_tt.json';
import CIG from './v6cues_ig.json';
import CTT from './v6cues_tt.json';

const C = {paper: '#E9E5DA', rule: '#D7D1C3', card: '#FCFBF7', ink: '#181714', dark: '#14130F', dark2: '#22201B', mint: '#6BE0A0', gold: '#F2B632', blue: '#8FB8E8', blueD: '#6C9AD0', red: '#D9534A', muted: '#7A7468', green: '#2F7A52', soft: '#F1EEE4', orange: '#E8825A'};
const OUT = Easing.bezier(0.42, 0, 0.18, 1);
const IO = Easing.bezier(0.65, 0, 0.35, 1);
const r = (f: number, a: number, b: number, e = OUT) => interpolate(f, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: e});
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const cl = (x: number) => Math.max(0, Math.min(1, x));

type W = {w: string; s: number; e: number};
type Line = {id: string; start: number; end: number; words: W[]};
type CU = typeof CIG;
const TIMING = {ig: TIG as {lines: Line[]; end: number; total: number}, tt: TTT as {lines: Line[]; end: number; total: number}};
const CUES = {ig: CIG as CU, tt: CTT as CU};
const MOUTH = {ig: MIG as number[], tt: MTT as number[]};
export const V6_TOTAL = {ig: TIG.total, tt: TTT.total};

const Fonts: React.FC = () => (
  <style>{`
@font-face{font-family:Archivo;src:url(${staticFile('archivo-variable.woff2')}) format('woff2');font-weight:100 900;font-stretch:62% 125%}
@font-face{font-family:Newsreader;src:url(${staticFile('newsreader-variable.woff2')}) format('woff2');font-weight:200 800;font-style:normal italic}
@font-face{font-family:Plex;src:url(${staticFile('plex-mono-500.woff2')}) format('woff2');font-weight:500}
`}</style>
);

// ---------- captions: max 3 words, balanced, word lights 1 frame before it is spoken ----------
type Chunk = {words: W[]; from: number};
const makeChunks = (t: {lines: Line[]}) => {
  const out: Chunk[] = [];
  t.lines.forEach((l) => {
    let seg: W[] = [];
    const flush = () => {
      if (!seg.length) return;
      const k = Math.ceil(seg.length / 3), base = Math.floor(seg.length / k), extra = seg.length % k;
      let at = 0;
      for (let c = 0; c < k; c++) { const n = base + (c < extra ? 1 : 0); const words = seg.slice(at, at + n); at += n; out.push({words, from: words[0].s - 3}); }
      seg = [];
    };
    l.words.forEach((w) => { seg.push(w); if (/[.,?]["”]?$/.test(w.w)) flush(); });
    flush();
  });
  out[0].from = 0;
  return out;
};
const CHUNKS = {ig: makeChunks(TIG as any), tt: makeChunks(TTT as any)};
const Caption: React.FC<{f: number; ch: Chunk[]; total: number}> = ({f, ch, total}) => {
  let ci = 0;
  ch.forEach((c, i) => { if (f >= c.from) ci = i; });
  const view = (c: Chunk, o: number, y: number) => {
    const chars = c.words.reduce((n, w) => n + w.w.length, 0) + c.words.length - 1;
    const fs = Math.min(64, Math.floor(600 / (chars * 0.58)));
    return (
      <div style={{position: 'absolute', left: 44, top: 1222, display: 'flex', columnGap: 14, opacity: o, transform: `translateY(${y}px)`, whiteSpace: 'nowrap'}}>
        {c.words.map((w, i) => {
          const nx = i < c.words.length - 1 ? c.words[i + 1].s : 1e9;
          const a = (i === 0 && f < w.s ? 1 : r(f, w.s - 3, w.s - 1)) * (1 - r(f, nx - 3, nx - 1));
          return (
            <span key={i} style={{position: 'relative', fontFamily: 'Archivo', fontWeight: 900, fontSize: fs, lineHeight: 1.12, letterSpacing: -1.5, color: C.ink, padding: '0 8px', margin: '0 -8px'}}>
              <span style={{position: 'absolute', inset: 0, borderRadius: 10, background: C.mint, opacity: a}} />
              <span style={{position: 'relative'}}>{w.w}</span>
            </span>
          );
        })}
      </div>
    );
  };
  const from = ch[ci].from;
  const xi = ci === 0 ? 1 : r(f, from, from + 4);
  return (
    <div>
      {view(ch[ci], 1, 0)}
    </div>
  );
};

// ---------- Sage (N-9 rig: real -mid / -open mouth images, poses swapped by content) ----------
type Pose = 's-check' | 's-finger' | 's-present' | 's-shrug' | 's-sigh' | 's-think';
const MOUTHX: Record<Pose, number> = {'s-check': 169.0, 's-finger': 205.5, 's-present': 347.5, 's-shrug': 278.0, 's-sigh': 195.0, 's-think': 156.5};
const SAGE_K = 1.1, SAGE_AX = 770, SAGE_TOP = 1240;
const poseList = (c: CU): [number, Pose][] => [
  [0, 's-present'], [c.let - 3, 's-finger'], [c.every - 3, 's-present'], [c.not_ - 3, 's-check'], [c.first - 3, 's-think'], [c.it3 - 3, 's-finger'],
  [c.nsm - 3, 's-present'], [c.second - 3, 's-sigh'], [c.hard - 3, 's-shrug'], [c.but - 3, 's-finger'], [c.mk - 3, 's-present'], [c.and4 - 3, 's-check'],
  [c.third - 3, 's-think'], [c.dont - 3, 's-finger'], [c.copies - 3, 's-present'], [c.and5 - 3, 's-check'], [c.fixes - 3, 's-finger'], [c.cm - 3, 's-present'], [c.END - 2, 's-present'],
];
const Sage: React.FC<{f: number; c: CU; mouth: number[]}> = ({f, c, mouth}) => {
  const T = c.TOTAL, poses = poseList(c);
  let idx = 0;
  poses.forEach(([t], i) => { if (f >= t) idx = i; });
  const [t0, p] = poses[idx];
  const d = f - t0;
  const pop = idx > 0 && d < 6 ? 0.03 * (1 - d / 6) : 0;
  const breathe = Math.sin((2 * Math.PI * f * 5) / T);
  const k = SAGE_K, H = 1121 * k;
  const lv = f >= c.END ? (f >= T - 3 ? 2 : 0) : f < 2 ? 2 : mouth[f] ?? 0;
  const img = (pp: Pose, l: number) => (l === 0 ? `sage/${pp}.png` : l === 1 ? `sage/${pp}-mid.png` : `sage/${pp}-open.png`);
  const prev = idx > 0 && d < 4 ? poses[idx - 1][1] : null;
  const x = r(f, t0, t0 + 4, Easing.linear);
  const box = (pp: Pose, o: number, l: number) => (
    <div style={{position: 'absolute', left: SAGE_AX - MOUTHX[pp] * k, top: SAGE_TOP + breathe * 2, width: 700, height: H, opacity: o, transformOrigin: `${MOUTHX[pp] * k}px ${H * 0.2}px`, transform: `scale(${1 + pop + breathe * 0.004})`}}>
      <Img src={staticFile(img(pp, l))} style={{position: 'absolute', left: 0, top: 0, height: H}} />
    </div>
  );
  return <>{prev && box(prev, 1, lv)}{box(p, prev ? x : 1, lv)}</>;
};

// ---------- halftone dot wipe ----------
const CELL = 54;
const Halftone: React.FC<{cov: number}> = ({cov}) => {
  if (cov <= 0.001) return null;
  if (cov >= 0.999) return <div style={{position: 'absolute', inset: 0, background: C.dark}} />;
  const cols = Math.ceil(1080 / CELL) + 1, rows = Math.ceil(1920 / CELL) + 1, S = 1.1;
  const dots: React.ReactNode[] = [];
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
    const d = (i / cols) * 0.45 + (j / rows) * 0.55 + (random(`h${i}-${j}`) - 0.5) * 0.08;
    const local = cl(cov * (1 + S) - d * S);
    if (local <= 0.01) continue;
    dots.push(<circle key={`${i}-${j}`} cx={i * CELL + (j % 2 ? CELL / 2 : 0)} cy={j * CELL} r={CELL * 0.8 * local} fill={C.dark} />);
  }
  return <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>{dots}</svg>;
};
const wipeCov = (f: number, B: number) => r(f, B - 12, B - 2, IO) * (1 - r(f, B + 3, B + 15, IO));

// ---------- small building blocks ----------
const Mono: React.FC<{children: React.ReactNode; size?: number; color?: string; style?: React.CSSProperties}> = ({children, size = 22, color = C.muted, style}) => (
  <span style={{fontFamily: 'Plex', fontSize: size, letterSpacing: 1, color, ...style}}>{children}</span>
);
const typed = (s: string, f: number, a: number, b: number) => s.slice(0, Math.round(lerp(0, s.length, r(f, a, b, Easing.linear))));
const Phone: React.FC<{x: number; y: number; w: number; s?: number; rot?: number; o?: number; children?: React.ReactNode; style?: React.CSSProperties; bg?: string}> = ({x, y, w, s = 1, rot = 0, o = 1, children, style, bg = C.card}) => {
  const h = w * 1.78;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o, transform: `rotate(${rot}deg) scale(${s})`, transformOrigin: '50% 50%', borderRadius: w * 0.14, border: `${Math.max(6, w * 0.026)}px solid ${C.ink}`, background: bg, boxSizing: 'border-box', overflow: 'hidden', ...style}}>
      {children}
      <div style={{position: 'absolute', left: '50%', top: w * 0.035, width: w * 0.3, height: w * 0.075, marginLeft: -w * 0.15, borderRadius: 99, background: C.ink}} />
    </div>
  );
};
const Cover: React.FC<{src: string; blur?: number; style?: React.CSSProperties}> = ({src, blur = 0, style}) => (
  <Img src={staticFile(src)} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', filter: blur > 0.3 ? `blur(${blur}px)` : undefined, ...style}} />
);
const Pill: React.FC<{x: number; y: number; children: React.ReactNode; bg?: string; fg?: string; s?: number; o?: number; rot?: number; size?: number; border?: boolean}> = ({x, y, children, bg = C.ink, fg = C.card, s = 1, o = 1, rot = 0, size = 34, border = false}) => (
  <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) rotate(${rot}deg) scale(${s})`, opacity: o, background: bg, color: fg, fontFamily: 'Archivo', fontWeight: 900, fontSize: size, padding: '8px 22px', borderRadius: 14, whiteSpace: 'nowrap', border: border ? `3px solid ${C.ink}` : undefined}}>{children}</div>
);
const Bubble: React.FC<{x: number; y: number; w: number; tag?: string; small: string; big: string; o: number; dy?: number; rot?: number; q?: number; bigColor?: string}> = ({x, y, w, tag, small, big, o, dy = 0, rot = 0, q = 0, bigColor = C.ink}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, opacity: o, transform: `translateY(${dy}px) rotate(${rot}deg)`}}>
    {tag && <div style={{zIndex: 2, position: 'absolute', left: 22, top: -22, background: C.ink, color: C.card, fontFamily: 'Archivo', fontWeight: 900, fontSize: 28, padding: '4px 18px', borderRadius: 10}}>{tag}</div>}
    <div style={{background: C.card, border: `4px solid ${C.ink}`, borderRadius: 22, padding: '28px 34px 24px', position: 'relative'}}>
      <Mono size={22}>{small}</Mono>
      <div style={{fontFamily: 'Archivo', fontWeight: 900, fontSize: 56, lineHeight: 1.05, color: bigColor, letterSpacing: -1.5, marginTop: 6}}>{big}</div>
      <div style={{position: 'absolute', right: 28, top: 24, fontFamily: 'Archivo', fontWeight: 900, fontSize: 64, color: C.muted, opacity: q}}>?</div>
    </div>
    <div style={{position: 'absolute', left: 90, bottom: -22, width: 34, height: 34, background: C.card, borderRight: `4px solid ${C.ink}`, borderBottom: `4px solid ${C.ink}`, transform: 'rotate(45deg) skew(8deg,8deg)'}} />
  </div>
);
const Strike: React.FC<{p: number; color?: string; width?: number}> = ({p, color = C.red, width = 8}) => (
  <svg viewBox="0 0 100 10" preserveAspectRatio="none" style={{position: 'absolute', left: -8, top: '56%', width: 'calc(100% + 16px)', height: width, marginTop: -width / 2, overflow: 'visible'}}>
    <path d="M1 6 C 30 3, 70 8, 99 4" stroke={color} strokeWidth={width} fill="none" strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p} opacity={p > 0.02 ? 1 : 0} />
  </svg>
);
const Win: React.FC<{x: number; y: number; w: number; h: number; title: string; o?: number; dy?: number; rot?: number; children?: React.ReactNode; right?: string}> = ({x, y, w, h, title, o = 1, dy = 0, rot = 0, children, right}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o, transform: `translateY(${dy}px) rotate(${rot}deg)`, background: C.dark, borderRadius: 22, overflow: 'hidden', border: `3px solid ${C.ink}`}}>
    <div style={{height: 52, background: C.dark2, display: 'flex', alignItems: 'center', gap: 10, padding: '0 20px'}}>
      {['#ff5f57', '#febc2e', '#28c840'].map((c) => <span key={c} style={{width: 14, height: 14, borderRadius: 9, background: c}} />)}
      <Mono size={22} color="#9d988b" style={{marginLeft: 14}}>{title}</Mono>
      {right && <Mono size={22} color="#9d988b" style={{marginLeft: 'auto'}}>{right}</Mono>}
    </div>
    {children}
  </div>
);

// ---------- scene visibility with a soft in/out (wipes hide the hard cuts) ----------
const useScene = (f: number, a: number, b: number, fi = 6, fo = 5) => {
  if (f < a - 1 || f > b + fo + 1) return null;
  const i = r(f, a, a + fi, OUT), o = 1 - r(f, b, b + fo, IO);
  return {i, o, v: Math.min(i, o), dy: (1 - i) * 36 - (1 - o) * 10};
};

// ---------- headline ----------
type Head = [number, string, string, string];
const headsFor = (c: CU, ig: boolean): Head[] => [
  [0, 'This Claude ', 'setup', ''],
  [c.s2 + 4, 'How it ', 'works', ''],
  [c.every - 6, 'Every scene is ', 'code', ''],
  [c.s3 + 2, 'Not an AI video ', 'model', ''],
  [c.b1 + 2, 'First: AI ', 'slop', '?'],
  [c.it3 - 4, 'It follows a ', 'skill', ''],
  [c.b2 + 2, 'Second: too ', 'hard', '?'],
  [c.but - 6, 'You type one ', 'line', ''],
  [c.and4 - 2, 'It ', 'builds', ' the reel'],
  [c.b3 + 2, 'Third: all the ', 'same', '?'],
  [c.every5 - 6, 'Copies what went ', 'viral', ''],
  [c.and5 - 4, 'It checks its ', 'frames', ''],
  [c.cm - 8, ig ? 'Comment ' : 'DM me ', 'VIDEO', ''],
];
const Headline: React.FC<{f: number; c: CU; ig: boolean}> = ({f, c, ig}) => {
  const hs = headsFor(c, ig);
  let i = 0;
  hs.forEach(([t], k) => { if (f >= t - 6) i = k; });
  const t0 = hs[i][0];
  const inP = i === 0 ? 1 : r(f, t0 - 6, t0, IO);
  const view = (k: number, o: number, y: number, mk: number) => (
    <div style={{position: 'absolute', left: 44, top: 0, opacity: o, transform: `translateY(${y}px)`, fontFamily: 'Archivo', fontWeight: 900, fontSize: 86, letterSpacing: -2.5, color: C.ink, whiteSpace: 'nowrap', lineHeight: 1}}>
      {hs[k][1]}
      <span style={{position: 'relative', display: 'inline-block'}}>
        <span style={{position: 'absolute', left: -6, right: -6, bottom: 4, height: 7, background: C.red, borderRadius: 4, transformOrigin: 'left', transform: `scaleX(${mk})`}} />
        <span style={{position: 'relative', fontFamily: 'Newsreader', fontStyle: 'italic', fontWeight: 700, letterSpacing: -1, color: C.red}}>{hs[k][2]}</span>
      </span>
      {hs[k][3]}
    </div>
  );
  const mk = i === 0 ? r(f, 4, 18, IO) : r(f, t0 + 2, t0 + 14, IO);
  return (
    <div style={{position: 'absolute', left: 0, top: 128, width: 1080, height: 110}}>
      {i > 0 && inP < 1 && view(i - 1, 1 - inP, -18 * inP, 1)}
      {view(i, inP, (1 - inP) * 18, mk)}
    </div>
  );
};
const LABELS: [number, string][] = [];
const labelFor = (f: number, c: CU) => {
  const L: [number, string][] = [[0, '// 01 · THE SETUP'], [c.s2, '// 02 · MADE WITH CODE'], [c.s3, '// 03 · NOT AI-GENERATED'], [c.b1, '// 04 · OBJECTION ONE'], [c.b2, '// 05 · OBJECTION TWO'], [c.but, '// 06 · ONE LINE'], [c.and4, '// 07 · IT BUILDS THE REEL'], [c.b3, '// 08 · OBJECTION THREE'], [c.every5, '// 09 · SAME STRUCTURE'], [c.and5, '// 10 · IT CHECKS ITSELF'], [c.cm - 8, '// 11 · GET THE BRIEF']];
  let s = L[0][1];
  L.forEach(([t, l]) => { if (f >= t) s = l; });
  return s;
};

// ---------- render log (bottom-left, always moving) ----------
const RenderLog: React.FC<{f: number; total: number; tag: string}> = ({f, total, tag}) => {
  const rows = 11, base = Math.floor(f / 5);
  const lines = Array.from({length: rows}, (_, k) => base - (rows - 1) + k);
  const sub = (f % 5) / 5;
  return (
    <div style={{position: 'absolute', left: 44, top: 1455, width: 300, height: 400, background: C.dark, borderRadius: 22, border: `3px solid ${C.ink}`, overflow: 'hidden'}}>
      <div style={{height: 46, background: C.dark2, display: 'flex', alignItems: 'center', padding: '0 18px', gap: 8}}>
        <span style={{width: 12, height: 12, borderRadius: 7, background: C.mint}} />
        <Mono size={19} color="#9d988b">render · {tag}</Mono>
      </div>
      <div style={{position: 'absolute', left: 18, top: 56 - sub * 32, width: 270}}>
        {lines.map((n) => (
          <div key={n} style={{height: 32, fontFamily: 'Plex', fontSize: 20, color: n % 4 === 0 ? C.mint : '#b9b3a4', whiteSpace: 'nowrap'}}>
            {n < 0 ? '' : `frame ${String(Math.min(n * 5, total)).padStart(4, '0')} ✓`}
          </div>
        ))}
      </div>
      <div style={{position: 'absolute', left: 18, right: 18, bottom: 18, height: 10, borderRadius: 5, background: '#3a372f'}}>
        <div style={{width: `${(f / total) * 100}%`, height: '100%', borderRadius: 5, background: C.mint}} />
      </div>
    </div>
  );
};

// =====================================================================================================
// scenes. Stage: y 330..1170, x 0..1080 (Sage below, captions at y 1222)
// =====================================================================================================
const Scene1: React.FC<{f: number; c: CU}> = ({f, c}) => {
  // frame 0: closed folder + wordmark; phone and covers spring out within the first second; styles cycle on "any style"
  const phoneUp = r(f, 3, 26, OUT);
  const cover = (k: number) => r(f, 6 + k * 6, 26 + k * 6, OUT);
  const count = f < 10 ? 0 : f < 18 ? 1 : f < 26 ? 2 : 3;
  const star = r(f, 30, 42, OUT);
  const like = r(f, c.like1, c.like1 + 14, IO);
  const styleIdx = f < c.anyw ? 0 : Math.min(3, Math.floor((f - c.anyw) / 7) + 1);
  const covers = ['v6/l1-cover.jpg', 'v6/n10-cover.jpg', 'v6/v4-cover.jpg', 'v6/n9-cover.jpg'];
  const shot = (k: number) => (k === 0 ? 1 : r(f, c.anyw + (k - 1) * 7, c.anyw + (k - 1) * 7 + 4, Easing.linear));
  const wm = 1;
  return (
    <>
      <div style={{position: 'absolute', left: 0, top: 290, width: 1080, display: 'flex', justifyContent: 'center', opacity: wm}}>
        <div style={{whiteSpace: 'nowrap', fontFamily: 'Archivo', fontWeight: 900, fontSize: 150, lineHeight: 1, letterSpacing: -2, transform: 'scaleX(0.78)', flex: 'none'}}>
          <span style={{color: C.ink}}>CLAUDE </span><span style={{color: C.red, position: 'relative'}}>SETUP
            <svg viewBox="0 0 100 10" preserveAspectRatio="none" style={{position: 'absolute', left: 0, bottom: -14, width: '100%', height: 14, overflow: 'visible'}}><path d="M1 6 C 30 2, 70 9, 99 4" stroke={C.red} strokeWidth={9} fill="none" strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - r(f, 6, 22, IO)} opacity={f > 6 ? 1 : 0} /></svg>
          </span>
        </div>
      </div>
      {/* folder back */}
      <div style={{position: 'absolute', left: 190, top: 770, width: 700, height: 360, borderRadius: 30, background: C.blueD, border: `4px solid ${C.ink}`}} />
      <div style={{position: 'absolute', left: 190, top: 742, width: 240, height: 60, borderRadius: '24px 24px 0 0', background: C.blueD, border: `4px solid ${C.ink}`, borderBottom: 'none'}} />
      {/* real reel covers fanning out of the folder, then the phone */}
      {[[-18, 255, 560, 'v6/n10-cover.jpg'], [16, 735, 560, 'v6/v4-cover.jpg'], [-4, 360, 520, 'v6/n9-cover.jpg']].map(([rot, cx, cy, src], k) => {
        const p = cover(k + 1);
        return (
          <div key={k} style={{position: 'absolute', left: (cx as number) - 105, top: lerp(900, cy as number, p) - 100, width: 210, height: 372, borderRadius: 22, overflow: 'hidden', border: `5px solid ${C.ink}`, transform: `rotate(${(rot as number) * p}deg)`, opacity: Math.min(1, p * 4)}}>
            <Cover src={src as string} />
          </div>
        );
      })}
      <Phone x={410} y={lerp(700, 480, phoneUp)} w={260} s={1} rot={lerp(0, -2, phoneUp)} o={Math.min(1, phoneUp * 6)}>
        {covers.map((src, k) => <Cover key={k} src={src} style={{opacity: shot(k)}} />)}
      </Phone>
      {/* "like this one" ring */}
      {like > 0 && (
        <svg width={1080} height={1000} style={{position: 'absolute', left: 0, top: 300, overflow: 'visible'}}>
          <ellipse cx={540} cy={420} rx={250} ry={330} fill="none" stroke={C.red} strokeWidth={6} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - like} transform="rotate(-6 540 420)" />
        </svg>
      )}
      {/* folder front */}
      <div style={{position: 'absolute', left: 190, top: 860, width: 700, height: 270, borderRadius: '8px 8px 30px 30px', background: C.blue, border: `4px solid ${C.ink}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Archivo', fontWeight: 900, fontSize: 92, color: '#fff', letterSpacing: -2}}>ai-video</div>
      <div style={{position: 'absolute', left: 540, top: 1100, transform: 'translate(-50%,-50%)', display: 'flex', alignItems: 'center', gap: 20, background: C.card, border: `4px solid ${C.ink}`, borderRadius: 40, padding: '8px 30px', fontFamily: 'Plex', fontSize: 30, color: C.ink}}>
        ai-video
      </div>
      {/* red burst */}
      <div style={{position: 'absolute', left: 868, top: 905, width: 150, height: 150, transform: `scale(${star}) rotate(${(1 - star) * 90}deg)`, opacity: star}}>
        <svg viewBox="-50 -50 100 100"><circle r={46} fill={C.card} stroke={C.red} strokeWidth={3} />{Array.from({length: 8}).map((_, k) => <path key={k} d="M0 -12 L5 -30 L0 -40 L-5 -30 Z" fill={C.red} transform={`rotate(${k * 45})`} />)}</svg>
      </div>
      {styleIdx > 0 && <Pill x={880} y={1150} bg={C.mint} fg={C.ink} size={30} s={lerp(1.15, 1, r(f, c.anyw, c.anyw + 5))}>STYLE {String(styleIdx + 1).padStart(2, '0')}</Pill>}
    </>
  );
};

const CODE = ['const p = r(f, 170, 184, OUT);', '<Phone screen={clean} />', 'caption("Every scene is code")'];
const Scene2: React.FC<{f: number; c: CU}> = ({f, c}) => {
  const sc = useScene(f, c.s2, c.s3 - 2);
  if (!sc) return null;
  const panel = r(f, c.s2 + 4, c.s2 + 18);
  const phone = r(f, c.s2 + 10, c.s2 + 24);
  const arrow = r(f, c.works - 6, c.works + 10, IO);
  const t0 = c.every, t1 = c.code + 18;
  const fill = r(f, t1 - 6, t1 + 18, IO);
  const fn = Math.round(lerp(0, 376, r(f, c.every, c.code + 20, Easing.linear)));
  return (
    <div style={{opacity: sc.o}}>
      <div style={{position: 'absolute', left: 44, top: 420, opacity: panel}}><span style={{fontFamily: 'Archivo', fontWeight: 900, fontSize: 40}}>CODE</span></div>
      <div style={{position: 'absolute', left: 700, top: 420, opacity: phone}}><span style={{fontFamily: 'Archivo', fontWeight: 900, fontSize: 40}}>REEL</span></div>
      <Win x={44} y={490} w={560} h={350} title="reel.tsx" right="▶ Run" o={panel} dy={(1 - panel) * 40}>
        <div style={{padding: '22px 24px', fontFamily: 'Plex', fontSize: 25, lineHeight: 1.7, color: '#d8d3c6'}}>
          {CODE.map((l, k) => {
            const a = t0 + k * 14, b = a + 18;
            const s = typed(l, f, a, b);
            const col = (k === 0 ? '#f2b632' : k === 1 ? '#8fb8e8' : '#6be0a0');
            return <div key={k} style={{whiteSpace: 'pre', color: col, height: 42}}>{s}{f >= a && f < b + 4 ? <span style={{color: '#fff'}}>▍</span> : null}</div>;
          })}
          <div style={{marginTop: 14, color: '#6d685c', whiteSpace: 'pre'}}>{f > c.code + 14 ? '// frame ' + String(fn).padStart(4, '0') : f < c.every - 4 ? '$ ' + typed('npx remotion render V6IG', f, c.s2 + 12, c.works + 4) : '// scene: how it works'}</div>
        </div>
      </Win>
      <svg width={200} height={120} style={{position: 'absolute', left: 560, top: 620, overflow: 'visible'}}>
        <path d="M30 40 C 60 10, 90 70, 150 38" stroke={C.red} strokeWidth={8} fill="none" strokeLinecap="round" strokeDasharray="8 14" pathLength={1} style={{strokeDasharray: '1 1', strokeDashoffset: 1 - arrow}} />
        <path d="M130 18 L156 38 L128 56" stroke={C.red} strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={arrow > 0.9 ? 1 : 0} />
      </svg>
      <Phone x={700} y={480} w={300} o={phone} s={lerp(0.96, 1, phone)} bg="#d8d3c6">
        <div style={{position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(45deg,#c9c3b4 25%,transparent 25%,transparent 75%,#c9c3b4 75%),linear-gradient(45deg,#c9c3b4 25%,transparent 25%,transparent 75%,#c9c3b4 75%)', backgroundSize: '40px 40px', backgroundPosition: '0 0,20px 20px', opacity: 0.55}} />
        <div style={{position: 'absolute', left: 0, right: 0, top: 0, bottom: 0, clipPath: `inset(${(1 - fill) * 100}% 0 0 0)`}}><Cover src="v6/l1-cover.jpg" /></div>
        <div style={{position: 'absolute', left: 14, top: 62, background: C.ink, color: C.card, fontFamily: 'Plex', fontSize: 20, padding: '3px 12px', borderRadius: 8}}>FRAME {String(fn).padStart(4, '0')}</div>
      </Phone>
      <Pill x={830} y={1105} bg={C.mint} fg={C.ink} size={30} o={r(f, c.code, c.code + 8)} s={lerp(1.15, 1, r(f, c.code, c.code + 8))}>rendered from code</Pill>
      <div style={{position: 'absolute', left: 44, top: 880, width: 560, opacity: r(f, c.every + 30, c.every + 40)}}>
        {['reel.tsx', 'scenes.tsx', 'captions.tsx'].map((n, k) => (
          <div key={n} style={{display: 'inline-block', marginRight: 12, marginTop: 8, background: C.card, border: `3px solid ${C.ink}`, borderRadius: 10, padding: '4px 14px', fontFamily: 'Plex', fontSize: 22, opacity: r(f, c.every + 30 + k * 5, c.every + 38 + k * 5), transform: `translateY(${(1 - r(f, c.every + 30 + k * 5, c.every + 38 + k * 5)) * 12}px)`}}>{n}</div>
        ))}
      </div>
    </div>
  );
};

const Scene3: React.FC<{f: number; c: CU}> = ({f, c}) => {
  const sc = useScene(f, c.s3, c.b1 - 6);
  if (!sc) return null;
  const a = r(f, c.not_ - 3, c.not_ + 12), b = r(f, c.not_ + 3, c.not_ + 18);
  const x = r(f, c.video - 2, c.video + 12, IO), ok = r(f, c.model, c.model + 8);
  const tilt = Math.sin(f / 9) * 0.5;
  const card = (left: number, title: string, icon: string, src: string, p: number, rot: number, extra: React.ReactNode) => (
    <div style={{position: 'absolute', left, top: 400, width: 430, height: 740, opacity: p, transform: `translateY(${(1 - p) * 50}px) rotate(${rot}deg)`, background: C.card, border: `4px solid ${C.ink}`, borderRadius: 20, padding: 16, boxSizing: 'border-box'}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 10, height: 52, fontFamily: 'Archivo', fontWeight: 900, fontSize: 34}}>{icon} {title}</div>
      <div style={{position: 'relative', width: 394, height: 640, borderRadius: 12, overflow: 'hidden', background: C.soft}}>
        <Cover src={src} />
        {extra}
      </div>
    </div>
  );
  return (
    <div style={{opacity: sc.o}}>
      {card(52, 'AI VIDEO MODEL', '✦', 'v6/warp.jpg', a, -3 + tilt, (
        <svg viewBox="0 0 100 160" preserveAspectRatio="none" style={{position: 'absolute', inset: 0, width: '100%', height: '100%'}}>
          <path d="M8 12 L92 148 M92 12 L8 148" stroke={C.red} strokeWidth={9} fill="none" strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - x} vectorEffect="non-scaling-stroke" style={{strokeWidth: 26}} />
        </svg>
      ))}
      {card(598, 'CODE', '</>', 'v6/clean.jpg', b, 3 - tilt, (
        <div style={{position: 'absolute', right: 14, top: 14, width: 84, height: 84, borderRadius: 42, background: C.mint, border: `4px solid ${C.ink}`, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: ok, transform: `scale(${lerp(1.3, 1, ok)})`}}>
          <svg viewBox="0 0 40 40" width={48} height={48}><path d="M8 21 L17 30 L33 11" stroke={C.ink} strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </div>
      ))}
      <Pill x={540} y={1140} bg={C.red} fg="#fff" size={36} o={x > 0.5 ? 1 : 0} s={lerp(1.3, 1, r(f, c.video + 4, c.video + 12))}>NOT AI-GENERATED</Pill>
    </div>
  );
};

const BANNED = ['Drop shadows on cards', 'Radial gradients and glows', 'Hard pops, 1-2 frames', 'Linear moves', 'Black dips between shots'];
const Scene4: React.FC<{f: number; c: CU}> = ({f, c}) => {
  const sc = useScene(f, c.b1, c.b2 - 6);
  if (!sc) return null;
  const bub = r(f, c.b1 + 8, c.b1 + 22) * (1 - r(f, c.doesnt, c.doesnt + 8, IO));
  const ph = r(f, c.b1 + 14, c.b1 + 28);
  const sticker = r(f, c.slop - 4, c.slop + 4) * (1 - r(f, c.doesnt + 2, c.doesnt + 10));
  const ok = r(f, c.doesnt + 4, c.doesnt + 14);
  const card = r(f, c.follows - 4, c.follows + 12, IO);
  const strikes = [0, 1, 2, 3, 4].map((k) => r(f, lerp(c.list_, c.using + 4, k / 4), lerp(c.list_, c.using + 4, k / 4) + 8, IO));
  return (
    <div style={{opacity: sc.o}}>
      <Bubble x={50} y={320} w={900} tag="1 FIRST" small="you might think" big="it looks like AI slop" o={bub} dy={(1 - bub) * 30} q={r(f, c.think, c.think + 8)} />
      <div style={{position: 'absolute', inset: 0, transformOrigin: '190px 910px', transform: `translateX(${350 * (1 - card)}px) scale(1.2)`}}>
      <Phone x={60} y={678} w={260} o={ph} s={lerp(0.96, 1, ph)} rot={-2}>
        <Cover src="v6/n10-cover.jpg" />
      </Phone>
      <svg width={400} height={600} style={{position: 'absolute', left: 0, top: 598, overflow: 'visible', opacity: 1 - r(f, c.doesnt, c.doesnt + 6)}}>
        {[[150, 200, 44, c.think + 8], [215, 330, 40, c.think + 15], [120, 470, 46, c.slop - 8]].map(([cx, cy, rr, at], k) => (
          <ellipse key={k} cx={cx} cy={cy} rx={rr} ry={rr * 0.8} fill="none" stroke={C.red} strokeWidth={6} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - r(f, at, at + 9, IO)} transform={`rotate(-12 ${cx} ${cy})`} />
        ))}
      </svg>
      <Pill x={190} y={778} bg={C.red} fg="#fff" size={40} rot={-8} o={sticker} s={lerp(1.5, 1, sticker)}>SLOP?</Pill>
      <div style={{position: 'absolute', left: 202, top: 1063, width: 64, height: 64, borderRadius: 32, background: C.mint, border: `4px solid ${C.ink}`, opacity: ok, transform: `scale(${lerp(1.3, 1, ok)})`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
        <svg viewBox="0 0 40 40" width={38} height={38}><path d="M8 21 L17 30 L33 11" stroke={C.ink} strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </div>
      </div>
      <div style={{position: 'absolute', left: 372, top: 590, width: 664, opacity: Math.min(1, card * 2), transform: `translateX(${(1 - card) * 300}px)`, background: C.card, border: `4px solid ${C.ink}`, borderRadius: 24, padding: '26px 30px', boxSizing: 'border-box'}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
          <span style={{background: C.mint, border: `3px solid ${C.ink}`, borderRadius: 10, padding: '2px 14px', fontFamily: 'Archivo', fontWeight: 900, fontSize: 26}}>SKILL</span>
          <span style={{fontFamily: 'Plex', fontSize: 38, color: C.ink, transform: `scale(${1 + 0.06 * Math.sin(Math.PI * r(f, c.nsm, c.nsm + 10))})`, transformOrigin: 'left'}}>no-slop-motion</span>
        </div>
        <div style={{marginTop: 22, marginBottom: 10}}><Mono size={22} color={C.muted}>BANNED MOVES</Mono></div>
        {BANNED.map((t, k) => {
          const p = r(f, c.nsm + 8 + k * 5, c.nsm + 18 + k * 5);
          return (
            <div key={t} style={{display: 'flex', alignItems: 'center', gap: 16, marginTop: 14, opacity: p, transform: `translateY(${(1 - p) * 16}px)`}}>
              <span style={{width: 34, height: 34, borderRadius: 8, border: `4px solid ${C.ink}`, background: strikes[k] > 0.9 ? C.red : 'transparent', flex: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontFamily: 'Archivo', fontWeight: 900, fontSize: 26}}>{strikes[k] > 0.9 ? '×' : ''}</span>
              <span style={{position: 'relative', fontFamily: 'Archivo', fontWeight: 800, fontSize: 36, color: strikes[k] > 0.5 ? C.muted : C.ink}}>{t}<Strike p={strikes[k]} width={7} /></span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const TRACKS: [number, number, string][] = [[40, 300, '#3e6fa8'], [110, 420, '#b98512'], [20, 520, '#2f7a52'], [200, 360, '#d9534a'], [60, 460, '#6c9ad0'], [250, 330, '#8a6bbf']];
const Scene5a: React.FC<{f: number; c: CU}> = ({f, c}) => {
  const sc = useScene(f, c.b2, c.but - 3, 6, 6);
  if (!sc) return null;
  const bub = r(f, c.b2 + 8, c.b2 + 22);
  const win = r(f, c.b2 + 12, c.b2 + 28);
  const err = r(f, c.hard - 2, c.hard + 8);
  const shk = f >= c.hard && f < c.hard + 14 ? Math.sin((f - c.hard) * 2.4) * 8 * (1 - (f - c.hard) / 14) : 0;
  return (
    <div style={{opacity: sc.o, transform: `translateX(${-(1 - sc.o) * 120}px)`}}>
      <Bubble x={50} y={410} w={900} tag="2 SECOND" small="you might think" big="it's hard to use" o={bub} dy={(1 - bub) * 30} q={r(f, c.hard, c.hard + 8)} />
      <Win x={44} y={700} w={992} h={440} title="Graph Editor" o={win} dy={(1 - win) * 60} rot={-1.5}>
        <div style={{position: 'absolute', left: 20, top: 70, right: 20, bottom: 20}}>
          {TRACKS.map(([x0, w, col], k) => (
            <div key={k} style={{position: 'absolute', left: x0 + (f % 40) * 0.3, top: k * 52, width: w, height: 34, borderRadius: 8, background: col, opacity: 0.85}} />
          ))}
          {Array.from({length: 24}).map((_, k) => <div key={k} style={{position: 'absolute', left: 40 * k, top: 0, bottom: 0, width: 1, background: '#2e2b24'}} />)}
          <div style={{position: 'absolute', right: 10, top: 0, width: 300, fontFamily: 'Plex', fontSize: 20, color: '#8d887b', lineHeight: 1.5}}>Opacity 74%<br />Blur radius 11.9<br />Turbulence 2.0<br />Motion blur 201°<br />Exposure 0.7</div>
        </div>
      </Win>
      <div style={{position: 'absolute', left: 120, top: 780, width: 700, opacity: Math.min(1, err * 2), transform: `translate(${shk}px, ${(1 - err) * 40}px) rotate(-2deg) scale(${lerp(1.1, 1, err)})`, background: C.card, border: `4px solid ${C.red}`, borderRadius: 14, boxSizing: 'border-box'}}>
        <div style={{background: C.red, color: '#fff', fontFamily: 'Archivo', fontWeight: 900, fontSize: 40, padding: '10px 22px', borderRadius: '8px 8px 0 0', display: 'flex', alignItems: 'center', gap: 14}}>
          <span>⚠</span><span>Render failed</span><span style={{marginLeft: 'auto'}}>×</span>
        </div>
        <div style={{padding: '18px 22px 20px'}}>
          <div style={{fontFamily: 'Archivo', fontWeight: 900, fontSize: 44, color: C.ink}}>47 effects missing</div>
          <div style={{fontFamily: 'Plex', fontSize: 22, color: C.muted, marginTop: 8}}>error 0x80004005 · out of memory</div>
        </div>
      </div>
    </div>
  );
};

const PROMPT = 'make a reel about why Claude runs out of messages';
const STEPS = ['Write script', 'Record voice', 'Animate scenes', 'Render file'];
const Scene5b: React.FC<{f: number; c: CU}> = ({f, c}) => {
  const sc = useScene(f, c.but - 1, c.and4 + 6, 8, 8);
  if (!sc) return null;
  const pw = c.promptWords;
  const words = PROMPT.split(' ');
  let shown = '';
  words.forEach((w, k) => { const at = pw[k] - 1; const next = pw[k + 1] ?? pw[k] + 14; const p = r(f, at, Math.min(next - 1, at + 8), Easing.linear); if (p > 0) shown += (k ? ' ' : '') + w.slice(0, Math.max(1, Math.round(w.length * p))); });
  const sent = r(f, c.and4 - 4, c.and4 + 2);
  const press = Math.sin(Math.PI * r(f, c.and4 - 4, c.and4 + 4));
  return (
    <div style={{opacity: sc.o, transform: `translateX(${-(1 - sc.o) * 160}px)`}}>
      <Win x={44} y={400} w={992} h={720} title="ai-video  ⌄" o={sc.i} dy={sc.dy}>
        <Mono size={21} color="#7d786b" style={{position: 'absolute', left: 26, top: 66}}>Started on this computer · ai-video</Mono>
        <div style={{position: 'absolute', left: 0, right: 0, top: 230, textAlign: 'center'}}>
          <div style={{fontSize: 80, color: C.orange, lineHeight: 1, transform: `rotate(${f * 1.6}deg)`, display: 'inline-block'}}>✺</div>
          <div style={{fontFamily: 'Archivo', fontWeight: 700, fontSize: 46, color: '#e9e5da', marginTop: 12}}>What should we build?</div>
        </div>
        <div style={{position: 'absolute', left: 26, right: 26, top: 500, height: 150, borderRadius: 26, border: '3px solid #3a372f', background: '#1c1a16', padding: '24px 28px', boxSizing: 'border-box'}}>
          <div style={{fontFamily: 'Archivo', fontWeight: 600, fontSize: 38, color: '#f1eee4', lineHeight: 1.2, opacity: sent < 1 ? 1 : 1 - sent}}>
            <span style={{color: '#7d786b'}}>+ </span>{shown}{f < c.msgs_e + 6 ? <span style={{color: C.mint}}>|</span> : null}
          </div>
          <div style={{position: 'absolute', right: 20, bottom: 14, width: 64, height: 64, borderRadius: 32, background: shown.length > 8 ? C.mint : '#3a372f', transform: `scale(${1 - 0.14 * press})`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
            <svg viewBox="0 0 40 40" width={34} height={34}><path d="M20 32 V9 M10 18 L20 8 L30 18" stroke={C.ink} strokeWidth={5} fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </div>
        </div>
        <Mono size={19} color="#7d786b" style={{position: 'absolute', right: 30, bottom: 22}}>Opus 5.5 · Medium</Mono>
      </Win>
    </div>
  );
};

const Scene5c: React.FC<{f: number; c: CU}> = ({f, c}) => {
  const sc = useScene(f, c.and4 + 2, c.b3 - 6, 8, 6);
  if (!sc) return null;
  const marks = [c.writes, c.records, c.animates, c.renders, c.file_e + 6];
  const done = marks.slice(1).map((m) => f >= m);
  const act = Math.min(3, marks.slice(1, 4).filter((m) => f >= m).length);
  const doneN = done.filter(Boolean).length;
  const p4 = r(f, c.renders, c.file_e + 4, IO);
  const stepP = (k: number) => r(f, marks[k], marks[k + 1], Easing.linear);
  return (
    <div style={{opacity: sc.o}}>
      <Phone x={70} y={400} w={360} o={sc.i} s={lerp(0.96, 1, sc.i)} rot={-1.5}>
        <div style={{position: 'absolute', inset: 0, background: C.card}}>
          {/* script lines */}
          <div style={{position: 'absolute', left: 24, right: 24, top: 90}}>
            {[90, 70, 85, 55, 78].map((w, k) => <div key={k} style={{height: 18, borderRadius: 9, background: C.ink, width: `${w * stepP(0)}%`, marginTop: 20, opacity: 0.85}} />)}
          </div>
          {/* waveform */}
          {f >= marks[1] && (
            <div style={{position: 'absolute', left: 24, right: 24, top: 330, height: 110, display: 'flex', alignItems: 'center', gap: 5}}>
              {Array.from({length: 24}).map((_, k) => <div key={k} style={{flex: 1, borderRadius: 4, background: C.red, height: `${(0.25 + 0.75 * Math.abs(Math.sin(k * 1.7 + f * 0.25))) * 100 * stepP(1)}%`}} />)}
            </div>
          )}
          {/* scenes */}
          {f >= marks[2] && (
            <div style={{position: 'absolute', left: 24, right: 24, top: 470, display: 'flex', gap: 10}}>
              {['v6/fr/f01_l1.jpg', 'v6/fr/f02_l1.jpg', 'v6/fr/f03_l1.jpg'].map((s, k) => <div key={k} style={{flex: 1, height: 120, borderRadius: 10, overflow: 'hidden', border: `3px solid ${C.ink}`, opacity: r(f, marks[2] + k * 6, marks[2] + k * 6 + 8)}}><Cover src={s} /></div>)}
            </div>
          )}
          <div style={{position: 'absolute', inset: 0, clipPath: `inset(${(1 - p4) * 100}% 0 0 0)`}}><Cover src="v6/l1-cover.jpg" /></div>
        </div>
      </Phone>
      <div style={{position: 'absolute', left: 470, top: 520, width: 566, height: 420, background: C.dark, borderRadius: 24, border: `3px solid ${C.ink}`, padding: '24px 28px', boxSizing: 'border-box', opacity: Math.min(1, sc.i * 2), transform: `translateX(${(1 - sc.i) * 80}px)`}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 12, fontFamily: 'Archivo', fontWeight: 800, fontSize: 30, color: '#f1eee4'}}>
          <span style={{color: C.orange, display: 'inline-block', transform: `rotate(${f * 4}deg)`}}>✺</span> Claude is building
          <span style={{marginLeft: 'auto', fontFamily: 'Plex', fontSize: 22, color: C.mint}}>{doneN}/4</span>
        </div>
        {STEPS.map((s, k) => {
          const isDone = f >= marks[k + 1], isAct = f >= marks[k] && !isDone;
          const p = r(f, marks[k] - 3, marks[k] + 5);
          return (
            <div key={s} style={{display: 'flex', alignItems: 'center', gap: 18, marginTop: 24, opacity: 0.35 + 0.65 * Math.max(p, isDone ? 1 : 0), fontFamily: 'Archivo', fontWeight: 700, fontSize: 36, color: isAct ? '#fff' : isDone ? '#9d988b' : '#e9e5da', background: isAct ? '#2a2822' : 'transparent', borderRadius: 12, padding: '4px 10px', margin: '14px -10px 0'}}>
              <span style={{width: 38, height: 38, borderRadius: 19, flex: 'none', border: `4px solid ${isDone ? C.mint : isAct ? C.orange : '#4a463c'}`, background: isDone ? C.mint : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                {isDone ? <svg viewBox="0 0 40 40" width={22} height={22}><path d="M8 21 L17 30 L33 11" stroke={C.ink} strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg> : null}
              </span>
              {s}
            </div>
          );
        })}
      </div>
      <Pill x={753} y={1010} bg={C.mint} fg={C.ink} size={30} o={r(f, c.file, c.file + 6)} s={lerp(1.2, 1, r(f, c.file, c.file + 8))}>reel.mp4 · ready</Pill>
    </div>
  );
};

const Scene6a: React.FC<{f: number; c: CU}> = ({f, c}) => {
  const sc = useScene(f, c.b3, c.every5 - 6, 6, 6);
  if (!sc) return null;
  const bub = r(f, c.b3 + 8, c.b3 + 22);
  const neq = r(f, c.dont, c.dont + 8);
  const phones: [number, string][] = [[60, 'v6/n10-cover.jpg'], [410, 'v6/v4-cover.jpg'], [760, 'v6/n9-cover.jpg']];
  return (
    <div style={{opacity: sc.o, transform: `translateX(${-(1 - sc.o) * 120}px)`}}>
      <Bubble x={50} y={410} w={950} tag="3 THIRD" small="you might think" big="they'll all look the same" o={bub} dy={(1 - bub) * 30} q={r(f, c.same - 4, c.same + 6)} />
      {phones.map(([x, src], k) => {
        const p = r(f, c.b3 + 14 + k * 5, c.b3 + 30 + k * 5);
        return <Phone key={k} x={x} y={690 + neq * (k % 2 ? 40 : -10)} w={250} o={p} s={lerp(0.95, 1, p)} rot={neq * [-5, 3, -3][k]}><Cover src={src} /></Phone>;
      })}
      {[320, 670].map((x, k) => (
        <div key={x} style={{position: 'absolute', left: x, top: 880, width: 90, textAlign: 'center', fontFamily: 'Archivo', fontWeight: 900, fontSize: 90, color: neq > 0.5 ? C.red : C.ink, opacity: r(f, c.b3 + 22, c.b3 + 32), transform: `scale(${1 + 0.25 * Math.sin(Math.PI * neq)})`}}>{neq > 0.5 ? '≠' : '='}</div>
      ))}
    </div>
  );
};

const Scene6b: React.FC<{f: number; c: CU}> = ({f, c}) => {
  const sc = useScene(f, c.every5 - 6, c.and5 - 4, 6, 6);
  if (!sc) return null;
  const pct = Math.round(interpolate(f, [c.every5, c.viral], [8, 100], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}));
  const arrow = r(f, c.copies, c.copies + 14, IO);
  const mk = r(f, c.structure, c.structure + 14);
  const badge = r(f, c.viral - 4, c.viral + 6);
  const scan = ((f - c.every5) * 9) % 560;
  return (
    <div style={{opacity: sc.o}}>
      <Mono size={24} color={C.ink} style={{position: 'absolute', left: 70, top: 395}}>REFERENCE</Mono>
      <Mono size={24} color={C.ink} style={{position: 'absolute', left: 640, top: 395}}>OURS · L-1</Mono>
      <Phone x={70} y={440} w={330} o={sc.i} s={lerp(0.96, 1, sc.i)} rot={-1}>
        <Cover src="v6/chen.jpg" />
        <div style={{position: 'absolute', left: 0, right: 0, top: 70 + scan, height: 6, background: C.mint, opacity: 0.9}} />
      </Phone>
      {/* corner brackets */}
      {[[50, 420, 1, 1], [420, 420, -1, 1], [50, 1060, 1, -1], [420, 1060, -1, -1]].map(([x, y, sx, sy], k) => (
        <svg key={k} width={40} height={40} style={{position: 'absolute', left: (x as number) - (sx === -1 ? 20 : 0), top: (y as number) - (sy === -1 ? 20 : 0), transform: `scale(${sx},${sy})`, opacity: sc.i}}><path d="M2 38 V2 H38" stroke={C.ink} strokeWidth={6} fill="none" /></svg>
      ))}
      <div style={{position: 'absolute', left: 105, top: 1125, background: C.ink, color: C.card, borderRadius: 30, padding: '4px 18px', fontFamily: 'Plex', fontSize: 24, opacity: sc.i}}>◌ DECODING {pct}%</div>
      <svg width={300} height={140} style={{position: 'absolute', left: 390, top: 700, overflow: 'visible'}}>
        <path d="M20 70 H210" stroke={C.red} strokeWidth={9} fill="none" strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - arrow} />
        <path d="M190 40 L222 70 L190 100" stroke={C.red} strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={arrow > 0.9 ? 1 : 0} />
      </svg>
      <Pill x={540} y={780} bg={C.card} fg={C.ink} size={26} border o={arrow} s={lerp(0.9, 1, arrow)}>same beats</Pill>
      <Phone x={680} y={440} w={330} o={r(f, c.every5 - 2, c.every5 + 12)} s={1} rot={1.2}>
        <Cover src="v6/l1-cover.jpg" />
      </Phone>
      {/* structure beat markers */}
      {[0, 1, 2, 3, 4, 5].map((k) => {
        const p = r(f, c.structure + k * 3, c.structure + k * 3 + 8);
        const y = 560 + k * 74;
        return (
          <React.Fragment key={k}>
            {[408, 636].map((lx) => {
              const ck = r(f, c.structure + 16 + k * 5, c.structure + 22 + k * 5);
              return (
                <div key={lx} style={{position: 'absolute', left: lx, top: y, width: 44, height: 44, borderRadius: 22, background: ck > 0.5 ? C.green : C.mint, border: `3px solid ${C.ink}`, fontFamily: 'Archivo', fontWeight: 900, fontSize: 26, color: ck > 0.5 ? '#fff' : C.ink, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: p * mk, transform: `scale(${lerp(1.3, 1, p) + 0.25 * Math.sin(Math.PI * ck)})`}}>{ck > 0.5 ? '✓' : k + 1}</div>
              );
            })}
          </React.Fragment>
        );
      })}
      <Pill x={300} y={520} bg={C.red} fg="#fff" size={34} o={badge} s={lerp(1.4, 1, badge)} rot={-6}>276K VIEWS</Pill>
    </div>
  );
};

const GRID = Array.from({length: 12}, (_, k) => `v6/fr/f${String(k + 1).padStart(2, '0')}_${['l1', 'l1', 'l1', 'l1', 'n10', 'n10', 'n10', 'v4', 'v4', 'n9', 'n9', 'w8'][k]}.jpg`);
const FLAG = [4, 9];
const Scene6c: React.FC<{f: number; c: CU}> = ({f, c}) => {
  const sc = useScene(f, c.and5 - 4, c.cm - 8, 6, 6);
  if (!sc) return null;
  const ph = r(f, c.and5 - 4, c.and5 + 8) * (1 - r(f, c.checks - 4, c.checks + 6, IO));
  const fn = Math.round(lerp(212, 268, r(f, c.and5, c.anything, Easing.linear)));
  const grid = (k: number) => r(f, c.checks + k * 2, c.checks + k * 2 + 8);
  const flag = r(f, c.frames + 4, c.frames + 12);
  const fix = r(f, c.fixes + 2, c.fixes + 14, IO);
  const tl = r(f, c.checks + 6, c.checks + 18);
  const warn = flag * (1 - fix);
  return (
    <div style={{opacity: sc.o, transform: `translateX(${-(1 - sc.o) * 220}px)`}}>
      {ph > 0.01 && (
        <div style={{opacity: ph}}>
          <Phone x={330} y={420} w={420} s={lerp(0.96, 1, ph)} rot={0}><Cover src="v6/n10-cover.jpg" blur={lerp(18, 7, r(f, c.before, c.anything))} /></Phone>
          <Pill x={540} y={1130} bg={C.ink} fg={C.card} size={28} s={1}>◌ frame {String(fn).padStart(4, '0')}</Pill>
        </div>
      )}
      {GRID.map((src, k) => {
        const col = k % 4, row = Math.floor(k / 4), p = grid(k);
        const flagged = FLAG.includes(k);
        const bad = flagged ? warn : 0;
        const good = flagged ? fix : 0;
        return (
          <div key={k} style={{position: 'absolute', left: 44 + col * 250, top: 370 + row * 168, width: 232, height: 154, borderRadius: 14, overflow: 'hidden', border: `5px solid ${bad > 0.5 ? C.red : good > 0.5 ? C.green : C.ink}`, opacity: p, transform: `scale(${lerp(0.9, 1, p)}) translateY(${(1 - p) * 20}px)`, background: C.soft}}>
            <Img src={staticFile(src)} style={{position: 'absolute', left: 0, top: -90, width: '100%', filter: flagged && fix < 0.5 && flag > 0 ? `blur(${3 * flag}px) saturate(${1 - 0.6 * flag})` : undefined}} />
            {bad > 0.5 && <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, background: C.red, color: '#fff', fontFamily: 'Archivo', fontWeight: 900, fontSize: 24, textAlign: 'center', padding: '2px 0'}}>WEAK</div>}
            {good > 0.5 && <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, background: C.green, color: '#fff', fontFamily: 'Archivo', fontWeight: 900, fontSize: 24, textAlign: 'center', padding: '2px 0'}}>FIXED ✓</div>}
          </div>
        );
      })}
      <Pill x={850} y={1150} bg={C.green} fg="#fff" size={34} o={r(f, c.off - 2, c.off + 4)} s={lerp(1.3, 1, r(f, c.off - 2, c.off + 6))}>12 / 12 frames OK ✓</Pill>
      <div style={{position: 'absolute', left: 44, top: 880, width: 992, height: 220, background: C.dark, borderRadius: 22, border: `3px solid ${C.ink}`, opacity: tl, transform: `translateY(${(1 - tl) * 40}px)`, overflow: 'hidden'}}>
        <div style={{display: 'flex', alignItems: 'center', padding: '14px 24px 0', fontFamily: 'Plex', fontSize: 22, color: '#9d988b'}}>MOTION · v6.mp4<span style={{marginLeft: 'auto', color: warn > 0.5 ? C.red : fix > 0.5 ? C.mint : '#9d988b'}}>{warn > 0.5 ? 'LOW MOTION' : fix > 0.5 ? 'MOTION OK' : 'scanning…'}</span></div>
        <svg viewBox="0 0 992 150" width={992} height={150} style={{position: 'absolute', left: 0, top: 62}}>
          <path d={`M0 90 ${Array.from({length: 48}).map((_, k) => `L${k * 21} ${k > 18 && k < 26 ? lerp(88 + (k % 2) * 4, 90 - Math.sin(k * 2.1) * 40, fix) : 90 - Math.abs(Math.sin(k * 1.3)) * 55}`).join(' ')}`} stroke={C.mint} strokeWidth={5} fill="none" strokeLinejoin="round" />
          <rect x={18 * 21} y={10} width={8 * 21} height={130} rx={10} fill={C.red} opacity={0.25 * warn} />
          <rect x={0} y={0} width={992 * r(f, c.checks + 6, c.frames + 4, Easing.linear)} height={4} fill={C.mint} />
          <rect x={992 * r(f, c.fixes, c.cm - 8, Easing.linear) - 2} y={8} width={4} height={140} fill={C.card} opacity={r(f, c.fixes, c.fixes + 4)} />
        </svg>
      </div>
    </div>
  );
};

const Scene7: React.FC<{f: number; c: CU; ig: boolean}> = ({f, c, ig}) => {
  const sc = useScene(f, c.cm - 4, c.b4 - 6, 8, 6);
  if (!sc) return null;
  const kw = c.kw, send = kw + 12;
  const sendP = r(f, send - 2, send + 8);
  const list = r(f, kw - 4, kw + 8);
  const reply = r(f, kw - 3, kw + 9);
  const chips = ['The Video Brief', 'no-slop-motion', 'remocn', 'real-sfx'];
  return (
    <div style={{opacity: sc.o}}>
      <div style={{position: 'absolute', left: 44, top: 400, width: 992, height: 130, background: C.card, border: `4px solid ${C.ink}`, borderRadius: 65, display: 'flex', alignItems: 'center', gap: 22, padding: '0 22px 0 26px', boxSizing: 'border-box', transform: `translateY(${sc.dy}px)`}}>
        <div style={{width: 76, height: 76, borderRadius: 38, background: C.mint, flex: 'none', border: `3px solid ${C.ink}`}} />
        <div style={{position: 'relative', flex: 1, height: 70}}>
          <span style={{position: 'absolute', left: 0, top: 10, fontFamily: 'Archivo', fontWeight: 600, fontSize: 42, color: C.muted, opacity: 1 - r(f, kw - 4, kw)}}>{ig ? 'Add a comment…' : 'Message…'}</span>
          <span style={{position: 'absolute', left: 0, top: 0, fontFamily: 'Archivo', fontWeight: 900, fontSize: 58, color: C.ink, opacity: r(f, kw - 3, kw + 2)}}>{typed('VIDEO', f, kw - 2, kw + 8)}</span>
        </div>
        <div style={{width: 88, height: 88, borderRadius: 44, flex: 'none', background: f >= send ? C.mint : '#d6d1c4', display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${1 - 0.14 * Math.sin(Math.PI * sendP)})`}}>
          <svg viewBox="0 0 40 40" style={{width: 42, height: 42}}><path d="M6 20 H32 M22 10 L32 20 L22 30" stroke={C.ink} strokeWidth={4.5} fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </div>
      </div>
      <div style={{position: 'absolute', left: 44, top: 580, width: 992, height: 600, background: C.dark, borderRadius: 24, border: `3px solid ${C.ink}`, opacity: list, transform: `translateY(${(1 - list) * -24}px)`, padding: '24px 28px', boxSizing: 'border-box'}}>
        <div style={{fontFamily: 'Archivo', fontWeight: 800, fontSize: 30, color: '#f1eee4'}}>{ig ? 'Comments' : 'Messages'}</div>
        <div style={{marginTop: 20, background: '#3a2f27', borderRadius: 14, padding: '14px 18px', display: 'flex', gap: 16, alignItems: 'center'}}>
          <span style={{width: 46, height: 46, borderRadius: 23, background: C.mint, flex: 'none'}} />
          <div><Mono size={20} color="#9d988b">you · just now</Mono><div style={{fontFamily: 'Archivo', fontWeight: 900, fontSize: 38, color: '#fff'}}>VIDEO</div></div>
        </div>
        <div style={{marginTop: 26, background: '#2e2b24', borderRadius: 18, padding: '18px 22px', opacity: reply, transform: `translateY(${(1 - reply) * 16}px)`}}>
          <Mono size={28} color={C.mint}>{f >= c.send ? 'reply · sent ✓' : 'reply · typing…'}</Mono>
          <div style={{fontFamily: 'Archivo', fontWeight: 700, fontSize: 52, color: '#f1eee4', marginTop: 10, lineHeight: 1.15}}>The brief + the skills it uses</div>
        </div>
        <div style={{display: 'flex', flexWrap: 'wrap', gap: 16, marginTop: 34}}>
          {chips.map((t, k) => {
            const at = k < 2 ? c.brief + k * 10 : c.skills + (k - 2) * 8;
            const p = r(f, at, at + 8);
            return <span key={t} style={{background: k === 0 ? C.mint : '#2e2b24', color: k === 0 ? C.ink : '#f1eee4', border: `3px solid ${k === 0 ? C.ink : '#4a463c'}`, borderRadius: 34, padding: '10px 26px', fontFamily: 'Plex', fontSize: 34, opacity: p, transform: `scale(${lerp(1.2, 1, p)})`}}>{t}</span>;
          })}
        </div>
      </div>
    </div>
  );
};

// =====================================================================================================
export const V6: React.FC<{platform: 'ig' | 'tt'; hide?: boolean}> = ({platform, hide}) => {
  const f0 = useCurrentFrame();
  const c = CUES[platform];
  const ig = platform === 'ig';
  const total = c.TOTAL;
  const fl = f0 > c.b4 ? 0 : f0;            // after the last wipe the picture is frame 0 again (seamless loop)
  const fs = f0 >= total - 4 ? 0 : f0;      // Sage: last frames equal frame 0
  const cov = Math.max(wipeCov(f0, c.b1), wipeCov(f0, c.b2), wipeCov(f0, c.b3), wipeCov(f0, c.b4));
  const showS1 = f0 < c.s2 + 10 || f0 > c.b4 - 1;
  const s1 = f0 < c.s2 + 10 ? 1 - r(f0, c.s2 - 2, c.s2 + 8, IO) : 1;
  return (
    <AbsoluteFill style={{background: C.paper}}>
      <Fonts />
      <Audio src={staticFile(`v6v/final_${platform}.wav`)} />
      <div style={{position: 'absolute', left: 44, top: 62}}><Mono size={22}>{labelFor(fl, c)}</Mono></div>
      <div style={{position: 'absolute', right: 44, top: 62}}><Mono size={22}>FRAME {String(Math.round(fl * 0.27)).padStart(4, '0')}</Mono></div>
      <Headline f={fl} c={c} ig={ig} />
      {showS1 && <div style={{opacity: s1, transform: `translateY(${(1 - s1) * -20}px)`}}><Scene1 f={fl} c={c} /></div>}
      <Scene2 f={f0} c={c} />
      <Scene3 f={f0} c={c} />
      <Scene4 f={f0} c={c} />
      <Scene5a f={f0} c={c} />
      <Scene5b f={f0} c={c} />
      <Scene5c f={f0} c={c} />
      <Scene6a f={f0} c={c} />
      <Scene6b f={f0} c={c} />
      <Scene6c f={f0} c={c} />
      <Scene7 f={f0} c={c} ig={ig} />
      <RenderLog f={fl} total={total} tag={`V6${platform}`} />
      {!hide && <Sage f={fs} c={c} mouth={MOUTH[platform]} />}
      {!hide && <Caption f={fl} ch={CHUNKS[platform]} total={total} />}
      <Halftone cov={cov} />
    </AbsoluteFill>
  );
};

export const V6Cover: React.FC = () => {
  const c = CUES.ig;
  return (
    <AbsoluteFill style={{background: C.paper}}>
      <Fonts />
      <div style={{position: 'absolute', left: 44, top: 62}}><Mono size={22}>// 01 · THE SETUP</Mono></div>
      <Headline f={30} c={c} ig />
      <Scene1 f={34} c={{...c, anyw: 9999, like1: 9999}} />
      <Sage f={34} c={c} mouth={MOUTH.ig.map(() => 0)} />
    </AbsoluteFill>
  );
};
