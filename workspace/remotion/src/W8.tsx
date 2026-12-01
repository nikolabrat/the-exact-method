// W-8 "Edit the photo. Keep the face." ($17 pack, prompt #11, keyword PROMPT). Real runs 1 Dec 2026 (ChatGPT, fictional man).
// Format: youhadmeatllm Wi-Fi (status chip per beat, exact prompt on screen, "But the craziest part?", spoken CTA at the end).
// Hook: aistuff H7 (problem everyone has, real result on screen by 1.5 s). System and Sage copied from P7/N9. Frame 0 = last frame.
// remocn: ScribbleCircle, TrimBurst, Caret, WhipPan, CrumpleToss, ScanBand, Squiggle, InkArrow, RollingNumber.
import React from 'react';
import {AbsoluteFill, Audio, Easing, Img, interpolate, Sequence, staticFile, useCurrentFrame, random} from 'remotion';
import {ScribbleCircle} from '@/components/remocn/scribble-circle';
import {TrimBurst} from '@/components/remocn/trim-burst';
import {Caret} from '@/components/remocn/caret';
import {whipPan} from '@/components/remocn/whip-pan';
import {Squiggle} from '@/components/remocn/squiggle';
import {RollingNumber} from '@/components/remocn/rolling-number';
import {ScanBand} from '@/lib/remocn/audit-core';
import TIG from './w8timing_ig.json';
import TTT from './w8timing_tt.json';
import MIG from './w8mouth_ig.json';
import MTT from './w8mouth_tt.json';
import QIG from './w8cues_ig.json';
import QTT from './w8cues_tt.json';

const C = {paper: '#E9E5DA', rule: '#D7D1C3', card: '#FCFBF7', ink: '#181714', mint: '#6BE0A0', gold: '#F2B632', red: '#D9534A', muted: '#7A7468', green: '#2F7A52', line: '#DCD7CB', soft: '#F1EEE4', blue: '#1F3D73'};
const OUT = Easing.bezier(0.42, 0, 0.18, 1);
const IO = Easing.bezier(0.65, 0, 0.35, 1);
const BACK = Easing.out(Easing.back(1.8));
const IN = Easing.in(Easing.cubic);
const r = (f: number, a: number, b: number, e = OUT) => interpolate(f, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: e});
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const hx = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mix = (a: string, b: string, t: number) => { const x = hx(a), y = hx(b), k = Math.max(0, Math.min(1, t)); return `rgb(${x.map((v, i) => Math.round(v + (y[i] - v) * k)).join(',')})`; };

type Wd = {w: string; s: number; e: number};
type Line = {start: number; end: number; text: string; words: Wd[]};
type Chunk = {words: Wd[]; from: number};
type Q = typeof QIG;
// caption breaks by meaning, max 3 words
const CC = {
  ig: [[2, 2, 2, 2, 2, 3], [2, 3, 2, 2, 2], [3, 3, 3, 3, 3, 2], [2, 2, 2, 2], [2, 2, 2, 3, 3, 3], [2, 2], [3, 3, 3, 2, 2], [3, 2, 2, 3, 2, 2], [2, 2, 3, 3, 2, 2, 3, 3], [2, 3, 2, 3, 3], [3, 3, 2, 3, 3]],
  tt: [[2, 2, 2, 2, 2, 3], [2, 3, 2, 2, 2], [3, 3, 3, 3, 3, 2], [2, 2, 2, 2], [2, 2, 2, 3, 3, 3], [2, 2], [3, 3, 3, 2, 2], [3, 2, 2, 3, 2, 2], [2, 2, 3, 3, 2, 2, 3, 3], [2, 3, 2, 3, 3], [3, 3, 3, 3, 3]],
};
const prep = (T: {lines: Line[]}, cc: number[][], total: number) => {
  const CHUNKS: Chunk[] = [];
  T.lines.forEach((l, li) => {
    let at = 0;
    cc[li].forEach((n) => { const words = l.words.slice(at, at + n); at += n; CHUNKS.push({words, from: words[0].s - 3}); });
    if (at !== l.words.length) throw new Error('caption counts do not match line ' + li);
  });
  CHUNKS[0].from = 0;
  return {CHUNKS, TOTAL: total};
};
const Z = {ig: prep(TIG as any, CC.ig, QIG.total), tt: prep(TTT as any, CC.tt, QTT.total)};
type ZT = ReturnType<typeof prep>;
export const W8_TOTAL = {ig: QIG.total, tt: QTT.total};

const Fonts: React.FC = () => (
  <style>{`
@font-face{font-family:Archivo;src:url(${staticFile('archivo-variable.woff2')}) format('woff2');font-weight:100 900;font-stretch:62% 125%}
@font-face{font-family:Newsreader;src:url(${staticFile('newsreader-variable.woff2')}) format('woff2');font-weight:200 800;font-style:normal italic}
@font-face{font-family:Plex;src:url(${staticFile('plex-mono-500.woff2')}) format('woff2');font-weight:500}
`}</style>
);

// ---------- captions (P-7 system): 2-3 words, spoken word in mint ----------
const ChunkView: React.FC<{f: number; ch: Chunk; o: number; loopIn: boolean}> = ({f, ch, o, loopIn}) => {
  const hlA = (i: number) => {
    if (loopIn) return i === 0 ? 1 : 0;
    const s0 = ch.words[i].s;
    const next = i < ch.words.length - 1 ? ch.words[i + 1].s : 1e9;
    const first = i === 0 ? 1 : r(f, s0 - 3, s0 - 1);
    return (i === 0 && f < s0 ? 1 : first) * (1 - r(f, next - 3, next - 1));
  };
  return (
    <div style={{position: 'absolute', left: 66, top: 1110, width: 720, display: 'flex', flexWrap: 'wrap', columnGap: 14, rowGap: 4, opacity: o}}>
      {ch.words.map((w, i) => (
        <span key={i} style={{position: 'relative', fontFamily: 'Archivo', fontWeight: 900, fontSize: 66, lineHeight: 1.12, letterSpacing: -1.5, color: C.ink, padding: '0 8px', margin: '0 -8px'}}>
          <span style={{position: 'absolute', inset: 0, borderRadius: 10, background: C.mint, opacity: hlA(i)}} />
          <span style={{position: 'relative'}}>{w.w}</span>
        </span>
      ))}
    </div>
  );
};
const Caption: React.FC<{f: number; z: ZT; endAt: number}> = ({f, z, endAt}) => {
  // after the voice ends the last chunk fades out, then the first chunk comes back for the loop seam
  // seamless loop: the last chunk hands over to the first chunk in the final frames (no tail)
  const LS = z.TOTAL - 7;
  const loopO = r(f, LS, z.TOTAL - 1, IO);
  let ci = 0;
  for (let i = 0; i < z.CHUNKS.length; i++) if (f >= z.CHUNKS[i].from) ci = i;
  const from = z.CHUNKS[ci].from;
  const xo = ci === 0 ? 1 : r(f, from - 1, from + 3, IO);
  const xi = ci === 0 ? 1 : r(f, from, from + 4);
  const fade = 1 - loopO;
  return (
    <>
    {loopO > 0 && <ChunkView f={f} ch={z.CHUNKS[0]} o={loopO} loopIn />}
    <div style={{opacity: fade}}>
      {ci > 0 && xo < 1 && <ChunkView f={f} ch={z.CHUNKS[ci - 1]} o={1 - xo} loopIn={false} />}
      <div style={{transform: `translateY(${(1 - xi) * 10}px)`}}><ChunkView f={f} ch={z.CHUNKS[ci]} o={xi} loopIn={false} /></div>
    </div>
    </>
  );
};

// ---------- Sage (N-9 system: real closed / mid / open mouth images) ----------
type Pose = 'sage' | 's-check' | 's-finger' | 's-point' | 's-present' | 's-shrug' | 's-sigh' | 's-think';
const MOUTH: Record<Pose, [number, number, number]> = {sage: [162.5, 207.0, 49], 's-check': [169.0, 214.7, 52], 's-finger': [205.5, 211.6, 39], 's-point': [329.5, 208.0, 61], 's-present': [347.5, 207.0, 49], 's-shrug': [278.0, 214.7, 52], 's-sigh': [195.0, 215.5, 38], 's-think': [156.5, 208.7, 37]};
const Sage: React.FC<{f: number; poses: [number, Pose][]; mouth: number[]; T: number}> = ({f, poses, mouth, T}) => {
  let idx = 0;
  poses.forEach(([t], i) => { if (f >= t) idx = i; });
  const [t0, p] = poses[idx];
  const d = f - t0;
  const pop = idx > 0 && d < 6 ? 0.035 * (1 - d / 6) : 0;
  const breathe = Math.sin((2 * Math.PI * f * 5) / T);
  const k = 1.06, H = 1121 * k;
  const ax = 872, top = 1388;
  const left = ax - MOUTH[p][0] * k;
  const lv = f >= T - 3 || f < 2 ? 0 : mouth[f] ?? 0;
  const src = lv === 0 ? `sage/${p}.png` : lv === 1 ? `sage/${p}-mid.png` : `sage/${p}-open.png`;
  return (
    <div style={{position: 'absolute', left, top: top + breathe * 2.5, width: 700, height: H, transformOrigin: `${MOUTH[p][0] * k}px ${H * 0.45}px`, transform: `scale(${1 + pop + breathe * 0.004})`}}>
      <Img src={staticFile(src)} style={{position: 'absolute', left: 0, top: 0, height: H}} />
    </div>
  );
};

// ---------- building blocks ----------
const WhipP = whipPan({direction: 'left', blur: 18}).component as React.FC<any>;
type InFx = 'rise' | 'whip' | 'zoom' | 'push' | 'page' | 'pull';
type OutFx = 'fade' | 'whip' | 'crash' | 'fly' | 'page' | 'shrink';
const Card: React.FC<{f: number; inAt: number; outAt: number; children: React.ReactNode; title: React.ReactNode; tag?: React.ReactNode; inFx?: InFx; outFx?: OutFx; crashAt?: [number, number]; top?: number; h?: number}> = ({f, inAt, outAt, children, title, tag, inFx = 'rise', outFx = 'fade', crashAt = [540, 640], top = 290, h = 760}) => {
  if (f < inAt || f >= outAt + 11) return null;
  const pin = r(f, inAt, inAt + 11, inFx === 'push' ? BACK : inFx === 'whip' ? (t: number) => t : OUT);
  const pout = r(f, outAt, outAt + 10, outFx === 'whip' ? (t: number) => t : outFx === 'fade' || outFx === 'shrink' ? IO : IN);
  const exiting = f >= outAt;
  let op = 1, tf = '', blur = 0, origin = 'center center';
  if (!exiting && pin < 1) {
    if (inFx === 'rise') { op = Math.min(1, pin * 1.6); tf = `translateY(${(1 - pin) * 70}px)`; }
    if (inFx === 'zoom') { op = Math.min(1, pin * 2); tf = `scale(${lerp(0.82, 1, pin)})`; blur = (1 - pin) * 14; }
    if (inFx === 'push') { tf = `translateY(${(1 - pin) * 1250}px) rotate(${(1 - pin) * 4}deg)`; }
    if (inFx === 'page') { tf = `perspective(2200px) rotateY(${(1 - pin) * 85}deg)`; origin = 'right center'; op = Math.min(1, pin * 3); }
    if (inFx === 'pull') { op = Math.min(1, pin * 1.5); tf = `scale(${lerp(1.22, 1, pin)})`; blur = (1 - pin) * 8; }
  }
  if (exiting) {
    if (outFx === 'fade') { op = 1 - pout; tf = `translateY(${-pout * 50}px) scale(${1 - pout * 0.02})`; }
    if (outFx === 'crash') { const k = lerp(1, 2.8, pout); tf = `scale(${k})`; origin = `${crashAt[0]}px ${crashAt[1]}px`; blur = pout * 16; op = 1 - r(f, outAt + 6, outAt + 10); }
    if (outFx === 'fly') { tf = `translateY(${-pout * 1400}px) rotate(${-pout * 9}deg)`; }
    if (outFx === 'page') { tf = `perspective(2200px) rotateY(${-pout * 88}deg)`; origin = 'left center'; op = 1 - r(f, outAt + 7, outAt + 10); }
    if (outFx === 'shrink') { op = 1 - pout; tf = `scale(${lerp(1, 0.86, pout)})`; }
  }
  const tape = (side: 'l' | 'r') => <div style={{position: 'absolute', [side === 'l' ? 'left' : 'right']: side === 'l' ? 30 : 190, top: top - 22, width: 150, height: 46, background: 'rgba(240,226,190,0.78)', border: '1px solid rgba(160,140,100,0.35)', transform: `rotate(${side === 'l' ? -8 : 7}deg)`, zIndex: 4} as React.CSSProperties} />;
  const body = (
    <div style={{position: 'absolute', inset: 0, opacity: op, transform: tf || undefined, transformOrigin: origin, filter: blur > 0.2 ? `blur(${blur}px)` : undefined}}>
      <div style={{position: 'absolute', left: 70, right: 70, top, height: h, background: C.card, border: `4px solid ${C.ink}`, borderRadius: 30, padding: '26px 36px', overflow: 'hidden', boxShadow: '0 14px 0 rgba(24,23,20,0.08)'}}>
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: 16, borderBottom: `3px solid ${C.line}`, minHeight: 66, position: 'relative', zIndex: 3}}>
          <span style={{fontFamily: 'Archivo', fontWeight: 800, fontSize: 46, letterSpacing: -1}}>{title}</span>
          {tag}
        </div>
        <div style={{position: 'relative', marginTop: 22, height: h - 150}}>{children}</div>
      </div>
      {tape('l')}{tape('r')}
    </div>
  );
  if (exiting && outFx === 'whip') return <WhipP presentationDirection="exiting" presentationProgress={pout} passedProps={{direction: 'left', blur: 18}}>{body}</WhipP>;
  if (!exiting && inFx === 'whip' && pin < 1) return <WhipP presentationDirection="entering" presentationProgress={pin} passedProps={{direction: 'left', blur: 18}}>{body}</WhipP>;
  return body;
};
type Punch = [number, number, number, number, number];
const camera = (f: number, total: number, punches: Punch[], shakes: [number, number][]) => {
  const ph = (2 * Math.PI * f) / total;
  let k = 1 + 0.018 * Math.sin(ph * 3), tx = 12 * Math.sin(ph * 2), ty = 6 * Math.sin(ph * 4);
  punches.forEach(([a, b, s, x, y]) => {
    const w = r(f, a, a + 9, IO) * (1 - r(f, b - 9, b, IO));
    if (w <= 0) return;
    const kk = 1 + (s - 1) * w;
    tx += (x - 540) * (1 - kk); ty += (y - 670) * (1 - kk); k *= kk;
  });
  shakes.forEach(([t, amp]) => {
    const d = f - t;
    if (d < 0 || d > 14) return;
    const e = amp * Math.exp(-d / 3.5);
    tx += e * Math.sin(d * 2.4); ty += e * 0.7 * Math.cos(d * 3.1);
  });
  return `translate(${tx}px, ${ty}px) scale(${k}) rotate(${0.45 * Math.sin(ph * 2 + 1)}deg)`;
};
const Mono: React.FC<{children: React.ReactNode; color?: string; size?: number}> = ({children, color = C.muted, size = 28}) => (
  <span style={{fontFamily: 'Plex', fontSize: size, color}}>{children}</span>
);
const Stamp: React.FC<{text: string; p: number; color?: string; rot?: number; size?: number}> = ({text, p, color = C.red, rot = -6, size = 40}) => (
  <span style={{display: 'inline-block', fontFamily: 'Archivo', fontWeight: 900, fontSize: size, letterSpacing: 1, color, border: `4px solid ${color}`, borderRadius: 12, background: C.card,
    padding: '4px 18px', whiteSpace: 'nowrap', transform: `rotate(${rot}deg) scale(${lerp(1.5, 1, p)})`, opacity: Math.min(1, p * 3)}}>{text}</span>
);
const Tick: React.FC<{d: number; s?: number; color?: string}> = ({d, s = 40, color = C.ink}) => (
  <svg viewBox="0 0 24 24" width={s} height={s} fill="none" stroke={color} strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12.5l4.5 4.5L19 7" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - d} />
  </svg>
);
const Label: React.FC<{text: string; p: number; bg?: string; fg?: string; size?: number}> = ({text, p, bg = C.ink, fg = C.card, size = 24}) => (
  <span style={{display: 'inline-block', fontFamily: 'Plex', fontSize: size, letterSpacing: 2, padding: '6px 14px', borderRadius: 8, background: bg, color: fg, opacity: p, transform: `translateY(${(1 - p) * 10}px)`, whiteSpace: 'nowrap'}}>{text}</span>
);
const Lock: React.FC<{s?: number; color?: string; open?: number}> = ({s = 30, color = C.ink, open = 0}) => (
  <svg viewBox="0 0 24 24" width={s} height={s} fill="none" stroke={color} strokeWidth={2.8} strokeLinecap="round" strokeLinejoin="round">
    <rect x={5} y={11} width={14} height={10} rx={2.5} fill={color} />
    <path d={`M8 11V8a4 4 0 0 1 8 0${open > 0.5 ? 'v-1' : 'v3'}`} transform={`translate(0 ${-open * 3})`} />
  </svg>
);
// status chip (Wi-Fi reference): one state per beat, the new label rolls up over the old one
const Chip: React.FC<{f: number; ev: [number, React.ReactNode, string][]; o: number}> = ({f, ev, o}) => {
  let i = 0;
  ev.forEach(([t], k) => { if (f >= t) i = k; });
  const [t, label, col] = ev[i];
  const p = i === 0 ? 1 : r(f, t, t + 8, IO);
  const prev = i > 0 ? ev[i - 1] : ev[0];
  const pop = i > 0 ? Math.sin(r(f, t, t + 10) * Math.PI) : 0;
  const txt: React.CSSProperties = {gridArea: '1 / 1', fontFamily: 'Archivo', fontWeight: 900, fontSize: 36, letterSpacing: 1.5, color: C.card, whiteSpace: 'nowrap', lineHeight: '64px', display: 'flex', alignItems: 'center', gap: 10};
  return (
    <div style={{position: 'absolute', left: 70, top: 176, opacity: o, transform: `scale(${1 + pop * 0.06})`, transformOrigin: 'left center', display: 'flex', alignItems: 'center', gap: 16, background: C.ink, borderRadius: 999, padding: '0 30px 0 22px', height: 64, boxShadow: '0 8px 0 rgba(24,23,20,0.12)'}}>
      <span style={{width: 24, height: 24, borderRadius: 99, background: mix(prev[2], col, p), boxShadow: `0 0 0 ${6 * pop}px ${col}55`}} />
      <span style={{display: 'grid', overflow: 'hidden', height: 64}}>
        {p < 1 && <span style={{...txt, transform: `translateY(${-p * 64}px)`, opacity: 1 - p}}>{prev[1]}</span>}
        <span style={{...txt, transform: `translateY(${(1 - p) * 64}px)`}}>{label}</span>
      </span>
    </div>
  );
};

// ---------- the photos (real run, 1086 x 1448) ----------
const PW = 1086, PH = 1448;
// regions in source px
const FACE = {x: 300, y: 160, w: 580, h: 760};
const SPOTS = {face: [585, 560], glasses: [590, 555], smile: [580, 715], hair: [580, 290], skin: [470, 650], body: [540, 1200], pose: [300, 1250]} as const;
const Photo: React.FC<{src: 'before' | 'after'; w: number; children?: React.ReactNode; style?: React.CSSProperties; border?: string}> = ({src, w, children, style, border = C.ink}) => {
  const h = (w * PH) / PW;
  return (
    <div style={{position: 'relative', width: w, height: h, borderRadius: 18, overflow: 'hidden', border: `4px solid ${border}`, background: '#222', ...style}}>
      <Img src={staticFile(`w8/${src}.jpg`)} style={{position: 'absolute', left: 0, top: 0, width: w, height: h}} />
      {children}
    </div>
  );
};
// before -> after wipe (both are the same framing, so only the background moves)
const Wipe: React.FC<{w: number; p: number; children?: React.ReactNode}> = ({w, p, children}) => {
  const h = (w * PH) / PW;
  return (
    <div style={{position: 'relative', width: w, height: h, borderRadius: 18, overflow: 'hidden', border: `4px solid ${C.ink}`}}>
      <Img src={staticFile('w8/before.jpg')} style={{position: 'absolute', left: 0, top: 0, width: w, height: h}} />
      <div style={{position: 'absolute', inset: 0, clipPath: `inset(0 ${(1 - p) * 100}% 0 0)`}}>
        <Img src={staticFile('w8/after.jpg')} style={{position: 'absolute', left: 0, top: 0, width: w, height: h}} />
      </div>
      {p > 0 && p < 1 && (
        <div style={{position: 'absolute', top: 0, bottom: 0, left: p * w - 3, width: 6, background: C.card, boxShadow: '0 0 0 3px rgba(24,23,20,0.5)'}}>
          <div style={{position: 'absolute', top: h / 2 - 32, left: -29, width: 64, height: 64, borderRadius: 99, background: C.card, border: `4px solid ${C.ink}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Archivo', fontWeight: 900, fontSize: 30}}>⟷</div>
        </div>
      )}
      {children}
    </div>
  );
};
// dashed face box (detector look), drawn on
const FaceBox: React.FC<{w: number; p: number; color?: string; label?: string}> = ({w, p, color = C.mint, label}) => {
  const k = w / PW;
  const x = FACE.x * k, y = FACE.y * k, bw = FACE.w * k, bh = FACE.h * k;
  if (p <= 0) return null;
  const c = 34 * (w / 450);
  const corner = (cx: number, cy: number, sx: number, sy: number, i: number) => (
    <path key={i} d={`M ${cx} ${cy + sy * c} L ${cx} ${cy} L ${cx + sx * c} ${cy}`} stroke={color} strokeWidth={6} fill="none" strokeLinecap="round" />
  );
  return (
    <div style={{position: 'absolute', left: 0, top: 0, opacity: Math.min(1, p * 2)}}>
      <svg width={w} height={(w * PH) / PW} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', transform: `scale(${lerp(1.12, 1, p)})`, transformOrigin: `${x + bw / 2}px ${y + bh / 2}px`}}>
        {corner(x, y, 1, 1, 0)}{corner(x + bw, y, -1, 1, 1)}{corner(x, y + bh, 1, -1, 2)}{corner(x + bw, y + bh, -1, -1, 3)}
        <rect x={x} y={y} width={bw} height={bh} fill="none" stroke={color} strokeWidth={2.5} strokeDasharray="10 10" opacity={0.75} />
      </svg>
      {label && <span style={{position: 'absolute', left: x, top: y - 46, display: 'flex', alignItems: 'center', gap: 8, background: color, color: C.ink, fontFamily: 'Archivo', fontWeight: 900, fontSize: 24, letterSpacing: 1, padding: '4px 12px', borderRadius: 8, whiteSpace: 'nowrap'}}><Lock s={22} />{label}</span>}
    </div>
  );
};
// a call-out ring on a spot of the photo
const Ring: React.FC<{w: number; at: readonly [number, number]; p: number; d?: number; color?: string}> = ({w, at, p, d = 120, color = C.mint}) => {
  if (p <= 0) return null;
  const k = w / PW;
  return (
    <svg width={d} height={d} viewBox="0 0 52 52" style={{position: 'absolute', left: at[0] * k - d / 2, top: at[1] * k - d / 2, overflow: 'visible'}}>
      <circle cx={26} cy={26} r={22} fill="none" stroke={color} strokeWidth={3.4} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p} transform="rotate(-100 26 26)" strokeLinecap="round" />
    </svg>
  );
};

// the prompt (#11), as tested; segments for highlights
const PROMPT: [string, 'one' | 'stay' | 'out' | ''][] = [
  ['Edit the photo I\'ve attached. ', ''],
  ['The one change: swap the plain background for a sunlit café. ', 'one'],
  ['Keep the person exactly as they are: same face, features, expression, skin tone, hair, body shape and pose. Change only what I named and nothing else. ', 'stay'],
  ['If the change can\'t be made without altering the person, tell me instead of doing it.', 'out'],
];
const PromptText: React.FC<{f: number; hl: Partial<Record<'one' | 'stay' | 'out', number>>; dim?: Partial<Record<'one' | 'stay' | 'out' | '', boolean>>; size?: number}> = ({f, hl, dim = {}, size = 36}) => (
  <div style={{fontFamily: 'Newsreader', fontSize: size, lineHeight: 1.36, color: C.ink}}>
    {PROMPT.map(([t, k], i) => {
      const at = k ? hl[k] : undefined;
      const p = at === undefined ? 0 : r(f, at, at + 12, IO);
      const col = k === 'one' ? C.gold : k === 'out' ? C.mint : '#9FE3BF';
      return (
        <span key={i} style={{opacity: dim[k] ? 0.32 : 1, backgroundImage: `linear-gradient(${col}, ${col})`, backgroundRepeat: 'no-repeat', backgroundPosition: '0 88%', backgroundSize: `${p * 100}% 46%`, WebkitBoxDecorationBreak: 'clone', boxDecorationBreak: 'clone', fontWeight: k === 'out' && p > 0 ? 600 : 400} as React.CSSProperties}>{t}</span>
      );
    })}
  </div>
);
const REAL = 'real run · ChatGPT · 1 Dec 2026';
const REFUSAL1 = 'I can\'t make that change while keeping the person exactly as they are.';
const REFUSAL2a = 'The original portrait shows him standing, and making him sit at a table while holding a coffee cup would require ';
const REFUSAL2b = 'changing his pose and body position';
const REFUSAL3a = '. Since you explicitly asked me not to alter those, ';
const REFUSAL3b = 'I won\'t edit the photo.';
const ASK = 'The one change: make him sit at a café table by the window, holding a cup of coffee.';

// photo tiles for "redraws the whole picture" (illustration): tiles outside the locked face box scramble, then get grabbed
const TILE_C = 6, TILE_R = 8;
const Tiles: React.FC<{f: number; w: number; redraw: number; protect: number; grabs: number}> = ({f, w, redraw, protect, grabs}) => {
  const h = (w * PH) / PW, tw = w / TILE_C, th = h / TILE_R, k = w / PW;
  const lockP = r(f, protect, protect + 8, BACK);
  const tiles: React.ReactNode[] = [];
  for (let y = 0; y < TILE_R; y++) for (let x = 0; x < TILE_C; x++) {
    const cx = (x + 0.5) * tw / k, cy = (y + 0.5) * th / k;
    const inFace = cx > FACE.x && cx < FACE.x + FACE.w && cy > FACE.y && cy < FACE.y + FACE.h;
    const i = y * TILE_C + x;
    const d0 = redraw + Math.floor(random('t' + i) * 14);
    const flip = f < d0 ? 0 : Math.sin(r(f, d0, d0 + 8) * Math.PI);
    const settled = inFace && f >= protect; // the locked area stops changing
    const g0 = grabs + Math.floor(random('g' + i) * 10);
    const fly = inFace ? 0 : r(f, g0, g0 + 16, IN);
    const ang = random('a' + i) * Math.PI * 2;
    const jitter = settled ? 0 : f >= redraw && f < grabs ? 1 : 0;
    const hue = jitter ? Math.round((random('h' + i + Math.floor(f / 4)) - 0.5) * 60) : 0;
    const step = Math.floor(f / 5);
    const jx = jitter ? (random('x' + i + step) - 0.5) * 8 : 0, jy = jitter ? (random('y' + i + step) - 0.5) * 8 : 0;
    const per = 18 + Math.floor(random('p' + i) * 14), ph = Math.floor(random('q' + i) * per);
    const flip2 = jitter && f > d0 + 8 ? Math.max(0, Math.sin(((f + ph) % per) / per * Math.PI * 2)) ** 6 : 0;
    tiles.push(
      <div key={i} style={{position: 'absolute', left: x * tw, top: y * th, width: tw + 0.5, height: th + 0.5, overflow: 'hidden',
        transform: `translate(${Math.cos(ang) * fly * 900 + jx}px, ${Math.sin(ang) * fly * 900 - fly * 200 + jy}px) rotate(${fly * (random('r' + i) - 0.5) * 120}deg) scaleX(${1 - Math.max(flip, flip2) * 0.9})`,
        opacity: inFace ? 1 : 1 - r(f, g0 + 8, g0 + 16), filter: hue ? `hue-rotate(${hue}deg) saturate(${1.3})` : undefined}}>
        <Img src={staticFile('w8/before.jpg')} style={{position: 'absolute', left: -x * tw, top: -y * th, width: w, height: h}} />
        {jitter > 0 && !inFace && <div style={{position: 'absolute', inset: 0, border: '1px solid rgba(255,255,255,0.35)'}} />}
      </div>,
    );
  }
  return (
    <div style={{position: 'relative', width: w, height: h, borderRadius: 18, border: `4px solid ${C.ink}`, background: `repeating-linear-gradient(45deg, ${C.soft} 0 14px, ${C.paper} 14px 28px)`}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 14, overflow: f >= grabs ? 'visible' : 'hidden'}}>{tiles}</div>
      <FaceBox w={w} p={lockP} color={C.mint} label="PROTECTED" />
      {f >= grabs + 4 && <div style={{position: 'absolute', left: 16, bottom: 16, opacity: r(f, grabs + 4, grabs + 12)}}><Label text="UNPROTECTED = UP FOR GRABS" p={1} bg={C.red} size={20} /></div>}
    </div>
  );
};

// mint scan line sweeping a photo once (hook motion before the face boxes land)
const Scan: React.FC<{w: number; a: number; b: number; f: number}> = ({w, a, b, f}) => {
  if (f < a || f > b) return null;
  const h = (w * PH) / PW, y = r(f, a, b, IO) * h;
  return <div style={{position: 'absolute', left: 0, top: y - 90, width: w, height: 96, background: `linear-gradient(rgba(107,224,160,0), rgba(107,224,160,0.45))`, borderBottom: `4px solid ${C.mint}`}} />;
};
const frame0 = (f: number, q: Q, still: boolean) => {
  const W = 452;
  const faceP = still ? 0 : r(f, q.face - 4, q.face + 6, OUT);
  const bgP = still ? 0 : Math.sin(r(f, q.bg - 2, q.bg + 14) * Math.PI);
  return (
    <div style={{position: 'absolute', left: 60, right: 60, top: 420, display: 'flex', justifyContent: 'space-between'}}>
      <div style={{transform: 'rotate(-2deg)'}}>
        <Photo src="before" w={W}><FaceBox w={W} p={faceP} color={C.mint} />{!still && <Scan w={W} a={4} b={52} f={f} />}</Photo>
        <div style={{marginTop: 12}}><Label text="BEFORE · KITCHEN" p={1} bg={C.ink} /></div>
      </div>
      <div style={{transform: 'rotate(2deg)'}}>
        <Photo src="after" w={W} border={mix(C.ink, C.gold, bgP)}>
          <FaceBox w={W} p={faceP} color={C.mint} />
          {!still && <Scan w={W} a={8} b={56} f={f} />}
          <div style={{position: 'absolute', inset: 0, boxShadow: `inset 0 0 0 ${bgP * 14}px ${C.gold}`}} />
        </Photo>
        <div style={{marginTop: 12, display: 'flex', gap: 8}}><Label text="AFTER · NEW CAFÉ" p={1} bg={C.green} /></div>
      </div>
      <div style={{position: 'absolute', left: 480 - 78, top: 240, width: 156, height: 156, borderRadius: 99, background: C.ink, border: `6px solid ${C.paper}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', transform: `scale(${still ? 1 : 1 + 0.18 * Math.sin(r(f, q.face - 2, q.face + 10) * Math.PI)})`}}>
        <Lock s={46} color={C.mint} />
        <span style={{fontFamily: 'Archivo', fontWeight: 900, fontSize: 24, color: C.mint, marginTop: 4, letterSpacing: 1, lineHeight: 1.0, textAlign: 'center'}}>SAME<br />FACE</span>
      </div>
    </div>
  );
};
const Headline: React.FC = () => (
  <>
  <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920}}><Sequence from={-60} layout="none"><Squiggle shape="wave" x={0.065} y={0.183} length={690} amplitude={8} wavelength={46} weight={8} color={C.green} hold={99999} erase={false} /></Sequence></div>
  <div style={{position: 'absolute', left: 70, right: 60, top: 150}}>
    <div style={{fontFamily: 'Archivo', fontWeight: 900, fontSize: 96, lineHeight: 1.0, letterSpacing: -3, color: C.ink}}>
      Edit the photo.<br />
      <span style={{position: 'relative', display: 'inline-block'}}>
        Keep the face.
      </span>
    </div>
  </div>
  </>
);

export const W8: React.FC<{platform: 'ig' | 'tt'}> = ({platform}) => {
  const f = useCurrentFrame();
  const z = Z[platform];
  const q = (platform === 'ig' ? QIG : QTT) as Q;
  const T = q.total, L = q.L;
  const ig = platform === 'ig';
  const BACKAT = q.backAt;
  const s0on = f < q.s1In + 12 || f >= BACKAT;
  const headO = f < BACKAT ? 1 - r(f, q.headOut, q.headOut + 8) : r(f, BACKAT + 3, T - 3);
  const chipO = f < BACKAT ? r(f, q.s1In + 2, q.s1In + 10) : 1 - r(f, BACKAT, BACKAT + 8);
  const CHIP: [number, React.ReactNode, string][] = [
    [0, '1 CHANGE', C.gold], [q.s2In + 4, 'THE PROMPT', C.mint],
    [q.tags[0], <>LOCKED <span style={{display: 'inline-block', width: 34}}>{q.tags.filter((t) => f >= t).length}</span>/6</>, C.mint],
    [q.s4In + 4, 'REDRAWING…', C.red], [q.protect, 'FACE PROTECTED', C.mint],
    [q.s5In + 2, 'PLOT TWIST', C.gold], [q.s6In + 4, 'PROMPT #11', C.mint], [q.refused, 'REFUSED', C.red], [q.untouched, 'PHOTO UNTOUCHED', C.green],
    [q.s8In + 4, 'THE WAY OUT', C.gold], [q.s9In + 4, 'FACE: KEPT', C.green], [q.s10In + 4, 'FREE PROMPT', C.mint],
  ];
  // Sage poses follow the talk
  const POSES: [number, Pose][] = [
    [0, 's-think'], [q.face - 4, 's-point'], [q.s1In, 's-present'], [q.t1 - 3, 's-check'],
    [q.s2In, 's-finger'], [q.hlStay - 3, 's-point'], [q.s3In, 's-check'], [q.s4In, 's-sigh'], [q.protect - 3, 's-point'],
    [q.s5In, 's-shrug'], [q.s6In, 's-present'], [q.refused - 3, 's-shrug'], [L[7] - 3, 's-sigh'],
    [q.s8In, 's-finger'], [q.wayOut - 3, 's-point'], [q.s9In, 's-check'], [q.s10In, 's-present'], [BACKAT, 's-think'],
  ];

  // S6: typed ask
  const typed = Math.round(r(f, q.typeA, q.sent - 3, (t: number) => t) * ASK.length);
  const PWI = 470; // photo width inside cards
  return (
    <AbsoluteFill style={{background: C.paper, backgroundImage: `repeating-linear-gradient(0deg, transparent 0 63px, ${C.rule} 63px 65px)`, overflow: 'hidden'}}>
      <Fonts />
      <Audio src={staticFile(`w8v/mix_${platform}.wav`)} />

      <div style={{position: 'absolute', inset: 0, transform: camera(f, T, [
        [q.face - 6, q.bg - 2, 1.05, 540, 700],
        [q.t1 - 4, q.t3 + 14, 1.06, 420, 600],
        [q.hlStay - 4, q.s3In - 6, 1.05, 540, 640],
        [q.protect - 4, q.grabs + 2, 1.07, 360, 620],
        [q.refused - 2, L[7] + 10, 1.06, 640, 560],
        [q.wayOut - 4, q.guess + 8, 1.06, 540, 760],
        [q.tickFace - 6, q.s10In - 4, 1.05, 540, 640],
      ], [[q.face + 2, 6], [q.t1, 5], [q.grabs + 6, 12], [q.crazy, 9], [q.refused, 14], [q.untouched + 2, 7], [q.post, 6]])}}>

        {/* S0: frame 0, before / after, same face */}
        {s0on && (
          <div style={{position: 'absolute', inset: 0, opacity: f >= BACKAT ? r(f, BACKAT + 3, BACKAT + 10) : 1 - r(f, q.s1In, q.s1In + 10),
            transform: f >= BACKAT ? `scale(${lerp(1.12, 1, r(f, BACKAT + 3, T - 1, OUT))})` : `scale(${lerp(1, 1.06, r(f, q.s1In, q.s1In + 10))})`}}>
            {frame0(f, q, f >= BACKAT)}
          </div>
        )}

        {/* S1: same photo, kitchen -> café, same face / glasses / smile */}
        <Card f={f} inAt={q.s1In} outAt={q.s2In} inFx="zoom" outFx="whip" title="Same photo" tag={<Mono size={24}>{REAL}</Mono>}>
          {(() => {
            const wp = r(f, q.wipeA, q.wipeB, IO);
            const items: [string, number, readonly [number, number]][] = [['face', q.t1, SPOTS.face], ['glasses', q.t2, SPOTS.glasses], ['smile', q.t3, SPOTS.smile]];
            return (
              <div style={{display: 'flex', gap: 30}}>
                <Wipe w={PWI} p={wp}>
                  <div style={{position: 'absolute', left: 14, top: 14}}><Label text={wp < 0.5 ? 'KITCHEN' : 'CAFÉ'} p={1} bg={wp < 0.5 ? C.ink : C.green} /></div>
                  <div style={{opacity: 1 - r(f, q.t2 - 2, q.t2 + 4)}}><Ring w={PWI} at={SPOTS.face} d={330} p={r(f, q.t1 - 2, q.t1 + 10, IO)} color={C.mint} /></div>
                  <div style={{opacity: 1 - r(f, q.t3 - 2, q.t3 + 4)}}><Ring w={PWI} at={SPOTS.glasses} d={190} p={r(f, q.t2 - 2, q.t2 + 10, IO)} color={C.gold} /></div>
                  <Ring w={PWI} at={SPOTS.smile} d={130} p={r(f, q.t3 - 2, q.t3 + 10, IO)} color={C.mint} />
                </Wipe>
                <div style={{display: 'flex', flexDirection: 'column', gap: 26, paddingTop: 30}}>
                  <div style={{opacity: r(f, q.s1In + 6, q.s1In + 14)}}>
                    <Mono size={24}>BACKGROUND</Mono>
                    <div style={{fontFamily: 'Archivo', fontWeight: 900, fontSize: 40, marginTop: 4}}>kitchen <span style={{opacity: r(f, q.wipeA, q.wipeA + 8)}}>→ <span style={{color: C.green}}>café</span></span></div>
                  </div>
                  <div style={{height: 3, background: C.line, width: 280}} />
                  {items.map(([t, a], i) => (
                    <div key={i} style={{display: 'flex', alignItems: 'center', gap: 12, opacity: lerp(0.25, 1, r(f, a - 3, a + 4)) * r(f, q.s1In + 10 + i * 3, q.s1In + 18 + i * 3)}}>
                      <span style={{width: 48, height: 48, borderRadius: 10, border: `3px solid ${f >= a ? C.green : C.line}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Tick d={r(f, a, a + 8)} s={40} color={C.green} /></span>
                      <span style={{fontFamily: 'Archivo', fontWeight: 800, fontSize: 44}}>same {t}{f < a ? '?' : ''}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })()}
        </Card>

        {/* S2: the prompt: name the one change, list what stays */}
        <Card f={f} inAt={q.s2In} outAt={q.s3In} inFx="whip" outFx="page" title="The prompt" tag={<Label text="PROMPT #11" p={1} bg={C.green} />}>
          <PromptText f={f} hl={{one: q.hlOne, stay: q.hlStay}} dim={{'': true, out: true}} size={46} />
          <div style={{position: 'absolute', left: 0, bottom: 10, display: 'flex', gap: 12}}>
            <Label text="① THE ONE CHANGE" p={r(f, q.hlOne - 2, q.hlOne + 6)} bg={C.gold} fg={C.ink} />
            <Label text="② WHAT STAYS" p={r(f, q.hlStay - 2, q.hlStay + 6)} bg={C.green} />
          </div>
        </Card>

        {/* S3: six things locked, one per word */}
        <Card f={f} inAt={q.s3In} outAt={q.s4In} inFx="page" outFx="crash" crashAt={[300, 640]} title="Locked" tag={
          <span style={{display: 'flex', alignItems: 'center', gap: 10}}><Lock s={34} /><span style={{fontFamily: 'Archivo', fontWeight: 900, fontSize: 44, width: 30, textAlign: 'center'}}>
            {(() => { const n = q.tags.filter((t) => f >= t).length; return n === 0 ? 0 : <Sequence from={q.tags[n - 1]} layout="none"><RollingNumber from={n - 1} to={n} duration={0.25} fontSize={44} fontFamily="Archivo" fontWeight={900} color={C.ink} inline /></Sequence>; })()}
          </span><Mono size={26}>/ 6</Mono></span>}>
          {(() => {
            const TAGS: [string, readonly [number, number]][] = [['face', SPOTS.face], ['expression', SPOTS.smile], ['skin tone', SPOTS.skin], ['hair', SPOTS.hair], ['body', SPOTS.body], ['pose', [360, 1150] as const]];
            return (
              <div style={{display: 'flex', gap: 30}}>
                <Photo src="after" w={PWI}>
                  {TAGS.map(([t, at], i) => <div key={i} style={{opacity: i < 5 ? 1 - r(f, q.tags[i + 1] - 2, q.tags[i + 1] + 3) : 1}}><Ring w={PWI} at={at} d={i === 0 ? 330 : 150} p={r(f, q.tags[i] - 2, q.tags[i] + 8, IO)} color={C.mint} /></div>)}
                </Photo>
                <div style={{display: 'flex', flexDirection: 'column', gap: 14, paddingTop: 6}}>
                  {TAGS.map(([t], i) => {
                    const a = q.tags[i], p = r(f, a - 2, a + 7, BACK);
                    return (
                      <span key={i} style={{display: 'flex', alignItems: 'center', gap: 12, fontFamily: 'Archivo', fontWeight: 900, fontSize: 40, padding: '8px 20px', borderRadius: 999, border: `4px solid ${C.ink}`,
                        background: f >= a ? C.mint : C.card, opacity: Math.min(1, p * 2), transform: `scale(${lerp(1.4, 1, p)}) rotate(${(i % 2 ? 1 : -1) * (1 - p) * 8}deg)`, transformOrigin: 'left center', width: 'fit-content'}}>
                        <Lock s={28} />{t}
                      </span>
                    );
                  })}
                </div>
              </div>
            );
          })()}
        </Card>

        {/* S4: image tools redraw everything; only what you protect stays (illustration) */}
        <Card f={f} inAt={q.s4In} outAt={q.s5In} inFx="zoom" outFx="fly" title="How image tools edit" tag={<Mono size={24}>illustration</Mono>}>
          <div style={{display: 'flex', gap: 30}}>
            <Tiles f={f} w={PWI} redraw={q.redraw} protect={q.protect} grabs={q.grabs} />
            <div style={{display: 'flex', flexDirection: 'column', gap: 24, paddingTop: 40, width: 290}}>
              <div style={{opacity: r(f, q.redraw - 2, q.redraw + 6)}}>
                <Mono size={24}>EVERY EDIT</Mono>
                <div style={{fontFamily: 'Archivo', fontWeight: 900, fontSize: 46, lineHeight: 1.05, marginTop: 6}}>redraws the <span style={{color: C.red}}>whole</span> picture</div>
              </div>
              <div style={{opacity: r(f, q.protect - 2, q.protect + 6)}}>
                <Mono size={24}>WHAT YOU NAME</Mono>
                <div style={{fontFamily: 'Archivo', fontWeight: 900, fontSize: 46, lineHeight: 1.05, marginTop: 6, color: C.green}}>stays locked</div>
              </div>
            </div>
          </div>
        </Card>

        {/* S5: rehook */}
        {f >= q.s5In && f < q.s6In + 10 && (() => {
          const p = r(f, q.s5In, q.s5In + 8, BACK), o = 1 - r(f, q.s6In, q.s6In + 8);
          return (
            <div style={{position: 'absolute', left: 70, right: 70, top: 300, height: 760, opacity: Math.min(1, p * 2) * o, transform: `rotate(${(1 - p) * -6 - 1.5}deg) scale(${lerp(0.6, 1, p) * (1 + r(f, q.s6In, q.s6In + 8, IN) * 0.6)})`}}>
              <div style={{position: 'absolute', inset: 0, background: C.ink, borderRadius: 30, padding: '70px 60px', boxShadow: '0 14px 0 rgba(24,23,20,0.15)'}}>
                <div style={{fontFamily: 'Archivo', fontWeight: 900, fontSize: 120, letterSpacing: -2, color: C.mint, lineHeight: 1}}>But</div>
                <div style={{fontFamily: 'Newsreader', fontStyle: 'italic', fontSize: 150, lineHeight: 0.98, color: C.card, marginTop: 30}}>the craziest<br />part?</div>
                <div style={{position: 'absolute', left: 60, bottom: 70, display: 'flex', gap: 14, opacity: r(f, q.crazy + 4, q.crazy + 12)}}><Label text="SAME PROMPT" p={1} bg={C.mint} fg={C.ink} size={28} /><Label text="A BIGGER ASK" p={r(f, q.crazy + 10, q.crazy + 18)} bg={C.gold} fg={C.ink} size={28} /></div>
              </div>
              <div style={{position: 'absolute', left: -70, top: -300, width: 1080, height: 1920}}><Sequence from={q.crazy} layout="none"><Squiggle shape="wave" x={0.12} y={0.475} length={560} amplitude={11} wavelength={52} weight={10} color={C.gold} hold={999} erase={false} /></Sequence></div>
            </div>
          );
        })()}

        {/* S6-S7: the refusal (verbatim) */}
        <Card f={f} inAt={q.s6In} outAt={q.s8In} inFx="push" outFx="whip" title="I asked for more" tag={<span style={{opacity: 1 - r(f, q.refused - 4, q.refused)}}><Mono size={24}>{REAL}</Mono></span>}>
          {(() => {
            const rp = r(f, q.refused - 2, q.refused + 8);
            const p2 = r(f, L[7] - 2, L[7] + 8), p3 = r(f, q.untouched - 6, q.untouched + 4);
            const hlp = r(f, q.hlPose, q.hlPose + 12, IO), hlu = r(f, q.untouched, q.untouched + 12, IO);
            const hls = (p: number, col: string): React.CSSProperties => ({backgroundImage: `linear-gradient(${col}66, ${col}66)`, backgroundRepeat: 'no-repeat', backgroundPosition: '0 50%', backgroundSize: `${p * 100}% 100%`, fontWeight: 700, color: '#FFFFFF', borderRadius: 4, WebkitBoxDecorationBreak: 'clone', boxDecorationBreak: 'clone'} as React.CSSProperties);
            const shift = r(f, q.untouched - 12, q.untouched + 2, IO) * 190;
            const flash = Math.sin(r(f, q.refused - 2, q.refused + 16) * Math.PI);
            const up = r(f, q.untouched - 2, q.untouched + 10, OUT);
            return (
              <div style={{position: 'relative', height: '100%'}}>
                <div style={{position: 'absolute', inset: 0, background: '#0E0E0E', borderRadius: 20, overflow: 'hidden', padding: '24px 26px', boxShadow: `inset 0 0 ${60 * flash}px ${30 * flash}px rgba(217,83,74,0.55)`}}>
                  <div style={{transform: `translateY(${-shift}px)`}}>
                    <div style={{display: 'flex', justifyContent: 'flex-end'}}>
                      <span style={{position: 'relative', background: C.blue, color: '#F2F2F2', borderRadius: 26, padding: '14px 24px', fontFamily: 'Archivo', fontSize: 33, lineHeight: 1.3, maxWidth: 720}}>
                        <span style={{opacity: 0.55}}>[prompt #11] … </span>{ASK.slice(0, typed)}<span style={{opacity: 0}}>{ASK.slice(typed)}</span>
                        {f >= q.typeA && f < q.sent && <Caret color="#F2F2F2" width={3} height={34} blink={false} marginLeft={2} />}
                        {f >= q.sent && f < q.sent + 14 && <span style={{position: 'absolute', right: -60, top: -60, width: 160, height: 160}}><Sequence from={q.sent} layout="none"><TrimBurst x={0.5} y={0.5} count={8} innerRadius={50} reach={20} strokeLength={16} weight={5} color={C.mint} seed={6} /></Sequence></span>}
                      </span>
                    </div>
                    {f >= q.sent + 4 && f < q.refused - 2 && (
                      <div style={{display: 'flex', gap: 10, marginTop: 30}}>{[0, 1, 2].map((k) => <span key={k} style={{width: 16, height: 16, borderRadius: 99, background: '#D9D9D9', opacity: 0.35 + 0.65 * Math.max(0, Math.sin((f - q.sent) * 0.35 - k * 0.9))}} />)}</div>
                    )}
                    <div style={{fontFamily: 'Archivo', fontSize: 37, lineHeight: 1.36, color: '#D9D9D9', marginTop: 28}}>
                      <span style={{opacity: rp, ...hls(r(f, q.refused + 2, q.refused + 14, IO), C.red)}}>{REFUSAL1}</span>{' '}
                      <span style={{opacity: p2}}>{REFUSAL2a}<span style={hls(hlp, '#F2B632')}>{REFUSAL2b}</span></span>
                      <span style={{opacity: p3}}>{REFUSAL3a}<span style={hls(hlu, '#6BE0A0')}>{REFUSAL3b}</span></span>
                    </div>
                  </div>
                </div>
                {f >= q.refused - 2 && <div style={{position: 'absolute', right: -6, top: -100, zIndex: 8}}><Stamp text="REFUSED" p={r(f, q.refused - 2, q.refused + 6, BACK)} color={C.red} rot={-5} size={54} /></div>}
                {f >= q.untouched - 2 && (
                  <div style={{position: 'absolute', right: 22, bottom: 18, width: 300, height: 190, borderRadius: 16, overflow: 'hidden', border: `4px solid ${C.card}`, opacity: Math.min(1, up * 2), transform: `rotate(3deg) translateY(${(1 - up) * 80}px)`}}>
                    <Img src={staticFile('w8/before.jpg')} style={{position: 'absolute', left: 0, top: -70, width: 300}} />
                    <div style={{position: 'absolute', left: 0, right: 0, bottom: 14, display: 'flex', justifyContent: 'center'}}><Stamp text="UNTOUCHED" p={r(f, q.untouched + 2, q.untouched + 9, BACK)} color={C.green} rot={-6} size={32} /></div>
                  </div>
                )}
              </div>
            );
          })()}
        </Card>

        {/* S8: the last line is the way out */}
        <Card f={f} inAt={q.s8In} outAt={q.s9In} inFx="whip" outFx="shrink" title="The last line" tag={<Label text="PROMPT #11" p={1} bg={C.green} />}>
          <PromptText f={f} hl={{out: q.lastLine}} dim={{'': true, one: true, stay: true}} size={42} />
          {(() => {
            const p = r(f, q.wayOut - 2, q.wayOut + 8, BACK);
            const sp = r(f, q.guess - 4, q.guess + 8, IO);
            return (
              <div style={{position: 'absolute', left: 0, right: 0, bottom: 8, display: 'flex', alignItems: 'center', gap: 22}}>
                <span style={{display: 'flex', alignItems: 'center', gap: 14, padding: '14px 26px', borderRadius: 999, background: C.mint, border: `4px solid ${C.ink}`, fontFamily: 'Archivo', fontWeight: 900, fontSize: 42, opacity: Math.min(1, p * 2), transform: `scale(${lerp(1.5, 1, p)})`}}>
                  <svg width={40} height={40} viewBox="0 0 24 24" fill="none" stroke={C.ink} strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round"><path d="M4 21V4h9v17" /><path d="M13 12h7m-3-3 3 3-3 3" /></svg>
                  a way out
                </span>
                <span style={{position: 'relative', fontFamily: 'Archivo', fontWeight: 900, fontSize: 42, opacity: r(f, q.strike - 4, q.strike + 4)}}>
                  <span style={{color: C.muted}}>guessing</span>
                  <span style={{position: 'absolute', left: -4, top: '52%', height: 6, width: `${sp * 104}%`, background: C.red, borderRadius: 3}} />
                </span>
                <span style={{fontFamily: 'Archivo', fontWeight: 900, fontSize: 42, color: C.green, opacity: r(f, q.guess + 2, q.guess + 10)}}>→ tells you</span>
              </div>
            );
          })()}
        </Card>

        {/* S9: the answer: the edit + your face */}
        <Card f={f} inAt={q.s9In} outAt={q.s10In} inFx="pull" outFx="whip" title="What you get" tag={<Mono size={24}>{REAL}</Mono>}>
          <div style={{display: 'flex', gap: 30}}>
            <Photo src="after" w={PWI}>
              <div style={{position: 'absolute', inset: 0, boxShadow: `inset 0 0 0 ${Math.sin(r(f, q.tickEdit - 2, q.tickEdit + 14) * Math.PI) * 16}px ${C.gold}`}} />
              <FaceBox w={PWI} p={r(f, q.tickFace - 4, q.tickFace + 6)} color={C.mint} label="YOUR FACE" />
            </Photo>
            <div style={{display: 'flex', flexDirection: 'column', gap: 30, paddingTop: 60}}>
              {[['the edit\nyou asked for', q.tickEdit], ['your face,\nkept', q.tickFace]].map(([t, a], i) => (
                <div key={i} style={{display: 'flex', alignItems: 'flex-start', gap: 12, opacity: r(f, (a as number) - 3, (a as number) + 4), width: 300}}>
                  <span style={{flex: 'none'}}><Tick d={r(f, a as number, (a as number) + 8)} s={54} color={C.green} /></span>
                  <span style={{fontFamily: 'Archivo', fontWeight: 900, fontSize: 40, lineHeight: 1.08, whiteSpace: 'pre-line'}}>{t as string}</span>
                </div>
              ))}
            </div>
          </div>
        </Card>

        {/* S10: comment -> DM with the prompt */}
        <Card f={f} inAt={q.s10In} outAt={BACKAT} inFx="whip" outFx="shrink" title={ig ? 'Comment PROMPT' : 'DM me PROMPT'} tag={<Mono size={24}>{ig ? 'on this Reel' : 'on TikTok'}</Mono>}>
          {(() => {
            const KW = 'PROMPT';
            const ty = Math.max(0, Math.min(KW.length, Math.floor((f - q.kw + 6) / 2)));
            const posted = r(f, q.post, q.post + 6);
            const dm = r(f, q.dm, q.dm + 10);
            return (
              <>
                <div style={{display: 'flex', alignItems: 'center', gap: 18, padding: '14px 22px', borderRadius: 18, background: C.ink, color: C.card, marginBottom: 22, opacity: r(f, q.exact - 4, q.exact + 4), transform: `translateY(${(1 - r(f, q.exact - 4, q.exact + 10, BACK)) * -40}px) rotate(${(1 - r(f, q.exact - 4, q.exact + 10)) * -3}deg)`}}>
                  <Lock s={40} color={C.mint} />
                  <div>
                    <div style={{fontFamily: 'Plex', fontSize: 22, letterSpacing: 2, color: C.mint}}>PROMPT #11 · THE EXACT ONE</div>
                    <div style={{fontFamily: 'Archivo', fontWeight: 800, fontSize: 36, marginTop: 2}}>Edit a photo without changing the face</div>
                  </div>
                </div>
                <div style={{display: 'flex', alignItems: 'center', gap: 14, marginTop: 6, opacity: r(f, q.s10In + 4, q.s10In + 12)}}>
                  <span style={{width: 60, height: 60, borderRadius: 99, background: C.soft, border: `3px solid ${C.ink}`, flex: 'none'}} />
                  <div style={{flex: 1, display: 'flex', alignItems: 'center', border: `4px solid ${C.ink}`, borderRadius: 999, padding: '12px 24px', height: 80, background: C.card}}>
                    {ty === 0 ? <Mono size={30}>{ig ? 'Add a comment…' : 'Message…'}</Mono> : <span style={{fontFamily: 'Archivo', fontWeight: 900, fontSize: 44, letterSpacing: 2}}>{KW.slice(0, ty)}</span>}
                    {f >= q.kw - 12 && posted < 1 && <Caret color={C.ink} width={4} height={42} blink={ty === 0} marginLeft={4} />}
                  </div>
                  <span style={{position: 'relative', fontFamily: 'Archivo', fontWeight: 900, fontSize: 36, padding: '14px 24px', borderRadius: 999, border: `4px solid ${C.ink}`, background: mix(C.card, C.mint, posted)}}>
                    {ig ? 'Post' : 'Send'}
                    {f >= q.post && <span style={{position: 'absolute', left: -60, top: -60, right: -60, bottom: -60}}><Sequence from={q.post} layout="none"><TrimBurst x={0.5} y={0.5} count={8} innerRadius={64} reach={18} strokeLength={16} weight={5} color={C.green} seed={9} /></Sequence></span>}
                  </span>
                </div>
                <div style={{position: 'relative', marginTop: 26, display: 'flex', alignItems: 'flex-start', gap: 16, opacity: f < q.dm ? 0.32 * r(f, q.exact + 4, q.exact + 14) : lerp(0.32, 1, Math.min(1, dm * 2.5)), transform: `translateY(${(1 - r(f, q.exact + 4, q.exact + 16)) * 50 - Math.sin(dm * Math.PI) * 10}px)`, filter: f < q.dm ? 'grayscale(1)' : undefined}}>
                  <span style={{width: 60, height: 60, borderRadius: 99, background: C.ink, color: C.mint, fontFamily: 'Archivo', fontWeight: 900, fontSize: 26, display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none'}}>EM</span>
                  <div style={{background: C.soft, border: `3px solid ${C.ink}`, borderRadius: 26, padding: '20px 24px', maxWidth: 720}}>
                    <Mono size={24}>{f < q.dm ? 'lands in your DMs' : '@theexactmethod · DM'}</Mono>
                    <div style={{fontFamily: 'Archivo', fontWeight: 800, fontSize: 40, marginTop: 6}}>Here's the exact prompt.</div>
                    <div style={{marginTop: 14, background: C.card, border: `3px solid ${C.line}`, borderRadius: 16, padding: '12px 16px', height: 150, overflow: 'hidden', position: 'relative'}}>
                      <PromptText f={f} hl={{}} size={26} />
                      <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 70, background: `linear-gradient(transparent, ${C.card})`}} />
                    </div>
                  </div>
                </div>
              </>
            );
          })()}
        </Card>
      </div>

      {chipO > 0 && <Chip f={f} ev={CHIP} o={chipO} />}
      {headO > 0 && <div style={{opacity: headO}}><Headline /></div>}
      <Sage f={f} poses={POSES} mouth={(platform === 'ig' ? MIG : MTT) as number[]} T={T} />
      <Caption f={f} z={z} endAt={q.end} />
    </AbsoluteFill>
  );
};

export const W8Cover: React.FC = () => (
  <AbsoluteFill style={{background: C.paper, backgroundImage: `repeating-linear-gradient(0deg, transparent 0 63px, ${C.rule} 63px 65px)`}}>
    <Fonts />
    <Headline />
    <div style={{position: 'absolute', inset: 0}}>{frame0(0, QIG as Q, true)}</div>
    <div style={{position: 'absolute', left: 70, top: 1230, display: 'flex', gap: 14}}><Label text="REAL RUN · 1 DEC" p={1} bg={C.ink} size={30} /><Label text="ONE PROMPT" p={1} bg={C.green} size={30} /></div>
  </AbsoluteFill>
);
