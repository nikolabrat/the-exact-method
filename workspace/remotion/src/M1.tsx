// M-1 · "Claude just killed ManyChat" (BOT → Your Own Comment-to-DM Bot: How It Works)
// Direct copy of @skillwars.ai "Claude killed the $1B Jarvis" (1.26M, 369x): two characters at the bottom (Sage = Claude side,
// Brick = the doubter), one prop on the stage per beat, close-ups on the doubter's questions, step 1-2-3, price beat, CTA.
// Our style: paper, ink cards, mint/red, Archivo + Newsreader. Facts: manychat new plans since 2 Mar 2026 (Free 25 active
// contacts/mo, Pro $39/mo monthly); our bot = Cloudflare Workers free plan, first DM ~20 s in our tests, 11 breakages (how-it-works.md).
import React from 'react';
import {AbsoluteFill, Audio, Easing, Img, interpolate, Sequence, staticFile, useCurrentFrame, random} from 'remotion';
import {RollingNumber} from './components/remocn/rolling-number';
import {ScribbleCircle} from './components/remocn/scribble-circle';
import TIG from './m1timing_ig.json';
import TTT from './m1timing_tt.json';
import MIG from './m1mouth_ig.json';
import MTT from './m1mouth_tt.json';
import EIG from './m1events_ig.json';
import ETT from './m1events_tt.json';

const C = {paper: '#E9E5DA', rule: '#D7D1C3', card: '#FCFBF7', ink: '#181714', mint: '#6BE0A0', gold: '#F2B632', red: '#D9534A', muted: '#7A7468', green: '#2F7A52', line: '#DCD7CB', soft: '#F1EEE4', term: '#1C1B19', termBar: '#2B2926', orange: '#D97757', blue: '#8FB8E8'};
const OUT = Easing.bezier(0.42, 0, 0.18, 1);
const IO = Easing.bezier(0.65, 0, 0.35, 1);
const BACK = Easing.out(Easing.back(1.7));
const r = (f: number, a: number, b: number, e = OUT) => interpolate(f, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: e});
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const BAND = {top: 1028, bottom: 1124};

type W = {w: string; s: number; e: number};
type Line = {id: string; spk: 'S' | 'B'; start: number; end: number; words: W[]};
type T = {lines: Line[]; end: number; total: number};
type EV = typeof EIG;
const prep = (t: T, E: EV) => {
  const CH: {words: W[]; from: number}[] = [];
  t.lines.forEach((l) => {
    let cur: W[] = [];
    l.words.forEach((w, i) => {
      cur.push(w);
      if (cur.length === 3 || /[.,:?]$/.test(w.w) || i === l.words.length - 1) { CH.push({words: cur, from: cur[0].s - 1}); cur = []; }
    });
  });
  CH[0].from = 0;
  return {TOTAL: t.total, CH, E, lines: t.lines};
};
const Q = {ig: prep(TIG as T, EIG), tt: prep(TTT as T, ETT as any)};
type QT = ReturnType<typeof prep>;
export const M1_TOTAL = {ig: Q.ig.TOTAL, tt: Q.tt.TOTAL};

const Fonts: React.FC = () => (
  <style>{`
@font-face{font-family:Archivo;src:url(${staticFile('archivo-variable.woff2')}) format('woff2');font-weight:100 900;font-stretch:62% 125%}
@font-face{font-family:Newsreader;src:url(${staticFile('newsreader-variable.woff2')}) format('woff2');font-weight:200 800;font-style:normal italic}
@font-face{font-family:Plex;src:url(${staticFile('plex-mono-500.woff2')}) format('woff2');font-weight:500}
`}</style>
);

// ---------- captions: max 3 words, own band, instant swap ----------
const Caption: React.FC<{f: number; q: QT}> = ({f, q}) => {
  if (f >= q.E.LS) return <CapChunk c={q.CH[0]} f={-1} />;
  let ci = 0;
  q.CH.forEach((c, i) => { if (f >= c.from) ci = i; });
  return <CapChunk c={q.CH[ci]} f={f} />;
};
const CapChunk: React.FC<{c: {words: W[]}; f: number}> = ({c, f}) => (
  <div style={{position: 'absolute', left: 0, width: 1080, top: BAND.top + 10, height: 76, display: 'flex', justifyContent: 'center', alignItems: 'center', columnGap: 16, whiteSpace: 'nowrap'}}>
    {c.words.map((w, i) => {
      const nx = i < c.words.length - 1 ? c.words[i + 1].s : 1e9;
      const on = f >= w.s - 1 && f < nx - 1;
      return (
        <span key={i} style={{position: 'relative', fontFamily: 'Archivo', fontWeight: 900, fontSize: 62, lineHeight: 1.12, letterSpacing: -1.5, color: C.ink, padding: '0 8px', margin: '0 -8px'}}>
          <span style={{position: 'absolute', inset: 0, borderRadius: 10, background: C.mint, opacity: on ? 1 : 0}} />
          <span style={{position: 'relative'}}>{w.w}</span>
        </span>
      );
    })}
  </div>
);

// ---------- headline (the hook, on screen the whole time) + chip ----------
const Headline: React.FC = () => (
  <div style={{position: 'absolute', left: 0, top: 196, width: 1080, textAlign: 'center', color: C.ink}}>
    <div style={{fontFamily: 'Archivo', fontWeight: 900, fontSize: 86, letterSpacing: -2.6, lineHeight: 1}}>Claude just killed</div>
    <div style={{fontFamily: 'Newsreader', fontStyle: 'italic', fontWeight: 700, fontSize: 124, letterSpacing: -2, lineHeight: 1.02, color: C.red}}>ManyChat</div>
  </div>
);
const Chip: React.FC<{f: number; ev: [number, string, string][]}> = ({f, ev}) => {
  let i = 0;
  ev.forEach(([t], k) => { if (f >= t) i = k; });
  const [t, label, col] = ev[i];
  const p = i === 0 ? 1 : r(f, t, t + 7, IO);
  const prev = i > 0 ? ev[i - 1] : ev[0];
  const pop = i > 0 ? Math.sin(r(f, t, t + 10) * Math.PI) : 0;
  const txt: React.CSSProperties = {gridArea: '1 / 1', fontFamily: 'Archivo', fontWeight: 900, fontSize: 32, letterSpacing: 1.2, color: C.card, whiteSpace: 'nowrap', lineHeight: '56px'};
  return (
    <div style={{position: 'absolute', left: '50%', top: 112, transform: `translateX(-50%) scale(${1 + pop * 0.06})`, display: 'flex', alignItems: 'center', gap: 14, background: C.ink, borderRadius: 999, padding: '0 28px 0 20px', height: 56}}>
      <span style={{width: 20, height: 20, borderRadius: 99, background: col}} />
      <span style={{display: 'grid', overflow: 'hidden', height: 56}}>
        {p < 1 && <span style={{...txt, transform: `translateY(${-p * 56}px)`, opacity: 1 - p}}>{prev[1]}</span>}
        <span style={{...txt, transform: `translateY(${(1 - p) * 56}px)`}}>{label}</span>
      </span>
    </div>
  );
};

// ---------- characters ----------
type SPose = 'sage' | 's-check' | 's-finger' | 's-sigh' | 's-think';
const SMOUTH: Record<SPose, number> = {sage: 162.5, 's-check': 169.0, 's-finger': 205.5, 's-sigh': 195.0, 's-think': 156.5};
const pick = <P,>(f: number, list: [number, P][]) => { let i = 0; list.forEach(([t], k) => { if (f >= t) i = k; }); return {i, t: list[i][0], p: list[i][1]}; };
const Sage: React.FC<{f: number; poses: [number, SPose][]; mouth: number[]; T: number; out: number}> = ({f, poses, mouth, T, out}) => {
  const {i, t, p} = pick(f, poses);
  const d = f - t;
  const pop = i > 0 && d < 6 ? 0.035 * (1 - d / 6) : 0;
  const breathe = Math.sin((2 * Math.PI * f * 4) / T);
  const k = 0.8, H = 1121 * k, ax = 262, top = 1168;
  const lv = f >= T - 3 ? 0 : mouth[f] ?? 0;
  const src = lv === 0 ? `sage/${p}.png` : lv === 1 ? `sage/${p}-mid.png` : `sage/${p}-open.png`;
  return (
    <div style={{position: 'absolute', left: ax - SMOUTH[p] * k, opacity: out > 0 ? 0 : 1, top: top + breathe * 2.5, width: 600, height: H, transformOrigin: `${SMOUTH[p] * k}px ${H * 0.45}px`, transform: `scale(${1 + pop + breathe * 0.004})`}}>
      <Img src={staticFile(src)} style={{position: 'absolute', left: 0, top: 0, height: H}} />
    </div>
  );
};
// Brick: transparent PNGs in brick/png (cut from the JPGs, same 848x1264 canvas). Talking frames per pose when they exist.
const BAV: Record<string, [string, string]> = {brick: ['brick-mid', 'brick-mid'], 'b-shock': ['b-shock', 'b-shock']};
const Brick: React.FC<{f: number; poses: [number, string][]; mouth: number[]; T: number; close: number; talkPose?: string}> = ({f, poses, mouth, T, close}) => {
  const {i, t, p} = pick(f, poses);
  const d = f - t;
  const pop = i > 0 && d < 6 ? 0.03 * (1 - d / 6) : 0;
  const breathe = Math.sin((2 * Math.PI * f * 4) / T + 1.3);
  const lv = f >= T - 3 ? 0 : mouth[f] ?? 0;
  // a talking line in a pose without talking frames falls back to the standing pose
  const pose = lv > 0 && !BAV[p] ? 'brick' : p;
  const src = `brick/png/${lv === 0 ? pose : (BAV[pose] ?? BAV.brick)[lv === 1 ? 0 : 1]}.png`;
  const c = close > 0;
  const H = c ? 2350 : 1010, Wd = (H * 848) / 1264; // wide / close-up height of the 848x1264 canvas
  const cx = c ? 540 : 812, top = c ? 1060 : 1112;
  const punch = c ? close : 1;
  return (
    <div style={{position: 'absolute', left: cx - Wd / 2, top: top + breathe * 2.5, width: Wd, height: H, transformOrigin: '50% 12%', transform: `scale(${punch * (1 + (c ? 0 : pop)) + breathe * 0.004})`}}>
      <Img src={staticFile(src)} style={{position: 'absolute', left: 0, top: 0, width: Wd, height: H}} />
    </div>
  );
};

// ---------- small props ----------
const Pill: React.FC<{x: number; y: number; children: React.ReactNode; s?: number; o?: number; bg?: string; fg?: string; rot?: number; fs?: number}> = ({x, y, children, s = 1, o = 1, bg = C.ink, fg = C.card, rot = 0, fs = 40}) => (
  <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) rotate(${rot}deg) scale(${s})`, opacity: o, background: bg, color: fg, fontFamily: 'Archivo', fontWeight: 900, fontSize: fs, padding: '10px 26px', borderRadius: 12, whiteSpace: 'nowrap', border: `3px solid ${C.ink}`}}>{children}</div>
);
const Stamp: React.FC<{x: number; y: number; text: React.ReactNode; at: number; f: number; rot?: number; bg?: string; fg?: string; fs?: number}> = ({x, y, text, at, f, rot = -8, bg = C.green, fg = C.card, fs = 40}) => {
  if (f < at) return null;
  const p = r(f, at, at + 8, BACK);
  return <Pill x={x} y={y} s={lerp(1.8, 1, p)} o={r(f, at, at + 3)} bg={bg} fg={fg} rot={rot} fs={fs}>{text}</Pill>;
};
const Card: React.FC<{x: number; y: number; w: number; h?: number; s?: number; o?: number; rot?: number; bg?: string; children?: React.ReactNode; origin?: string}> = ({x, y, w, h, s = 1, o = 1, rot = 0, bg = C.card, children, origin = '50% 50%'}) => (
  <div style={{position: 'absolute', left: x - w / 2, top: y, width: w, height: h, opacity: o, transform: `rotate(${rot}deg) scale(${s})`, transformOrigin: origin, background: bg, border: `4px solid ${C.ink}`, borderRadius: 18, boxShadow: `8px 8px 0 ${C.ink}`, fontFamily: 'Archivo', fontWeight: 900, color: C.ink}}>{children}</div>
);
const shakeAt = (f: number, ats: number[], amp = 5) => ats.reduce((a, t) => a + Math.sin(r(f, t, t + 9) * Math.PI * 3) * amp * (1 - r(f, t, t + 9)) * (f >= t ? 1 : 0), 0);
const Claude: React.FC<{x: number; y: number; d: number; s?: number; spin?: number}> = ({x, y, d, s = 1, spin = 0}) => (
  <div style={{position: 'absolute', left: x - d / 2, top: y - d / 2, width: d, height: d, borderRadius: 99, background: C.orange, border: `4px solid ${C.ink}`, boxShadow: `6px 6px 0 ${C.ink}`, transform: `scale(${s})`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
    <span style={{fontSize: d * 0.62, color: C.card, lineHeight: 1, transform: `rotate(${spin}deg)`, fontFamily: 'Archivo'}}>{'✻'}</span>
  </div>
);
// comic rays behind the close-up bubble (fills the stage, slow turn)
const Rays: React.FC<{f: number; a: number}> = ({f, a}) => {
  const p = r(f, a, a + 6, OUT);
  const n = 18, R = 900;
  return (
    <svg width={1080} height={1100} style={{position: 'absolute', left: 0, top: 380, opacity: 0.55 * p}}>
      <g transform={`translate(540 360) rotate(${(f - a) * 0.35}) scale(${lerp(0.7, 1, p)})`}>
        {Array.from({length: n}, (_, i) => {
          const a0 = (i / n) * Math.PI * 2, a1 = a0 + Math.PI / n;
          return <path key={i} d={`M0 0 L${Math.cos(a0) * R} ${Math.sin(a0) * R} L${Math.cos(a1) * R} ${Math.sin(a1) * R} Z`} fill={C.rule} />;
        })}
      </g>
    </svg>
  );
};
// speech bubble for Brick's close-ups
const Bubble: React.FC<{f: number; at: number; text: string; x?: number; y?: number; fs?: number}> = ({f, at, text, x = 560, y = 760, fs = 104}) => {
  if (f < at - 1) return null;
  const p = r(f, at - 1, at + 8, BACK);
  return (
    <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) scale(${p}) rotate(-3deg)`, transformOrigin: '50% 100%'}}>
      <div style={{position: 'relative', background: C.card, border: `5px solid ${C.ink}`, borderRadius: 34, boxShadow: `10px 10px 0 ${C.ink}`, padding: '26px 50px', fontFamily: 'Archivo', fontWeight: 900, fontSize: fs, letterSpacing: -2, color: C.ink, whiteSpace: 'nowrap', lineHeight: 1}}>
        {text}
        <svg width={90} height={80} style={{position: 'absolute', left: '42%', bottom: -72, overflow: 'visible'}}><path d="M6 0 L60 70 L52 0" fill={C.card} stroke={C.ink} strokeWidth={5} strokeLinejoin="round" /><rect x={8} y={-8} width={42} height={12} fill={C.card} /></svg>
      </div>
    </div>
  );
};

// ---------- scenes (stage y 470..1010) ----------
type SP = {f: number; q: QT; platform: 'ig' | 'tt'};

// 01 · Claude zaps the ManyChat price card, it shatters
const PRICE_PIECES = Array.from({length: 20}, (_, i) => ({cx: i % 4, cy: Math.floor(i / 4)}));
const S01: React.FC<SP> = ({f, q}) => {
  const e = q.E;
  const zap = e.zap, sh = e.zap + 5;
  const beam = r(f, zap - 2, zap + 4, IO) * (1 - r(f, sh + 4, sh + 12));
  const shake = shakeAt(f, [zap], 8);
  const CW = 470, CH_ = 380, cx = 690, cy = 545;
  const body = (
    <div style={{position: 'absolute', inset: 0, padding: '26px 34px'}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 14, fontSize: 40}}><span style={{width: 30, height: 30, borderRadius: 99, background: C.blue, border: `3px solid ${C.ink}`}} />ManyChat</div>
      <div style={{marginTop: 18, fontSize: 30, color: C.muted, letterSpacing: 1}}>PRO PLAN</div>
      <div style={{fontFamily: 'Newsreader', fontWeight: 800, fontSize: 128, lineHeight: 1, letterSpacing: -3}}>$39<span style={{fontFamily: 'Archivo', fontSize: 40, letterSpacing: 0, color: C.muted}}>/mo</span></div>
      <div style={{marginTop: 14, fontSize: 28, color: C.muted}}>comment {'→'} DM automation</div>
    </div>
  );
  const broken = f >= sh;
  return (
    <>
      <Claude x={225} y={735} d={190} s={1 + Math.sin(r(f, zap - 6, zap + 2) * Math.PI) * 0.12} spin={r(f, zap - 6, zap + 6, IO) * 90} />
      {beam > 0 && <div style={{position: 'absolute', left: 300, top: 718, width: (cx - CW / 2 + 40 - 300) * beam + 20, height: 34, borderRadius: 99, background: C.orange, border: `4px solid ${C.ink}`, transform: 'rotate(-14deg)', transformOrigin: '0 50%'}} />}
      {!broken && (
        <div style={{position: 'absolute', left: cx - CW / 2 + shake, top: cy, width: CW, height: CH_, background: C.card, border: `4px solid ${C.ink}`, borderRadius: 18, boxShadow: `8px 8px 0 ${C.ink}`, fontFamily: 'Archivo', fontWeight: 900, color: C.ink, transform: 'rotate(3deg)'}}>{body}</div>
      )}
      {broken && PRICE_PIECES.map((pc, i) => {
        const p = r(f, sh, sh + 24, Easing.out(Easing.cubic));
        const ang = random(`a${i}`) * Math.PI * 2;
        const dx = (pc.cx - 1.5) * 70 + Math.cos(ang) * 260 * p, dy = (pc.cy - 2) * 40 + Math.sin(ang) * 200 * p + 520 * p * p;
        const w = CW / 4, h = CH_ / 5;
        return (
          <div key={i} style={{position: 'absolute', left: cx - CW / 2 + pc.cx * w, top: cy + pc.cy * h, width: w, height: h, overflow: 'hidden', opacity: 1 - r(f, sh + 12, sh + 24), transform: `translate(${dx * p}px,${dy}px) rotate(${(random(`r${i}`) - 0.5) * 540 * p}deg)`}}>
            <div style={{position: 'absolute', left: -pc.cx * w, top: -pc.cy * h, width: CW, height: CH_, background: C.card, border: `4px solid ${C.ink}`, borderRadius: 18, fontFamily: 'Archivo', fontWeight: 900, color: C.ink}}>{body}</div>
          </div>
        );
      })}
      <Stamp x={cx + 10} y={cy + 190} text="KILLED" at={sh + 6} f={f} rot={-12} bg={C.red} fs={84} />
      {broken && <div style={{position: 'absolute', left: cx - 160, top: cy + 120, width: 320, height: 160, borderRadius: 99, background: `radial-gradient(${C.gold}, rgba(242,182,50,0))`, opacity: 1 - r(f, sh, sh + 10), transform: `scale(${lerp(0.4, 2, r(f, sh, sh + 10))})`}} />}
    </>
  );
};

// 03 · $0 + comment-to-DM
const S03: React.FC<SP> = ({f, q}) => {
  const e = q.E, t = e.s['03'];
  const coin = r(f, t - 2, t + 9, BACK);
  return (
    <>
      <div style={{position: 'absolute', left: 540 - 180, top: 520, width: 360, height: 360, borderRadius: 999, background: C.mint, border: `5px solid ${C.ink}`, boxShadow: `10px 10px 0 ${C.ink}`, transform: `scale(${coin})`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Newsreader', fontWeight: 800, fontSize: 170, letterSpacing: -4, color: C.ink}}>$0</div>
      {f >= e.ctd && <Pill x={300} y={560} s={r(f, e.ctd, e.ctd + 8, BACK)} rot={-6} fs={36}>comment {'→'} DM</Pill>}
      <Stamp x={800} y={880} text="FREE" at={e.free} f={f} rot={8} fs={52} />
    </>
  );
};

// 04 · comment lands, timer 0→20 s, DM arrives with a button
const Phone: React.FC<{x: number; y: number; w: number; h: number; s?: number; children: React.ReactNode}> = ({x, y, w, h, s = 1, children}) => (
  <div style={{position: 'absolute', left: x - w / 2, top: y, width: w, height: h, transform: `scale(${s})`, transformOrigin: '50% 30%', background: C.ink, borderRadius: 54, padding: 14, boxShadow: `10px 10px 0 rgba(24,23,20,0.25)`}}>
    <div style={{position: 'relative', width: '100%', height: '100%', background: C.card, borderRadius: 42, overflow: 'hidden'}}>{children}</div>
  </div>
);
const S04: React.FC<SP> = ({f, q}) => {
  const e = q.E, t = e.s['04'];
  const ph = r(f, t - 2, t + 9, BACK);
  const typed = 'bot'.slice(0, Math.max(0, Math.min(3, Math.floor((f - e.cmt) / 3) + 1)));
  const dmIn = r(f, e.dmIn, e.dmIn + 9, BACK);
  const btn = f >= e.link4;
  return (
    <>
      <Phone x={400} y={466} w={500} h={548} s={ph}>
        <div style={{position: 'absolute', left: 22, top: 22, right: 22, height: 150, borderRadius: 18, background: C.soft, border: `3px solid ${C.line}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Archivo', fontWeight: 900, fontSize: 30, color: C.muted}}>{'▶'} your Reel</div>
        {f >= e.cmt && (
          <div style={{position: 'absolute', left: 22, right: 22, top: 190, display: 'flex', gap: 12, alignItems: 'center', opacity: r(f, e.cmt, e.cmt + 4), transform: `translateY(${(1 - r(f, e.cmt, e.cmt + 7, BACK)) * 20}px)`}}>
            <span style={{width: 56, height: 56, borderRadius: 99, background: C.gold, border: `3px solid ${C.ink}`}} />
            <span style={{fontFamily: 'Archivo', fontWeight: 900, fontSize: 40, color: C.ink}}>viewer <span style={{fontWeight: 600, color: C.ink, background: f >= e.word ? 'rgba(107,224,160,0.6)' : 'transparent', borderRadius: 8, padding: '0 6px'}}>{typed}</span></span>
          </div>
        )}
        {f >= e.dmIn && (
          <div style={{position: 'absolute', left: 22, right: 22, top: 270, background: C.card, border: `3px solid ${C.ink}`, borderRadius: 20, padding: '16px 18px', transform: `translateY(${(1 - dmIn) * 60}px) scale(${lerp(0.8, 1, dmIn)})`, opacity: r(f, e.dmIn, e.dmIn + 4), fontFamily: 'Archivo', fontWeight: 800, fontSize: 36, color: C.ink, lineHeight: 1.25}}>
            <div style={{fontSize: 26, color: C.muted, marginBottom: 6}}>DM {'·'} from your bot</div>
            Here's the guide {'\u{1F447}'}
            <div style={{marginTop: 12, height: 66, borderRadius: 12, background: btn ? C.mint : C.soft, border: `3px solid ${C.ink}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, transform: `scale(${btn ? 1 + Math.sin(r(f, e.link4, e.link4 + 9) * Math.PI) * 0.08 : 1})`}}>Get the guide</div>
          </div>
        )}
      </Phone>
      {f >= e.about && (
        <div style={{position: 'absolute', left: 700, top: 600, width: 290, transform: `scale(${r(f, e.about, e.about + 8, BACK)}) rotate(4deg)`, background: C.ink, color: C.card, borderRadius: 22, border: `4px solid ${C.ink}`, padding: '14px 0', textAlign: 'center', fontFamily: 'Archivo', fontWeight: 900}}>
          <div style={{fontSize: 26, letterSpacing: 2, color: C.mint}}>COMMENT {'→'} DM</div>
          <div style={{fontSize: 96, lineHeight: 1.05, display: 'flex', justifyContent: 'center', alignItems: 'baseline'}}>
            <Sequence from={e.about} layout="none"><RollingNumber from={0} to={20} fontSize={96} color={C.card} duration={Math.max(12, e.later - e.about)} fontWeight={900} inline /></Sequence>
            <span style={{fontSize: 52, marginLeft: 6}}>s</span>
          </div>
        </div>
      )}
    </>
  );
};

// 06 · Claude wrote every line: code fills a dark editor
const CODE = [
  ['export default {', C.card], ['  async fetch(req, env) {', C.card], ['    const ev = await meta(req);', C.blue], ['    if (!signed(ev, env)) return no();', C.muted],
  ['    const kw = match(ev.text);', C.mint], ['    if (kw) await sendDM(ev.user, kw);', C.mint], ['    return ok();', C.card], ['  },', C.card],
  ['  async scheduled(_, env) {', C.card], ['    await answerMissed(env);', C.gold], ['  }', C.card], ['}', C.card],
];
const S06: React.FC<SP> = ({f, q}) => {
  const e = q.E, t = e.s['06'];
  const win = r(f, t - 2, t + 8, BACK);
  const span = Math.max(10, e.s['07'] - 6 - (t + 4));
  const n = Math.max(0, Math.min(CODE.length, Math.floor(((f - t - 4) / span) * CODE.length) + 1));
  return (
    <>
      <div style={{position: 'absolute', left: 150, top: 490, width: 780, height: 500, transform: `scale(${win}) rotate(-1deg)`, background: C.term, border: `4px solid ${C.ink}`, borderRadius: 18, overflow: 'hidden', boxShadow: `10px 10px 0 rgba(24,23,20,0.25)`}}>
        <div style={{height: 46, background: C.termBar, display: 'flex', alignItems: 'center', padding: '0 18px', gap: 10}}>
          {['#D9534A', '#F2B632', '#6BE0A0'].map((c) => <span key={c} style={{width: 16, height: 16, borderRadius: 99, background: c, opacity: 0.85}} />)}
          <span style={{fontFamily: 'Plex', fontSize: 22, color: '#A8A294', marginLeft: 'auto', marginRight: 'auto', transform: 'translateX(-30px)'}}>worker.js</span>
        </div>
        <div style={{padding: '14px 26px'}}>
          {CODE.slice(0, n).map(([txt, col], i) => (
            <div key={i} style={{fontFamily: 'Plex', fontSize: 27, lineHeight: '35px', whiteSpace: 'pre', color: col as string, display: 'flex', gap: 18}}><span style={{color: '#5E594F', width: 30, textAlign: 'right'}}>{i + 1}</span>{txt}</div>
          ))}
        </div>
      </div>
      <Stamp x={760} y={505} text={<>written by Claude</>} at={e.wrote} f={f} rot={6} bg={C.orange} fs={36} />
      {f >= e.wrote && <div style={{position: 'absolute', left: 120, top: 905}}><Claude x={0} y={0} d={130} s={r(f, e.wrote, e.wrote + 8, BACK)} /></div>}
    </>
  );
};

// step rail used by 07, 08, 10
const Steps: React.FC<{f: number; at: number; n: 1 | 2 | 3; prev?: number}> = ({f, at, n}) => (
  <div style={{position: 'absolute', left: 540 - 230, top: 470, width: 460, display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
    <div style={{position: 'absolute', left: 30, right: 30, top: 34, height: 6, background: C.line}} />
    <div style={{position: 'absolute', left: 30, top: 34, height: 6, background: C.ink, width: `${((n - 1) / 2) * 400 * r(f, at, at + 10, IO) + ((n - 2) / 2) * 400 * (n > 1 ? 1 - r(f, at, at + 10, IO) : 0) * 0}px`}} />
    {[1, 2, 3].map((k) => {
      const on = k < n || (k === n && f >= at);
      const s = k === n ? 1 + Math.sin(r(f, at, at + 10) * Math.PI) * 0.25 : 1;
      return <div key={k} style={{position: 'relative', width: 74, height: 74, borderRadius: 99, background: on ? C.mint : C.card, border: `4px solid ${C.ink}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Archivo', fontWeight: 900, fontSize: 40, color: C.ink, transform: `scale(${s})`}}>{k < n ? '✓' : k}</div>;
    })}
  </div>
);

// 07 · step one: the prompt typed into Claude
const PROMPT = "Build me an Instagram comment-to-DM bot on Cloudflare's free plan.";
const S07: React.FC<SP> = ({f, q}) => {
  const e = q.E, t = e.s['07'];
  const n = e.keys7.filter((k: number) => f >= k).length;
  const sent = f >= e.enter7;
  const caret = Math.floor(f / 8) % 2;
  return (
    <>
      <Steps f={f} at={e.st7} n={1} />
      <Card x={540} y={600} w={820} h={330} s={r(f, t - 2, t + 9, BACK)} rot={-1}>
        <div style={{position: 'absolute', left: 30, top: 22, display: 'flex', alignItems: 'center', gap: 14, fontSize: 34}}><Claude x={22} y={22} d={44} /><span style={{marginLeft: 52}}>Claude</span></div>
        <div style={{position: 'absolute', left: 30, right: 30, top: 92, bottom: 26, borderRadius: 16, border: `3px solid ${sent ? C.green : C.line}`, background: C.soft, padding: '18px 22px', fontFamily: 'Archivo', fontWeight: 700, fontSize: 36, lineHeight: 1.28, color: C.ink}}>
          {n === 0 ? <span style={{color: C.muted}}>How can I help you today?</span> : PROMPT.slice(0, Math.round((n / e.keys7.length) * PROMPT.length))}
          {!sent && <span style={{display: 'inline-block', width: 4, height: 40, background: C.orange, marginLeft: 3, opacity: caret, verticalAlign: -6}} />}
          <div style={{position: 'absolute', right: 16, bottom: 14, width: 58, height: 58, borderRadius: 14, background: sent ? C.orange : C.line, display: 'flex', alignItems: 'center', justifyContent: 'center', color: C.card, fontSize: 32, transform: `scale(${sent ? 1 + Math.sin(r(f, e.enter7, e.enter7 + 8) * Math.PI) * 0.2 : 1})`}}>{'↑'}</div>
        </div>
      </Card>
      <Stamp x={880} y={960} text="free plan" at={e.free7 + 4} f={f} rot={-6} fs={34} />
    </>
  );
};

// 08 · step two: Meta app → token → Cloudflare
const S08: React.FC<SP> = ({f, q}) => {
  const e = q.E, t = e.s['08'];
  const a = r(f, e.st8 + 8, e.st8 + 18, BACK), b = r(f, e.cf - 3, e.cf + 7, BACK);
  const fly = r(f, e.token, e.cf + 4, IO);
  const filled = f >= e.cf + 4;
  const tx = lerp(290, 790, fly), ty = lerp(760, 760, fly) - Math.sin(fly * Math.PI) * 140;
  return (
    <>
      <Steps f={f} at={e.st8} n={2} />
      <Card x={290} y={610} w={380} h={300} s={a} rot={-3}>
        <div style={{padding: '22px 26px'}}>
          <div style={{fontSize: 38}}>Meta app</div>
          <div style={{fontSize: 26, color: C.muted, marginTop: 6}}>developers {'·'} free</div>
          <div style={{marginTop: 22, fontSize: 26, color: C.muted}}>Access token</div>
          <div style={{marginTop: 8, height: 52, borderRadius: 10, border: `3px solid ${C.ink}`, background: C.soft, fontFamily: 'Plex', fontSize: 26, display: 'flex', alignItems: 'center', padding: '0 14px', opacity: f >= e.token ? 1 : 0.35}}>EAAG{'•'.repeat(9)}</div>
        </div>
      </Card>
      <Card x={790} y={610} w={380} h={300} s={b} rot={3}>
        <div style={{padding: '22px 26px'}}>
          <div style={{fontSize: 38}}>Cloudflare</div>
          <div style={{fontSize: 26, color: C.muted, marginTop: 6}}>Workers {'·'} free plan</div>
          <div style={{marginTop: 22, fontSize: 26, color: C.muted}}>Secret: IG_TOKEN</div>
          <div style={{marginTop: 8, height: 52, borderRadius: 10, border: `3px solid ${filled ? C.green : C.ink}`, background: filled ? 'rgba(107,224,160,0.35)' : C.soft, fontFamily: 'Plex', fontSize: 26, display: 'flex', alignItems: 'center', padding: '0 14px'}}>{filled ? 'EAAG' + '•'.repeat(9) : ''}</div>
        </div>
      </Card>
      {f >= e.token && !filled && <Pill x={tx} y={ty} fs={30} bg={C.gold} fg={C.ink} rot={lerp(-8, 6, fly)}>token</Pill>}
      <Stamp x={790} y={950} text="pasted" at={e.cf + 5} f={f} rot={-5} fs={34} />
    </>
  );
};

// 09 · rehook: eleven things broke → every fix written down
const BROKE = ['Facebook lock', 'login route', 'two secrets', 'keyword mix-up', '1,000 writes/day', 'emails failed', 'API blocked', 'button card', 'follow check', 'no tap', 'DM speed'];
const S09: React.FC<SP> = ({f, q}) => {
  const e = q.E;
  const fixed = e.fix9.filter((k: number) => f >= k).length;
  return (
    <>
      <div style={{position: 'absolute', left: 92, top: 478, width: 896, display: 'grid', gridTemplateColumns: '1fr 1fr', columnGap: 22, rowGap: 14}}>
        {BROKE.map((b, i) => {
          const inn = e.x9[i], fx = e.fix9[i];
          if (f < inn) return <div key={i} style={{height: 64}} />;
          const ok = f >= fx;
          const pop = ok ? Math.sin(r(f, fx, fx + 8) * Math.PI) * 0.08 : 0;
          return (
            <div key={i} style={{height: 64, borderRadius: 14, border: `4px solid ${C.ink}`, background: ok ? 'rgba(107,224,160,0.45)' : C.card, display: 'flex', alignItems: 'center', gap: 14, padding: '0 16px', fontFamily: 'Archivo', fontWeight: 900, fontSize: 30, color: C.ink, transform: `scale(${r(f, inn, inn + 6, BACK) + pop}) rotate(${(random(`b${i}`) - 0.5) * 3}deg)`, whiteSpace: 'nowrap'}}>
              <span style={{width: 40, height: 40, borderRadius: 99, background: ok ? C.green : C.red, color: C.card, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 26, flex: 'none'}}>{ok ? '✓' : '✕'}</span>{b}
            </div>
          );
        })}
      </div>
      {f >= e.x9[0] && (
        <div style={{position: 'absolute', left: 540, top: 952, transform: `translate(-50%,-50%) scale(${r(f, e.x9[0], e.x9[0] + 8, BACK)})`, background: fixed === 11 ? C.green : C.red, color: C.card, borderRadius: 14, border: `4px solid ${C.ink}`, padding: '6px 26px', fontFamily: 'Archivo', fontWeight: 900, fontSize: 40, whiteSpace: 'nowrap'}}>
          {fixed === 0 ? '11 things broke' : `${fixed}/11 fixed`}
        </div>
      )}
    </>
  );
};

// 10 · step three: keyword + link → Done
const S10: React.FC<SP> = ({f, q}) => {
  const e = q.E, t = e.s['10'];
  const kwN = Math.max(0, Math.min(3, Math.floor((f - e.kw10) / 3) + 1));
  return (
    <>
      <Steps f={f} at={e.st10} n={3} />
      <Card x={540} y={600} w={760} h={320} s={r(f, t - 2, t + 9, BACK)} rot={1}>
        <div style={{padding: '24px 34px'}}>
          <div style={{fontSize: 36}}>rules.js</div>
          <div style={{marginTop: 20, fontSize: 28, color: C.muted}}>keyword</div>
          <div style={{marginTop: 6, height: 62, borderRadius: 12, border: `3px solid ${f >= e.kw10 ? C.ink : C.line}`, background: C.soft, display: 'flex', alignItems: 'center', padding: '0 18px', fontSize: 40}}>{f >= e.kw10 ? 'BOT'.slice(0, kwN) : ''}</div>
          <div style={{marginTop: 14, fontSize: 28, color: C.muted}}>link</div>
          <div style={{marginTop: 6, height: 62, borderRadius: 12, border: `3px solid ${f >= e.link10 ? C.ink : C.line}`, background: C.soft, display: 'flex', alignItems: 'center', padding: '0 18px', fontFamily: 'Plex', fontSize: 30, opacity: r(f, e.link10, e.link10 + 4)}}>your-page.com/guide</div>
        </div>
      </Card>
      <Stamp x={820} y={610} text="DONE" at={e.done} f={f} rot={10} fs={64} />
    </>
  );
};

// 12 · price: Free 25 people / Pro $39 / mine $0
const S12: React.FC<SP> = ({f, q}) => {
  const e = q.E, t = e.s['12'];
  const bar = (x: number, h: number, at: number, col: string, top: React.ReactNode, lab: string) => {
    const p = r(f, at - 2, at + 12, BACK);
    return (
      <div key={lab} style={{position: 'absolute', left: x - 120, top: 470, width: 240, height: 520}}>
        <div style={{position: 'absolute', left: 0, right: 0, bottom: 64, height: Math.max(14, h * p), background: col, border: `4px solid ${C.ink}`, borderRadius: '16px 16px 4px 4px', boxShadow: `6px 6px 0 ${C.ink}`}} />
        <div style={{position: 'absolute', left: -20, right: -20, bottom: 64 + Math.max(14, h * p) + 12, textAlign: 'center', fontFamily: 'Newsreader', fontWeight: 800, fontSize: 70, lineHeight: 1, color: C.ink, opacity: r(f, at, at + 4), letterSpacing: -2}}>{top}</div>
        <div style={{position: 'absolute', left: -20, right: -20, bottom: 0, height: 52, textAlign: 'center', fontFamily: 'Archivo', fontWeight: 900, fontSize: 30, color: C.ink, opacity: r(f, at - 2, at + 4)}}>{lab}</div>
      </div>
    );
  };
  return (
    <>
      {bar(220, 130, e.free12, C.blue, <span style={{fontSize: 54}}>25<span style={{fontSize: 26, fontFamily: 'Archivo'}}> people/mo</span></span>, 'ManyChat Free')}
      {bar(540, 300, e.p39, C.red, '$39', 'ManyChat Pro')}
      {bar(860, 0, e.zero, C.mint, '$0', 'Mine')}
      {f >= e.zero && <div style={{position: 'absolute', left: 860 - 140, top: 710}}><Sequence from={e.zero} layout="none"><ScribbleCircle width={280} height={200} color={C.green} strokeWidth={12} durationSteps={6} seed="zero" /></Sequence></div>}
      {f >= e.p25 && <Stamp x={220} y={560} text="limit" at={e.p25 + 6} f={f} rot={-8} bg={C.red} fs={30} />}
    </>
  );
};

// 14 · CTA: type the keyword, send, the DM lands
const S14: React.FC<SP> = ({f, q, platform}) => {
  const e = q.E, t = e.s['14'];
  const n = e.keys14.filter((k: number) => f >= k).length;
  const sent = f >= e.send14;
  const dm = r(f, e.dm14, e.dm14 + 9, BACK);
  return (
    <>
      <Phone x={490} y={476} w={500} h={528} s={r(f, t - 2, t + 9, BACK)}>
        <div style={{position: 'absolute', left: 24, right: 24, top: 24, height: 120, borderRadius: 18, background: C.soft, border: `3px solid ${C.line}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Archivo', fontWeight: 900, fontSize: 30, color: C.muted}}>{platform === 'ig' ? '▶ this Reel' : '✉ my DMs'}</div>
        {f >= e.dm14 && (
          <div style={{position: 'absolute', left: 24, right: 24, top: 164, background: C.card, border: `3px solid ${C.ink}`, borderRadius: 20, padding: '14px 18px', transform: `translateY(${(1 - dm) * 50}px) scale(${lerp(0.85, 1, dm)})`, opacity: r(f, e.dm14, e.dm14 + 4), fontFamily: 'Archivo', fontWeight: 800, fontSize: 32, color: C.ink, lineHeight: 1.25}}>
            <div style={{fontSize: 22, color: C.muted, marginBottom: 4}}>DM {'·'} The Exact Method</div>
            How it works + what broke {'\u{1F447}'}
            <div style={{marginTop: 10, height: 52, borderRadius: 12, background: C.mint, border: `3px solid ${C.ink}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900}}>Get the guide</div>
          </div>
        )}
        <div style={{position: 'absolute', left: 24, right: 24, bottom: 26, height: 84, borderRadius: 99, border: `4px solid ${sent ? C.green : C.ink}`, background: C.card, display: 'flex', alignItems: 'center', padding: '0 12px 0 28px', fontFamily: 'Archivo', fontWeight: 900, fontSize: 44, color: n ? C.ink : C.muted}}>
          {n ? 'BOT'.slice(0, n) : platform === 'ig' ? 'Add a comment…' : 'Message…'}
          {!sent && n > 0 && <span style={{width: 4, height: 46, background: C.ink, marginLeft: 4, opacity: Math.floor(f / 8) % 2}} />}
          <div style={{marginLeft: 'auto', width: 62, height: 62, borderRadius: 99, background: sent ? C.green : C.line, display: 'flex', alignItems: 'center', justifyContent: 'center', color: C.card, fontSize: 30, transform: `scale(${sent ? 1 + Math.sin(r(f, e.send14, e.send14 + 8) * Math.PI) * 0.2 : 1})`}}>{'➤'}</div>
        </div>
      </Phone>
      <Stamp x={905} y={760} text={<>free<br />5 pages</>} at={e.ev14} f={f} rot={7} bg={C.mint} fg={C.ink} fs={34} />
    </>
  );
};

export const M1: React.FC<{platform: 'ig' | 'tt'; scan?: boolean; cover?: boolean}> = ({platform, scan = false}) => {
  const f = useCurrentFrame();
  const q = Q[platform];
  const M = (platform === 'ig' ? MIG : MTT) as {S: number[]; B: number[]};
  const T = q.TOTAL, e = q.E, s = e.s, LS = e.LS;
  const P = {f, q, platform};
  // wide scenes on the stage; close-ups (Brick's questions) hide the stage
  const scenes: [number, number, React.ReactNode][] = [
    [0, s['02'] - 3, <S01 {...P} />], [s['03'] - 3, s['04'] - 3, <S03 {...P} />], [s['04'] - 3, s['05'] - 3, <S04 {...P} />],
    [s['06'] - 3, s['07'] - 3, <S06 {...P} />], [s['07'] - 3, s['08'] - 3, <S07 {...P} />], [s['08'] - 3, s['09'] - 3, <S08 {...P} />],
    [s['09'] - 3, s['10'] - 3, <S09 {...P} />], [s['10'] - 3, s['11'] - 3, <S10 {...P} />], [s['12'] - 3, s['13'] - 3, <S12 {...P} />],
    [s['14'] - 3, LS, <S14 {...P} />],
  ];
  const closeRanges: [number, number][] = e.close;
  let close = 0; // 0 = wide; >0 = in a close-up (value = punch-in scale)
  closeRanges.forEach(([a, b]) => { if (f >= a && f < b) close = 1 + 0.07 * (1 - r(f, a, a + 7, OUT)); });
  const inClose = close > 0;
  const kw = platform === 'ig' ? 'Comment BOT' : 'DM me BOT';
  const chip: [number, string, string][] = [
    [0, 'ManyChat Pro · $39/mo', C.red], [s['03'] - 3, 'My bot · $0', C.mint], [s['04'] - 3, 'Comment → DM', C.mint], [s['06'] - 3, 'No coding', C.orange],
    [s['07'] - 3, 'Step 1', C.mint], [s['08'] - 3, 'Step 2', C.mint], [s['09'] - 3, '11 things broke', C.red], [s['10'] - 3, 'Step 3', C.mint],
    [s['12'] - 3, 'Cost per month', C.gold], [s['14'] - 3, kw, C.mint], [LS, 'ManyChat Pro · $39/mo', C.red],
  ];
  const sPoses: [number, SPose][] = [[0, 's-finger'], [s['03'] - 3, 'sage'], [s['04'] - 3, 's-check'], [s['06'] - 3, 's-finger'], [s['07'] - 3, 's-check'], [s['09'] - 3, 's-sigh'], [s['10'] - 3, 's-check'], [s['12'] - 3, 's-finger'], [s['14'] - 3, 'sage'], [LS, 's-finger']];
  const CL = e.close;
  const bPoses: [number, string][] = [[0, 'b-arms'], [CL[0][0], 'b-shock'], [CL[0][1], 'b-arms'], [CL[1][0], 'brick'], [CL[1][1], 'b-think'], [s['09'] - 3, 'b-facepalm'], [e.fix9[0], 'b-hips'], [CL[2][0], 'b-think'], [CL[2][1], 'b-think'], [e.zero, 'b-shock'], [CL[3][0], 'brick'], [CL[3][1], 'b-phone'], [LS, 'b-arms']];
  const bubbles: [string, string][] = [['02', 'WAIT…'], ['05', 'NOT A CODER?'], ['11', '$ / MONTH?'], ['13', 'ONE JOB.']];
  return (
    <AbsoluteFill style={{background: C.paper, backgroundImage: scan ? undefined : `radial-gradient(${C.rule} 2.2px, transparent 2.6px)`, backgroundSize: '40px 40px', overflow: 'hidden'}}>
      <Fonts />
      {!scan && <Audio src={staticFile(`m1v/mix_${platform}.wav`)} />}
      {!scan && <Chip f={f} ev={chip} />}
      {!scan && <Headline />}
      {scenes.map(([a, b, node], i) => {
        if (f < a - 2 || f >= b + 4) return null;
        const o = (i === 0 ? 1 : r(f, a - 2, a + 4)) * (1 - r(f, b - 2, b + 4)) * (inClose ? 0 : 1);
        return <div key={i} style={{position: 'absolute', inset: 0, opacity: o, transform: `translateY(${(1 - r(f, a - 2, a + 6, IO)) * (i === 0 ? 0 : 14)}px)`}}>{node}</div>;
      })}
      {f >= LS && <div style={{position: 'absolute', inset: 0, opacity: r(f, LS, T - 1, IO)}}><S01 {...P} f={0} /></div>}
      {bubbles.map(([, txt], k) => {
        const [a, b] = closeRanges[k];
        if (f < a || f >= b) return null;
        return <React.Fragment key={k}><Rays f={f} a={a} /><Bubble f={f} at={a + 1} text={txt} y={720} fs={Math.min(128, Math.floor(840 / (0.72 * txt.length)))} /></React.Fragment>;
      })}
      {!scan && <Sage f={f} poses={sPoses} mouth={M.S} T={T} out={inClose ? 1 : 0} />}
      {!scan && <Brick f={f} poses={bPoses} mouth={M.B} T={T} close={close} />}
      {!scan && <Caption f={f} q={q} />}
    </AbsoluteFill>
  );
};
export const M1Cover: React.FC = () => <M1 platform="ig" cover />;
