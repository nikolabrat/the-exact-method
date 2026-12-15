// F-1 · "Claude can now fix your usage limit, for absolutely free" (LIMIT → The Limit Fix, section 05)
// Direct copy of @youhadmeatllm Wi-Fi (2.18M, 255x): status chip per beat, centred gauge with Claude in the middle,
// "here's how it works" steps, "it asked / it found", gauge swings back, "but the craziest part", comment CTA.
// Their fix (Wi-Fi) swapped for ours (/usage + /model opusplan). Our style: paper, ink cards, Sage. Facts: reels/f1/facts.md.
import React from 'react';
import {AbsoluteFill, Audio, Easing, Img, interpolate, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {ScribbleCircle} from './components/remocn/scribble-circle';
import {TrimBurst} from './components/remocn/trim-burst';
import TIG from './f1timing_ig.json';
import TTT from './f1timing_tt.json';
import MIG from './f1mouth_ig.json';
import MTT from './f1mouth_tt.json';
import EIG from './f1events_ig.json';
import ETT from './f1events_tt.json';

const C = {paper: '#E9E5DA', rule: '#D7D1C3', card: '#FCFBF7', ink: '#181714', mint: '#6BE0A0', gold: '#F2B632', red: '#D9534A', muted: '#7A7468', green: '#2F7A52', line: '#DCD7CB', soft: '#F1EEE4', term: '#1C1B19', termBar: '#2B2926', orange: '#D97757', blue: '#8FB8E8'};
const OUT = Easing.bezier(0.42, 0, 0.18, 1);
const IO = Easing.bezier(0.65, 0, 0.35, 1);
const BACK = Easing.out(Easing.back(1.7));
const r = (f: number, a: number, b: number, e = OUT) => interpolate(f, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: e});
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const BAND = {top: 1028};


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
  return {TOTAL: t.total, CH, E};
};
const Q = {ig: prep(TIG as T, EIG), tt: prep(TTT as T, ETT as any)};
type QT = ReturnType<typeof prep>;
export const F1_TOTAL = {ig: Q.ig.TOTAL, tt: Q.tt.TOTAL};

const Fonts: React.FC = () => (
  <style>{`
@font-face{font-family:Archivo;src:url(${staticFile('archivo-variable.woff2')}) format('woff2');font-weight:100 900;font-stretch:62% 125%}
@font-face{font-family:Newsreader;src:url(${staticFile('newsreader-variable.woff2')}) format('woff2');font-weight:200 800;font-style:normal italic}
@font-face{font-family:Plex;src:url(${staticFile('plex-mono-500.woff2')}) format('woff2');font-weight:500}
`}</style>
);

// ---------- captions (max 3 words, mint highlight on the spoken word) ----------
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

// ---------- headline (hook, always on) + status chip ----------
const Headline: React.FC<{f: number; at: number}> = ({f, at}) => {
  const pop = Math.sin(r(f, at, at + 10) * Math.PI) * 0.05;
  return (
    <div style={{position: 'absolute', left: 0, top: 196, width: 1080, textAlign: 'center', color: C.ink}}>
      <div style={{fontFamily: 'Archivo', fontWeight: 900, fontSize: 86, letterSpacing: -2.6, lineHeight: 1}}>Claude can now fix</div>
      <div style={{fontFamily: 'Newsreader', fontStyle: 'italic', fontWeight: 700, fontSize: 124, letterSpacing: -2, lineHeight: 1.02, color: C.red, transform: `scale(${1 + pop})`}}>your usage limit</div>
    </div>
  );
};
const Chip: React.FC<{f: number; ev: [number, string, string][]}> = ({f, ev}) => {
  let i = 0;
  ev.forEach(([t], k) => { if (f >= t) i = k; });
  const [t, label, col] = ev[i];
  const p = i === 0 ? 1 : r(f, t, t + 7, IO);
  const prev = i > 0 ? ev[i - 1] : ev[0];
  const pop = i > 0 ? Math.sin(r(f, t, t + 10) * Math.PI) : 0;
  const txt: React.CSSProperties = {gridArea: '1 / 1', fontFamily: 'Archivo', fontWeight: 900, fontSize: 32, letterSpacing: 0.5, color: C.card, whiteSpace: 'nowrap', lineHeight: '56px'};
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

// ---------- characters (M-1 system) ----------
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
// ---------- props ----------
const Pill: React.FC<{x: number; y: number; children: React.ReactNode; s?: number; o?: number; bg?: string; fg?: string; rot?: number; fs?: number}> = ({x, y, children, s = 1, o = 1, bg = C.ink, fg = C.card, rot = 0, fs = 40}) => (
  <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) rotate(${rot}deg) scale(${s})`, opacity: o, background: bg, color: fg, fontFamily: 'Archivo', fontWeight: 900, fontSize: fs, padding: '10px 26px', borderRadius: 12, whiteSpace: 'nowrap', border: `3px solid ${C.ink}`}}>{children}</div>
);
const Stamp: React.FC<{x: number; y: number; text: React.ReactNode; at: number; f: number; rot?: number; bg?: string; fg?: string; fs?: number}> = ({x, y, text, at, f, rot = -8, bg = C.green, fg = C.card, fs = 40}) => {
  if (f < at) return null;
  const p = r(f, at, at + 8, BACK);
  return <Pill x={x} y={y} s={lerp(1.8, 1, p)} o={r(f, at, at + 3)} bg={bg} fg={fg} rot={rot} fs={fs}>{text}</Pill>;
};
const Card: React.FC<{x: number; y: number; w: number; h?: number; s?: number; o?: number; rot?: number; bg?: string; children?: React.ReactNode}> = ({x, y, w, h, s = 1, o = 1, rot = 0, bg = C.card, children}) => (
  <div style={{position: 'absolute', left: x - w / 2, top: y, width: w, height: h, opacity: o, transform: `rotate(${rot}deg) scale(${s})`, background: bg, border: `4px solid ${C.ink}`, borderRadius: 18, boxShadow: `8px 8px 0 ${C.ink}`, fontFamily: 'Archivo', fontWeight: 900, color: C.ink}}>{children}</div>
);
const shakeAt = (f: number, ats: number[], amp = 5) => ats.reduce((a, t) => a + Math.sin(r(f, t, t + 9) * Math.PI * 3) * amp * (1 - r(f, t, t + 9)) * (f >= t ? 1 : 0), 0);
const Claude: React.FC<{x: number; y: number; d: number; s?: number; spin?: number}> = ({x, y, d, s = 1, spin = 0}) => (
  <div style={{position: 'absolute', left: x - d / 2, top: y - d / 2, width: d, height: d, borderRadius: 99, background: C.orange, border: `4px solid ${C.ink}`, boxShadow: `6px 6px 0 ${C.ink}`, transform: `scale(${s})`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
    <span style={{fontSize: d * 0.62, color: C.card, lineHeight: 1, transform: `rotate(${spin}deg)`, fontFamily: 'Archivo'}}>{'✻'}</span>
  </div>
);
const Burst: React.FC<{at: number; x: number; y: number; color?: string; reach?: number}> = ({at, x, y, color = C.ink, reach = 120}) => (
  <TrimBurst x={x / 1080} y={y / 1920} delay={at} count={10} innerRadius={reach * 0.7} reach={reach * 0.6} strokeLength={reach * 0.3} weight={7} color={color} jitter={0.4} seed={Math.round(x + y)} />
);
const OpusBadge: React.FC<{s?: number; fs?: number; dark?: boolean}> = ({s = 1, fs = 24, dark = false}) => (
  <span style={{display: 'inline-block', transform: `scale(${s})`, background: dark ? C.ink : C.orange, color: dark ? C.gold : C.card, border: `3px solid ${C.ink}`, borderRadius: 8, padding: '2px 10px', fontFamily: 'Archivo', fontWeight: 900, fontSize: fs}}>Opus</span>
);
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
const Bubble: React.FC<{f: number; at: number; text: string; x?: number; y?: number; fs?: number; tail?: 'down' | 'right'}> = ({f, at, text, x = 560, y = 760, fs = 104}) => {
  if (f < at - 1) return null;
  const p = r(f, at - 1, at + 8, BACK);
  return (
    <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) scale(${p}) rotate(-3deg)`, transformOrigin: '50% 100%'}}>
      <div style={{position: 'relative', background: C.card, border: `5px solid ${C.ink}`, borderRadius: 34, boxShadow: `10px 10px 0 ${C.ink}`, padding: `${fs * 0.25}px ${fs * 0.48}px`, fontFamily: 'Archivo', fontWeight: 900, fontSize: fs, letterSpacing: -fs / 50, color: C.ink, whiteSpace: 'nowrap', lineHeight: 1}}>
        {text}
        <svg width={90} height={80} style={{position: 'absolute', left: '42%', bottom: -72, overflow: 'visible'}}><path d="M6 0 L60 70 L52 0" fill={C.card} stroke={C.ink} strokeWidth={5} strokeLinejoin="round" /><rect x={8} y={-8} width={42} height={12} fill={C.card} /></svg>
      </div>
    </div>
  );
};
const Phone: React.FC<{x: number; y: number; w: number; h: number; s?: number; children: React.ReactNode}> = ({x, y, w, h, s = 1, children}) => (
  <div style={{position: 'absolute', left: x - w / 2, top: y, width: w, height: h, transform: `scale(${s})`, transformOrigin: '50% 30%', background: C.ink, borderRadius: 54, padding: 14, boxShadow: `10px 10px 0 rgba(24,23,20,0.25)`}}>
    <div style={{position: 'relative', width: '100%', height: '100%', background: C.card, borderRadius: 42, overflow: 'hidden'}}>{children}</div>
  </div>
);

type SP = {f: number; q: QT; platform: 'ig' | 'tt'};


// ---------- F-1 props ----------
// Dial copied from the ref's speed gauge: semicircle, ticks, coloured arc, needle, Claude tile in the middle.
const Dial: React.FC<{x: number; y: number; v: number; col: string; s?: number; label?: string}> = ({x, y, v, col, s = 1, label}) => {
  const R = 230, a = (t: number) => Math.PI * (1 - t);
  const pt = (t: number, rr: number) => [Math.cos(a(t)) * rr, -Math.sin(a(t)) * rr];
  const [ex, ey] = pt(v, R);
  return (
    <div style={{position: 'absolute', left: x - 300, top: y - 300, width: 600, height: 420, transform: `scale(${s})`, transformOrigin: '50% 70%'}}>
      <svg width={600} height={420} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
        <g transform="translate(300 300)">
          <path d={`M${-R} 0 A${R} ${R} 0 0 1 ${R} 0`} fill="none" stroke={C.line} strokeWidth={34} strokeLinecap="round" />
          {v > 0.005 && <path d={`M${-R} 0 A${R} ${R} 0 0 1 ${ex} ${ey}`} fill="none" stroke={col} strokeWidth={34} strokeLinecap="round" />}
          <path d={`M${-R} 0 A${R} ${R} 0 0 1 ${R} 0`} fill="none" stroke={C.ink} strokeWidth={4} transform="scale(1.09)" />
          {Array.from({length: 21}, (_, i) => { const [x1, y1] = pt(i / 20, R + 42); const [x2, y2] = pt(i / 20, R + (i % 5 ? 56 : 70)); return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={C.ink} strokeWidth={i % 5 ? 3 : 5} />; })}
          <g transform={`rotate(${-180 + v * 180})`}><path d="M0 -10 L205 0 L0 10 Z" fill={C.ink} /></g>
          <circle r={16} fill={C.ink} />
        </g>
      </svg>
      <Claude x={300} y={300} d={150} />
      {label && <div style={{position: 'absolute', left: 0, width: 600, top: 376, textAlign: 'center', fontFamily: 'Plex', fontSize: 30, color: C.muted}}>{label}</div>}
    </div>
  );
};
// Persistent right-side meter: plan usage left (drains at the start, refills on "way more work").
const Meter: React.FC<{f: number; e: any; T: number}> = ({f, e, T}) => {
  const fill = f >= e.LS ? lerp(0.86, 0.14, r(f, e.LS, T - 1, IO)) : f < e.work12 ? lerp(0.14, 0.03, r(f, 4, 26)) : lerp(0.03, 0.86, r(f, e.work12, e.work12 + 18, IO));
  const col = fill < 0.2 ? C.red : fill < 0.5 ? C.gold : C.green;
  const H = 500, x = 712, y = 1250;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: 300}}>
      <div style={{fontFamily: 'Archivo', fontWeight: 900, fontSize: 32, color: C.ink, textAlign: 'center', marginBottom: 14, lineHeight: 1.05}}>Plan usage<br />left</div>
      <div style={{position: 'relative', margin: '0 auto', width: 150, height: H, border: `5px solid ${C.ink}`, borderRadius: 26, background: C.card, boxShadow: `8px 8px 0 ${C.ink}`, overflow: 'hidden'}}>
        <div style={{position: 'absolute', left: 8, right: 8, bottom: 8, height: (H - 26) * fill, borderRadius: 16, background: col}} />
        {[0.25, 0.5, 0.75].map((k) => <div key={k} style={{position: 'absolute', left: 0, right: 0, bottom: H * k, height: 3, background: C.line}} />)}
      </div>
      <div style={{position: 'absolute', left: 0, width: 300, top: 120 + H, textAlign: 'center', fontFamily: 'Archivo', fontWeight: 900, fontSize: 44, color: col}}>{Math.round(fill * 100)}%</div>
      <div style={{position: 'absolute', left: 102, top: 76, width: 96, height: 18, borderRadius: 8, background: C.ink}} />
    </div>
  );
};
const Term: React.FC<{x: number; y: number; w: number; s?: number; children: React.ReactNode}> = ({x, y, w, s = 1, children}) => (
  <div style={{position: 'absolute', left: x - w / 2, top: y, width: w, transform: `scale(${s})`, transformOrigin: '50% 0%', background: C.term, border: `4px solid ${C.ink}`, borderRadius: 20, boxShadow: `8px 8px 0 ${C.ink}`, overflow: 'hidden'}}>
    <div style={{height: 46, background: C.termBar, display: 'flex', alignItems: 'center', gap: 10, padding: '0 18px'}}>
      {[C.red, C.gold, C.mint].map((c) => <span key={c} style={{width: 16, height: 16, borderRadius: 9, background: c}} />)}
      <span style={{marginLeft: 12, fontFamily: 'Plex', fontSize: 24, color: C.muted}}>{'✻'} Claude Code</span>
    </div>
    <div style={{padding: '22px 28px', fontFamily: 'Plex', fontSize: 44, color: C.card}}>{children}</div>
  </div>
);
const typed = (f: number, at: number, txt: string, per = 2) => txt.slice(0, Math.max(0, Math.floor((f - at) / per) + 1) * (f >= at ? 1 : 0));
const Cursor: React.FC<{f: number}> = ({f}) => <span style={{display: 'inline-block', width: 22, height: 44, background: C.mint, verticalAlign: -6, opacity: Math.floor(f / 8) % 2}} />;

// 01 · hook: red dial near zero, Claude in the middle ("fix" → wrench spark, "free" → $0 stamp)
const S01: React.FC<SP> = ({f, q}) => {
  const e = q.E;
  const v = lerp(0.14, 0.03, r(f, 2, 22)) + Math.sin(f * 0.9) * 0.004;
  return (
    <>
      <Dial x={540} y={720} v={v} col={C.red} label="usage left" />
      <Pill x={540} y={920} s={1} bg={C.red} fs={40} rot={-2}>{'⚠'} Limit reached</Pill>
      {f >= e.fix1 && <Burst at={e.fix1} x={540} y={720} color={C.orange} reach={75} />}
      <Stamp x={870} y={560} text="$0" at={e.free1} f={f} rot={8} bg={C.mint} fg={C.ink} fs={64} />
    </>
  );
};

// 02-06 · /usage: terminal types the command, the breakdown card fills, Opus badges stamp on every bar
const BARS: [string, number, string][] = [['Main chat', 74, 'eat3'], ['Subagents', 14, 'sub4'], ['Skills', 8, 'skill4'], ['Plugins', 4, 'plug4']];
const S02: React.FC<SP> = ({f, q}) => {
  const e = q.E;
  const cmd = typed(f, e.slash2, '/usage', 2);
  const card = r(f, e.eat3 - 4, e.eat3 + 6, BACK);
  const pct = r(f, e.pct4, e.pct4 + 14);
  return (
    <>
      {f < e.eat3 + 4 && <div style={{opacity: 1 - r(f, e.eat3 - 6, e.eat3 + 2)}}>
        <Claude x={540} y={560} d={170} s={r(f, e.open2 - 2, e.open2 + 8, BACK)} spin={(f - e.open2) * 1.2} />
        {f >= e.open2 && <Burst at={e.open2} x={540} y={560} color={C.orange} reach={110} />}
        <Stamp x={540} y={930} text="STEP 1" at={e.s['02'] - 3} f={f} rot={-3} bg={C.gold} fg={C.ink} fs={44} />
      </div>}
      <Term x={540} y={lerp(700, 448, r(f, e.eat3 - 6, e.eat3 + 4, IO))} w={760} s={r(f, e.s['02'] - 3, e.s['02'] + 6, BACK) * lerp(1.15, 1, r(f, e.eat3 - 6, e.eat3 + 4, IO))}>
        <span style={{color: C.mint}}>{'>'} </span>{cmd}{f < e.eat3 && <Cursor f={f} />}
      </Term>
      {f >= e.eat3 - 4 && (
        <Card x={540} y={636} w={760} h={350} s={card}>
          <div style={{display: 'flex', justifyContent: 'space-between', padding: '18px 26px 6px', fontSize: 30}}><span>Where your usage goes</span><span style={{fontFamily: 'Plex', fontSize: 20, color: C.muted, alignSelf: 'center'}}>example</span></div>
          {BARS.map(([name, p, ev], i) => {
            const at = e[ev];
            const g = r(f, at, at + 10, IO);
            const op = f >= e.opus5 + i * 3;
            const hot = i === 0 && f >= e.types6;
            return (
              <div key={name} style={{display: 'flex', alignItems: 'center', gap: 14, padding: '9px 26px', opacity: f >= at - 1 ? 1 : 0.18}}>
                <span style={{width: 170, fontSize: 28}}>{name}</span>
                <div style={{flex: 1, height: 34, borderRadius: 10, background: C.soft, border: `3px solid ${C.ink}`, overflow: 'hidden'}}>
                  <div style={{width: `${Math.max(p, 4) * g}%`, height: '100%', background: hot ? C.red : C.orange}} />
                </div>
                <span style={{width: 80, textAlign: 'right', fontSize: 30}}>{Math.round(p * pct)}%</span>
                <span style={{width: 92, transform: `scale(${op ? r(f, e.opus5 + i * 3, e.opus5 + i * 3 + 7, BACK) : 0})`}}><OpusBadge fs={22} /></span>
              </div>
            );
          })}
        </Card>
      )}
      {f >= e.types6 && <div style={{position: 'absolute', left: 150, top: 705}}><Sequence from={e.types6} layout="none"><ScribbleCircle width={420} height={90} color={C.red} strokeWidth={9} durationSteps={6} seed="main" /></Sequence></div>}
      {f >= e.code6 && <Pill x={300} y={1005} s={r(f, e.code6, e.code6 + 8, BACK)} bg={C.ink} fs={34} rot={-3}>even typing code</Pill>}
    </>
  );
};

// 07 · "several times more per turn": scale tips hard toward Opus
const S07: React.FC<SP> = ({f, q}) => {
  const e = q.E;
  const tilt = lerp(0, 14, r(f, e.several7, e.several7 + 14, BACK));
  const coin = (n: number, col: string, lab: string, at: number) => (
    <div style={{display: 'flex', flexDirection: 'column-reverse', alignItems: 'center', opacity: r(f, at, at + 5)}}>
      {Array.from({length: n}, (_, i) => <div key={i} style={{width: 150, height: 30, marginTop: -6, borderRadius: 99, background: col, border: `4px solid ${C.ink}`, transform: `translateY(${(1 - r(f, at + i * 2, at + i * 2 + 7, BACK)) * -60}px)`}} />)}
      <div style={{fontFamily: 'Archivo', fontWeight: 900, fontSize: 40, color: C.ink, marginBottom: 8}}>{lab}</div>
    </div>
  );
  return (
    <>
      <div style={{position: 'absolute', left: 540 - 6, top: 740, width: 12, height: 250, background: C.ink, borderRadius: 6}} />
      <div style={{position: 'absolute', left: 390, top: 975, width: 300, height: 30, background: C.ink, borderRadius: 10}} />
      <div style={{position: 'absolute', left: 160, top: 728, width: 760, height: 14, background: C.ink, borderRadius: 7, transform: `rotate(${-tilt}deg)`, transformOrigin: '50% 50%'}}>
        <div style={{position: 'absolute', left: 30, bottom: 14, width: 200, display: 'flex', justifyContent: 'center', transform: `rotate(${tilt}deg)`, transformOrigin: '50% 100%'}}>{coin(6, C.orange, 'Opus', e.opus7)}</div>
        <div style={{position: 'absolute', right: 30, bottom: 14, width: 200, display: 'flex', justifyContent: 'center', transform: `rotate(${tilt}deg)`, transformOrigin: '50% 100%'}}>{coin(1, C.blue, 'Sonnet', e.sonnet7)}</div>
      </div>
      <Stamp x={540} y={500} text="Anthropic docs" at={e.anth7} f={f} rot={-3} bg={C.gold} fg={C.ink} fs={38} />
      <Stamp x={540} y={880} text={'several × per turn'} at={e.several7} f={f} rot={2} bg={C.red} fs={44} />
    </>
  );
};

// 08 · the fix: /model opusplan typed, scribble + burst on the word
const S08: React.FC<SP> = ({f, q}) => {
  const e = q.E;
  const cmd = typed(f, e.slash8, '/model opusplan', 2);
  const done = f >= e.slash8 + 30;
  return (
    <>
      <Term x={540} y={560} w={840} s={r(f, e.s['08'] - 3, e.s['08'] + 6, BACK)}>
        <span style={{color: C.mint}}>{'>'} </span>{cmd}{!done && <Cursor f={f} />}
        {done && <div style={{marginTop: 18, fontSize: 30, color: C.mint, opacity: r(f, e.slash8 + 30, e.slash8 + 36)}}>{'✓'} Model set to Opus Plan Mode</div>}
      </Term>
      {f >= e.op8 && <div style={{position: 'absolute', left: 470, top: 580}}><Sequence from={e.op8} layout="none"><ScribbleCircle width={420} height={120} color={C.mint} strokeWidth={10} durationSteps={6} seed="opusplan" /></Sequence></div>}
      {f >= e.op8 && <Burst at={e.op8} x={760} y={640} color={C.mint} reach={160} />}
      <Stamp x={540} y={900} text="built in · free" at={e.op8 + 6} f={f} rot={-2} bg={C.mint} fg={C.ink} fs={44} />
    </>
  );
};

// 09-11 · Opus plans (Shift+Tab), you approve, Sonnet types
const STEPS = ['read the project', 'list the steps', 'pick the files'];
const S09: React.FC<SP> = ({f, q}) => {
  const e = q.E;
  const key = f >= e.shift9 && f < e.shift9 + 8;
  const ticks = STEPS.filter((_, i) => f >= e.maps9 + i * 6).length;
  const appr = f >= e.appr10;
  const hand = r(f, e.son10, e.son10 + 12, IO);
  const code = Math.max(0, Math.floor((f - e.type10) / 5));
  return (
    <>
      <div style={{position: 'absolute', left: 120, top: 455, transform: `scale(${r(f, e.shift9 - 4, e.shift9 + 4, BACK)}) translateY(${key ? 6 : 0}px)`, background: C.card, border: `4px solid ${C.ink}`, borderRadius: 14, boxShadow: key ? 'none' : `6px 6px 0 ${C.ink}`, padding: '6px 18px', fontFamily: 'Plex', fontSize: 32, color: C.ink}}>Shift + Tab</div>
      <Card x={300} y={530} w={420} h={400} s={r(f, e.s['09'] - 3, e.s['09'] + 6, BACK)}>
        <div style={{display: 'flex', alignItems: 'center', gap: 12, padding: '18px 22px', fontSize: 40}}>PLAN <OpusBadge fs={26} /></div>
        {STEPS.map((t, i) => <div key={t} style={{padding: '8px 22px', fontSize: 30, opacity: i < ticks ? 1 : 0.15}}><span style={{color: C.green}}>{'✓'}</span> {t}</div>)}
        <div style={{margin: '18px 22px', height: 64, borderRadius: 12, background: appr ? C.green : C.soft, border: `3px solid ${C.ink}`, color: appr ? C.card : C.muted, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 32, transform: `scale(${appr ? 1 + Math.sin(r(f, e.appr10, e.appr10 + 8) * Math.PI) * 0.08 : 1})`}}>{appr ? '✓ Approved' : 'Approve plan'}</div>
      </Card>
      <svg width={140} height={60} style={{position: 'absolute', left: 470, top: 700, opacity: hand}}><path d={`M6 30 L${6 + 110 * hand} 30`} stroke={C.ink} strokeWidth={8} strokeLinecap="round" /><path d={`M${96 * hand + 10} 12 L${116 * hand + 14} 30 L${96 * hand + 10} 48`} fill="none" stroke={C.ink} strokeWidth={8} strokeLinecap="round" /></svg>
      <Card x={790} y={530} w={420} h={400} s={f >= e.son10 - 2 ? lerp(0.94, 1, r(f, e.son10 - 2, e.son10 + 8, BACK)) : 0.94} o={f >= e.son10 - 2 ? 1 : 0.3 * r(f, e.s['09'] - 3, e.s['09'] + 8)}>
        <div style={{display: 'flex', alignItems: 'center', gap: 12, padding: '18px 22px', fontSize: 40}}>BUILD <span style={{background: C.blue, border: `3px solid ${C.ink}`, borderRadius: 8, padding: '2px 10px', fontSize: 26}}>Sonnet</span></div>
        <div style={{margin: '0 22px', height: 268, borderRadius: 12, background: C.term, padding: 16}}>
          {Array.from({length: Math.min(code, 8)}, (_, i) => <div key={i} style={{height: 16, margin: '0 0 14px', borderRadius: 8, width: `${[70, 52, 84, 40, 66, 76, 48, 60][i]}%`, background: [C.mint, C.blue, C.card, C.gold][i % 4], marginLeft: i % 3 ? 28 : 0}} />)}
        </div>
      </Card>
      {f >= e.thinks11 && <Pill x={300} y={975} s={r(f, e.thinks11, e.thinks11 + 8, BACK)} bg={C.orange} fs={40} rot={-2}>Opus thinks</Pill>}
      {f >= e.work11 && <Pill x={790} y={975} s={r(f, e.work11, e.work11 + 8, BACK)} bg={C.blue} fg={C.ink} fs={40} rot={2}>Sonnet works</Pill>}
    </>
  );
};

// 12 · same plan, way more work: dial swings back to green (the ref's 0 → 2x moment)
const S12: React.FC<SP> = ({f, q}) => {
  const e = q.E;
  const v = lerp(0.03, 0.86, r(f, e.work12, e.work12 + 18, IO));
  const col = v < 0.2 ? C.red : v < 0.5 ? C.gold : C.green;
  return (
    <>
      <Dial x={540} y={720} v={v} col={col} label="usage left" />
      <Stamp x={850} y={560} text="same plan" at={e.same12} f={f} rot={-6} bg={C.ink} fs={40} />
      <Stamp x={540} y={930} text={'⟶ way more work'} at={e.work12 + 4} f={f} rot={-2} bg={C.green} fs={46} />
      {f >= e.work12 + 16 && <Burst at={e.work12 + 16} x={540} y={720} color={C.green} reach={75} />}
    </>
  );
};

// 13-14 · craziest part: spotlight on Claude, three checks
const CHECKS: [string, string][] = [['Built into Claude Code', 'in14'], ['Nothing to install', 'inst14'], ['Nothing to buy', 'buy14']];
const S13: React.FC<SP> = ({f, q}) => {
  const e = q.E;
  const up = r(f, e.in14 - 4, e.in14 + 8, IO);
  return (
    <>
      <Rays f={f} a={e.s['13'] - 3} />
      <Claude x={540} y={lerp(720, 560, up)} d={lerp(260, 170, up)} s={r(f, e.s['13'] - 3, e.s['13'] + 6, BACK)} spin={(f - e.s['13']) * 1.5} />
      {CHECKS.map(([t, ev], i) => f >= e[ev] && (
        <div key={t} style={{position: 'absolute', left: 540, top: 700 + i * 96, transform: `translateX(-50%) scale(${r(f, e[ev], e[ev] + 8, BACK)})`, background: C.card, border: `4px solid ${C.ink}`, borderRadius: 14, boxShadow: `6px 6px 0 ${C.ink}`, padding: '8px 24px', fontFamily: 'Archivo', fontWeight: 900, fontSize: 42, color: C.ink, whiteSpace: 'nowrap'}}><span style={{color: C.green}}>{'✓'}</span> {t}</div>
      ))}
    </>
  );
};

// 15 · CTA: type the keyword, send, the guide arrives
const S15: React.FC<SP> = ({f, q, platform}) => {
  const e = q.E, t = e.s['15'];
  const kw = 'LIMIT';
  const n = e.keys15.filter((k: number) => f >= k).length;
  const sent = f >= e.send15;
  const dm = r(f, e.guide15, e.guide15 + 9, BACK);
  return (
    <>
      <Phone x={540} y={460} w={560} h={540} s={r(f, t - 3, t + 8, BACK)}>
        <div style={{position: 'absolute', left: 24, right: 24, top: 24, height: 110, borderRadius: 18, background: C.soft, border: `3px solid ${C.line}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Archivo', fontWeight: 900, fontSize: 30, color: C.muted}}>{platform === 'ig' ? '▶ this Reel' : '✉ my DMs'}</div>
        {f >= e.guide15 && (
          <div style={{position: 'absolute', left: 24, right: 24, top: 150, background: C.card, border: `3px solid ${C.ink}`, borderRadius: 20, padding: '14px 18px', transform: `translateY(${(1 - dm) * 50}px) scale(${lerp(0.85, 1, dm)})`, opacity: r(f, e.guide15, e.guide15 + 4), fontFamily: 'Archivo', fontWeight: 800, fontSize: 32, color: C.ink, lineHeight: 1.25}}>
            <div style={{fontSize: 22, color: C.muted, marginBottom: 4}}>DM {'·'} The Exact Method</div>
            The Limit Fix {'\u{1F447}'}
            <div style={{marginTop: 10, height: 52, borderRadius: 12, background: C.mint, border: `3px solid ${C.ink}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900}}>Get the guide</div>
          </div>
        )}
        <div style={{position: 'absolute', left: 24, right: 24, bottom: 26, height: 84, borderRadius: 99, border: `4px solid ${sent ? C.green : C.ink}`, background: C.card, display: 'flex', alignItems: 'center', padding: '0 12px 0 28px', fontFamily: 'Archivo', fontWeight: 900, fontSize: n ? 44 : 34, whiteSpace: 'nowrap', color: n ? C.ink : C.muted}}>
          {n ? kw.slice(0, n) : platform === 'ig' ? 'Add a comment…' : 'Message…'}
          {!sent && n > 0 && <span style={{width: 4, height: 46, background: C.ink, marginLeft: 4, opacity: Math.floor(f / 8) % 2}} />}
          <div style={{marginLeft: 'auto', width: 62, height: 62, borderRadius: 99, background: sent ? C.green : C.line, display: 'flex', alignItems: 'center', justifyContent: 'center', color: C.card, fontSize: 30, transform: `scale(${sent ? 1 + Math.sin(r(f, e.send15, e.send15 + 8) * Math.PI) * 0.2 : 1})`}}>{'➤'}</div>
        </div>
      </Phone>
    </>
  );
};

export const F1: React.FC<{platform: 'ig' | 'tt'; scan?: boolean; cover?: boolean}> = ({platform, scan = false}) => {
  const f = useCurrentFrame();
  const q = Q[platform];
  const M = (platform === 'ig' ? MIG : MTT) as {S: number[]};
  const T = q.TOTAL, e = q.E, s = e.s, LS = e.LS;
  const P = {f, q, platform};
  const scenes: [number, number, React.ReactNode][] = [
    [0, s['02'] - 3, <S01 {...P} />], [s['02'] - 3, s['07'] - 3, <S02 {...P} />], [s['07'] - 3, s['08'] - 3, <S07 {...P} />],
    [s['08'] - 3, s['09'] - 3, <S08 {...P} />], [s['09'] - 3, s['12'] - 3, <S09 {...P} />], [s['12'] - 3, s['13'] - 3, <S12 {...P} />],
    [s['13'] - 3, s['15'] - 3, <S13 {...P} />], [s['15'] - 3, LS, <S15 {...P} />],
  ];
  const kw = platform === 'ig' ? 'Comment LIMIT' : 'DM me LIMIT';
  const chip: [number, string, string][] = [
    [0, 'Usage limit hit', C.red], [s['02'] - 3, 'Step 1 · /usage', C.gold], [s['05'] - 3, 'Opus on everything', C.orange], [s['07'] - 3, 'Anthropic docs', C.gold],
    [s['08'] - 3, 'The fix · opusplan', C.mint], [s['09'] - 3, 'Opus plans · Sonnet builds', C.mint], [s['12'] - 3, 'Same plan', C.mint], [s['13'] - 3, 'Built into Claude Code', C.mint], [s['15'] - 3, kw, C.mint], [LS, 'Usage limit hit', C.red],
  ];
  const sPoses: [number, SPose][] = [[0, 's-finger'], [s['02'] - 3, 'sage'], [s['05'] - 3, 's-sigh'], [s['07'] - 3, 's-think'], [s['08'] - 3, 's-finger'], [s['09'] - 3, 's-check'], [s['12'] - 3, 'sage'], [s['13'] - 3, 's-finger'], [s['15'] - 3, 's-check'], [LS, 's-finger']];
  return (
    <AbsoluteFill style={{background: C.paper, backgroundImage: scan ? undefined : `radial-gradient(${C.rule} 2.2px, transparent 2.6px)`, backgroundSize: '40px 40px', overflow: 'hidden'}}>
      <Fonts />
      {!scan && <Audio src={staticFile(`f1v/final_${platform}.wav`)} />}
      {!scan && <Chip f={f} ev={chip} />}
      {!scan && <Headline f={f} at={e.fix1} />}
      {scenes.map(([a, b, node], i) => {
        if (f < a - 2 || f >= b + 4) return null;
        const o = (i === 0 ? 1 : r(f, a - 2, a + 4)) * (1 - r(f, b - 2, b + 4));
        return <div key={i} style={{position: 'absolute', inset: 0, opacity: o, transform: `translateY(${(1 - r(f, a - 2, a + 6, IO)) * (i === 0 ? 0 : 14)}px)`}}>{node}</div>;
      })}
      {f >= LS && <div style={{position: 'absolute', inset: 0, opacity: r(f, LS, T - 1, IO)}}><S01 {...P} f={0} /></div>}
      {!scan && <Meter f={f} e={e} T={T} />}
      {!scan && <Sage f={f} poses={sPoses} mouth={M.S} T={T} out={0} />}
      {!scan && <Caption f={f} q={q} />}
    </AbsoluteFill>
  );
};
export const F1Cover: React.FC = () => <F1 platform="ig" cover />;
