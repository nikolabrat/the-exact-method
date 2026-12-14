// L-3 · "I killed the token problem eating your $20 Claude plan" (LIMIT → The Limit Fix, section 03)
// Direct copy of @skillwars.ai "$20 plan dies in two days" (432k, 126x): hero kills 3 token eaters by 0.6 s, skeptic voices
// the pain, cause, "what's the fix?", the fix revealed, "like a map?", savings, "typo?", CTA. Their fix (Graphify) swapped for
// ours (a subagent file with model: haiku). Our style: M-1 system (paper, ink cards, Sage + Brick). Facts: reels/l3/facts.md.
import React from 'react';
import {AbsoluteFill, Audio, Easing, Img, interpolate, Sequence, staticFile, useCurrentFrame, random} from 'remotion';
import {ScribbleCircle} from './components/remocn/scribble-circle';
import {TrimBurst} from './components/remocn/trim-burst';
import TIG from './l3timing_ig.json';
import TTT from './l3timing_tt.json';
import MIG from './l3mouth_ig.json';
import MTT from './l3mouth_tt.json';
import EIG from './l3events_ig.json';
import ETT from './l3events_tt.json';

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
export const L3_TOTAL = {ig: Q.ig.TOTAL, tt: Q.tt.TOTAL};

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
const Headline: React.FC<{f: number; killed: number}> = ({f, killed}) => {
  const pop = Math.sin(r(f, killed, killed + 10) * Math.PI) * 0.05;
  return (
    <div style={{position: 'absolute', left: 0, top: 196, width: 1080, textAlign: 'center', color: C.ink}}>
      <div style={{fontFamily: 'Archivo', fontWeight: 900, fontSize: 86, letterSpacing: -2.6, lineHeight: 1}}>I killed the</div>
      <div style={{fontFamily: 'Newsreader', fontStyle: 'italic', fontWeight: 700, fontSize: 124, letterSpacing: -2, lineHeight: 1.02, color: C.red, transform: `scale(${1 + pop})`}}>token problem</div>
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
const BAV: Record<string, [string, string]> = {brick: ['brick-mid', 'brick-mid'], 'b-shock': ['b-shock', 'b-shock']};
const Brick: React.FC<{f: number; poses: [number, string][]; mouth: number[]; T: number; close: number}> = ({f, poses, mouth, T, close}) => {
  const {i, t, p} = pick(f, poses);
  const d = f - t;
  const pop = i > 0 && d < 6 ? 0.03 * (1 - d / 6) : 0;
  const breathe = Math.sin((2 * Math.PI * f * 4) / T + 1.3);
  const lv = f >= T - 3 ? 0 : mouth[f] ?? 0;
  const src = `brick/png/${lv === 0 || !BAV[p] ? p : BAV[p][lv === 1 ? 0 : 1]}.png`;
  const c = close > 0;
  const H = c ? 2350 : 1010, Wd = (H * 848) / 1264;
  const cx = c ? 540 : 812, top = c ? 1060 : 1112;
  const punch = c ? close : 1;
  return (
    <div style={{position: 'absolute', left: cx - Wd / 2, top: top + breathe * 2.5, width: Wd, height: H, transformOrigin: '50% 12%', transform: `scale(${punch * (1 + (c ? 0 : pop)) + breathe * 0.004})`}}>
      <Img src={staticFile(src)} style={{position: 'absolute', left: 0, top: 0, width: Wd, height: H}} />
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

// 01 · three token eaters (each wearing an Opus badge) get zapped one after another by 0.6 s (copy of the ref's laser kill)
const EATERS = [{t: 'search files', x: 590, y: 540, rot: -4}, {t: 'read logs', x: 760, y: 690, rot: 3}, {t: 'rename file', x: 610, y: 845, rot: -2}];
const S01: React.FC<SP> = ({f, q}) => {
  const e = q.E;
  const Z: number[] = e.zaps;
  return (
    <>
      <Claude x={200} y={700} d={190} s={1 + Z.reduce((a, z) => a + Math.sin(r(f, z - 3, z + 3) * Math.PI) * 0.1, 0)} spin={r(f, 0, Z[2] + 6, IO) * 120} />
      {EATERS.map((m, i) => {
        const z = Z[i];
        const beam = r(f, z - 3, z, IO) * (1 - r(f, z + 2, z + 7));
        const dead = f >= z;
        const p = r(f, z, z + 12, Easing.out(Easing.cubic));
        const shake = shakeAt(f, [z], 10);
        const ang = Math.atan2(m.y + 58 - 700, m.x - 190 - 290) * (180 / Math.PI);
        const len = Math.hypot(m.x - 190 - 290, m.y + 58 - 700);
        return (
          <React.Fragment key={i}>
            {beam > 0 && <div style={{position: 'absolute', left: 290, top: 690, width: len * beam, height: 26, borderRadius: 99, background: C.orange, border: `4px solid ${C.ink}`, transform: `rotate(${ang}deg)`, transformOrigin: '0 50%'}} />}
            {(!dead || p < 1) && (
              <div style={{position: 'absolute', left: m.x - 190 + shake, top: m.y, width: 400, height: 116, whiteSpace: 'nowrap', opacity: dead ? 1 - p : 1, transform: `rotate(${m.rot + (dead ? (random(`e${i}`) - 0.5) * 200 * p : 0)}deg) translate(${dead ? (random(`x${i}`) - 0.3) * 260 * p : 0}px, ${dead ? 90 * p * p : 0}px) scale(${dead ? 1 - 0.4 * p : 1})`, background: C.red, border: `4px solid ${C.ink}`, borderRadius: 18, boxShadow: `7px 7px 0 ${C.ink}`, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '0 20px', fontFamily: 'Archivo', fontWeight: 900, color: C.card}}>
                <div style={{fontSize: 22, opacity: 0.85}}>Token eater</div>
                <div style={{fontSize: 44, display: 'flex', alignItems: 'center', gap: 14}}>{m.t}<OpusBadge fs={22} dark /></div>
              </div>
            )}
            <Burst at={z} x={m.x + 30} y={m.y + 50} color={C.gold} reach={110} />
          </React.Fragment>
        );
      })}
      <Stamp x={640} y={640} text="KILLED" at={Math.max(e.killed, Z[2] + 8)} f={f} rot={-12} bg={C.red} fs={96} />
      {f >= e.twenty1 - 3 && (
        <Card x={650} y={760} w={470} h={210} s={r(f, e.twenty1 - 3, e.twenty1 + 6, BACK)} rot={2}>
          <div style={{padding: '18px 26px'}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 12, fontSize: 34}}><Claude x={44} y={42} d={36} /><span style={{marginLeft: 44}}>Claude Pro</span></div>
            <div style={{fontFamily: 'Newsreader', fontWeight: 800, fontSize: 96, lineHeight: 1, letterSpacing: -3, marginTop: 6}}>$20<span style={{fontFamily: 'Archivo', fontSize: 34, letterSpacing: 0, color: C.muted}}>/mo</span></div>
          </div>
          {Array.from({length: 5}, (_, i) => { const a = e.plan1 - 2 + i * 2; return f >= a ? <div key={i} style={{position: 'absolute', left: 290 + (i % 3) * 44, top: 110 - Math.floor(i / 3) * 24 - (1 - r(f, a, a + 6, BACK)) * 60, width: 60, height: 24, borderRadius: 99, background: C.gold, border: `3px solid ${C.ink}`}} /> : null; })}
        </Card>
      )}
    </>
  );
};

// 03 · the scale: one small file outweighs the draining $20 coins
const S03: React.FC<SP> = ({f, q}) => {
  const e = q.E, t = e.s['03'];
  const tip = r(f, e.file3, e.fix3 + 6, BACK);
  const ang = lerp(-10, 12, tip);
  const fileIn = r(f, e.file3 - 4, e.file3 + 4, IO);
  return (
    <>
      <div style={{position: 'absolute', left: 540, top: 600, transform: `rotate(${ang}deg) scale(${1.25 * r(f, t - 2, t + 8, BACK)})`, transformOrigin: '0 0'}}>
        <div style={{position: 'absolute', left: -360, top: -8, width: 720, height: 16, background: C.ink, borderRadius: 8}} />
        <div style={{position: 'absolute', left: -380, top: 8, width: 200, height: 120, transform: `rotate(${-ang}deg)`, transformOrigin: '50% 0'}}>
          {Array.from({length: 9}, (_, i) => <div key={i} style={{position: 'absolute', left: 10 + (i % 4) * 40, top: 84 - Math.floor(i / 4) * 26, width: 66, height: 26, borderRadius: 99, background: C.gold, border: `3px solid ${C.ink}`}} />)}
          <div style={{position: 'absolute', left: 0, top: 118, width: 200, textAlign: 'center', fontFamily: 'Archivo', fontWeight: 900, fontSize: 34, color: C.ink}}>$20 plan</div>
        </div>
        <div style={{position: 'absolute', left: 200, top: 14, width: 160, height: 120, border: `4px dashed ${C.muted}`, borderRadius: 12, opacity: 1 - fileIn, transform: `rotate(${-ang}deg)`}} />
        <div style={{position: 'absolute', left: 180, top: 8 - (1 - fileIn) * 220, width: 200, height: 150, opacity: fileIn, transform: `rotate(${-ang}deg)`, transformOrigin: '50% 0'}}>
          <div style={{position: 'absolute', left: 30, top: 0, width: 140, height: 112, background: C.card, border: `4px solid ${C.ink}`, borderRadius: 10, boxShadow: `5px 5px 0 ${C.ink}`, fontFamily: 'Plex', fontSize: 22, padding: '10px 12px', color: C.ink}}>.md<br /><span style={{color: C.green}}>haiku</span></div>
          <div style={{position: 'absolute', left: 0, top: 120, width: 200, textAlign: 'center', fontFamily: 'Archivo', fontWeight: 900, fontSize: 34, color: C.ink}}>1 file</div>
        </div>
      </div>
      <div style={{position: 'absolute', left: 540 - 60, top: 600, width: 120, height: 380, clipPath: 'polygon(50% 0, 100% 100%, 0 100%)', background: C.ink, opacity: r(f, t - 2, t + 6)}} />
      <Stamp x={720} y={955} text="fixed" at={e.fix3} f={f} rot={-6} fs={58} />
    </>
  );
};

// 04 · every chore lands on Opus: task cards pop in one by one, each stamped Opus (clean column)
const TASKS = ['search files', 'read logs', 'rename file', 'list folders'];
const S04: React.FC<SP> = ({f, q}) => {
  const t = q.E.s['04'];
  return (
    <>
      {TASKS.map((k, i) => {
        const a = t - 2 + i * 9;
        if (f < a) return null;
        const p = r(f, a, a + 8, BACK);
        return (
          <div key={i} style={{position: 'absolute', left: 540 - 260 + (i % 2 ? 40 : -40), top: 480 + i * 128, width: 520, height: 104, transform: `scale(${p}) rotate(${i % 2 ? 2 : -2}deg)`, background: C.card, border: `4px solid ${C.ink}`, borderRadius: 16, boxShadow: `7px 7px 0 ${C.ink}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 26px', fontFamily: 'Archivo', fontWeight: 900, fontSize: 46, color: C.ink}}>
            {k}<span style={{transform: `scale(${r(f, a + 4, a + 10, BACK)})`}}><OpusBadge fs={28} /></span>
          </div>
        );
      })}
    </>
  );
};

// 05-07 · model picker: default Opus; helpers fan out, all stamped Opus; the file-search helper gets the big stamp
const S05: React.FC<SP> = ({f, q}) => {
  const e = q.E, t = e.s['05'];
  const pick_ = r(f, t - 2, t + 8, BACK);
  const fan = r(f, e.help6 - 2, e.help6 + 10, IO);
  const zoom = r(f, e.search7 - 3, e.search7 + 7, IO);
  const H = [{t: 'Explore', x: 230}, {t: 'search', x: 540}, {t: 'logs', x: 850}];
  return (
    <>
      <Card x={540} y={lerp(560, 480, fan)} w={720} h={170} s={pick_ * lerp(1, 0.82, fan) * (1 - zoom * 0.25)} o={1 - zoom * 0.6}>
        <div style={{padding: '18px 28px'}}>
          <div style={{fontSize: 26, color: C.muted}}>Claude Code {'·'} /model</div>
          <div style={{display: 'flex', alignItems: 'center', gap: 16, fontSize: 64, marginTop: 4}}>Opus 5.5 <span style={{fontSize: 28, color: C.muted}}>(default)</span></div>
        </div>
      </Card>
      {f >= e.opus5 && f < e.help6 + 2 && <div style={{position: 'absolute', left: 230, top: 500}}><Sequence from={e.opus5} layout="none"><ScribbleCircle width={360} height={150} color={C.orange} strokeWidth={10} durationSteps={6} seed="opus5" /></Sequence></div>}
      {f < e.help6 + 4 && <div style={{opacity: 1 - r(f, e.help6 - 2, e.help6 + 4)}}><Claude x={540} y={860} d={150} s={r(f, t + 4, t + 14, BACK)} spin={(f - t) * 2} /></div>}
      {f >= e.help6 - 2 && H.map((h, i) => {
        const a = e.help6 + i * 4;
        const isSearch = i === 1;
        const s = r(f, a - 2, a + 8, BACK) * (isSearch ? lerp(1, 1.7, zoom) : 1 - zoom);
        const y = lerp(560, isSearch ? lerp(760, 700, zoom) : 770, fan);
        return (
          <Card key={i} x={isSearch ? lerp(h.x, 540, zoom) : h.x} y={y} w={260} h={170} s={s} rot={(i - 1) * 3}>
            <div style={{padding: '16px 20px'}}>
              <div style={{fontSize: 22, color: C.muted}}>helper</div>
              <div style={{fontSize: 40, display: 'flex', alignItems: 'center', gap: 10}}>{isSearch ? '🔍' : '·'} {h.t}</div>
            </div>
          </Card>
        );
      })}
      {[0, 1, 2].map((i) => f >= e.opus6 + i * 3 && (i !== 1 || f < e.search7) && f < e.search7 + 4 ? <Stamp key={i} x={H[i].x + 40} y={880} text="Opus" at={e.opus6 + i * 3} f={f} rot={-8} bg={C.orange} fs={36} /> : null)}
      <Stamp x={640} y={900} text="Opus" at={e.files7} f={f} rot={-10} bg={C.orange} fs={84} />
    </>
  );
};

// 08-09 · the quote from Anthropic's docs + coin columns Opus > Sonnet > Haiku
const S08: React.FC<SP> = ({f, q}) => {
  const e = q.E, t = e.s['08'];
  const col = (x: number, h: number, at: number, lab: string, c: string) => {
    const p = r(f, at - 2, at + 12, BACK);
    return (
      <div key={lab} style={{position: 'absolute', left: x - 90, top: 640, width: 180, height: 360}}>
        <div style={{position: 'absolute', left: 20, right: 20, bottom: 56, height: Math.max(0, h * p), background: `repeating-linear-gradient(0deg, ${C.gold} 0 22px, #D9A022 22px 26px)`, border: `4px solid ${C.ink}`, borderRadius: '12px 12px 4px 4px', boxShadow: `6px 6px 0 ${C.ink}`}} />
        <div style={{position: 'absolute', left: -20, right: -20, bottom: 0, height: 48, textAlign: 'center', fontFamily: 'Archivo', fontWeight: 900, fontSize: 36, color: c, opacity: r(f, at - 2, at + 4)}}>{lab}</div>
      </div>
    );
  };
  return (
    <>
      <Card x={540} y={470} w={880} h={150} s={r(f, e.anth8 - 2, e.anth8 + 8, BACK)} rot={-1}>
        <div style={{padding: '14px 26px'}}>
          <div style={{fontFamily: 'Newsreader', fontStyle: 'italic', fontWeight: 600, fontSize: 38, lineHeight: 1.15}}>{'“'}Opus costs several times more per turn than Sonnet, and Sonnet more than Haiku.{'”'}</div>
          <div style={{fontSize: 22, color: C.muted, marginTop: 4}}>Anthropic {'·'} Claude Code docs, Dec 2026</div>
        </div>
      </Card>
      {col(300, 270, e.opus8, 'Opus', C.orange)}
      {col(540, 140, e.sonnet8, 'Sonnet', C.ink)}
      {col(780, 46, e.haiku9, 'Haiku', C.green)}
      {f >= e.haiku9 && <div style={{position: 'absolute', left: 780 - 110, top: 820}}><Sequence from={e.haiku9} layout="none"><ScribbleCircle width={220} height={170} color={C.green} strokeWidth={10} durationSteps={6} seed="haiku" /></Sequence></div>}
    </>
  );
};

// 11-13 · MEET THE SUBAGENT: the file card, model: haiku types in; intern hat on the Haiku card
const FILE: [string, string][] = [['---', C.muted], ['name: chore-helper', C.card], ['description: finds files,', C.card], ['  reads logs, sums up', C.card], ['tools: Read, Grep, Glob', C.blue]];
const S11: React.FC<SP> = ({f, q}) => {
  const e = q.E, t = e.s['11'];
  const win = r(f, e.sub11 - 2, e.sub11 + 9, BACK);
  const typed = 'model: haiku';
  const n = e.keys12.filter((k: number) => f >= k).length;
  const shown = typed.slice(0, Math.round((n / Math.max(1, e.keys12.length)) * typed.length));
  const done = n >= e.keys12.length && f >= e.haiku12;
  const glow = done ? 0.5 + 0.5 * Math.sin((f - e.haiku12) * 0.2) : 0;
  const hat = r(f, e.intern13 - 3, e.intern13 + 6, BACK);
  return (
    <>
      <Burst at={e.sub11 - 1} x={540} y={720} color={C.orange} reach={260} />
      <div style={{position: 'absolute', left: 150, top: 470, width: 780, height: 430, transform: `scale(${win}) rotate(-1deg)`, background: C.term, border: `4px solid ${C.ink}`, borderRadius: 18, overflow: 'hidden', boxShadow: `10px 10px 0 rgba(24,23,20,0.25)`}}>
        <div style={{height: 46, background: C.termBar, display: 'flex', alignItems: 'center', padding: '0 18px', gap: 10}}>
          {['#D9534A', '#F2B632', '#6BE0A0'].map((c) => <span key={c} style={{width: 16, height: 16, borderRadius: 99, background: c, opacity: 0.85}} />)}
          <span style={{fontFamily: 'Plex', fontSize: 22, color: '#A8A294', marginLeft: 'auto', marginRight: 'auto', transform: 'translateX(-30px)'}}>.claude/agents/chore-helper.md</span>
        </div>
        <div style={{padding: '16px 28px'}}>
          {FILE.map(([txt, col], i) => <div key={i} style={{fontFamily: 'Plex', fontSize: 32, lineHeight: '46px', whiteSpace: 'pre', color: col}}>{txt}</div>)}
          <div style={{fontFamily: 'Plex', fontSize: 40, lineHeight: '56px', whiteSpace: 'pre', color: C.mint, marginTop: 4, borderRadius: 8, padding: '0 10px', margin: '4px -10px 0', background: `rgba(107,224,160,${0.12 + glow * 0.2})`, outline: f >= e.line12 ? `3px solid rgba(107,224,160,${0.4 + glow * 0.6})` : 'none'}}>
            {shown}{!done && f >= e.line12 && <span style={{display: 'inline-block', width: 4, height: 42, background: C.mint, marginLeft: 3, opacity: Math.floor(f / 8) % 2, verticalAlign: -6}} />}
          </div>
        </div>
      </div>
      {done && f < e.intern13 - 2 && <div style={{position: 'absolute', left: 420, top: 770}}><Sequence from={e.haiku12} layout="none"><ScribbleCircle width={360} height={130} color={C.mint} strokeWidth={10} durationSteps={6} seed="model" /></Sequence></div>}
      {f >= e.intern13 - 3 && (
        <div style={{position: 'absolute', left: 800, top: 880, transform: `translateY(${(1 - hat) * -200}px) rotate(${lerp(-30, 8, hat)}deg)`, opacity: r(f, e.intern13 - 3, e.intern13)}}>
          <Pill x={0} y={0} bg={C.gold} fg={C.ink} fs={40} rot={0}>{'🎓'} intern</Pill>
        </div>
      )}
    </>
  );
};

// 14-16 · two lanes: chores pour into Haiku, a tall log pile lands there, one short note slides to Opus
const CHORES = ['find files', 'read logs', 'search code', 'list folders', 'scan output', 'read docs'];
const S14: React.FC<SP> = ({f, q}) => {
  const e = q.E, t = e.s['14'];
  const lanes = r(f, t - 2, t + 8, BACK);
  const pile = r(f, e.messy15 - 2, e.messy15 + 10, Easing.bounce);
  const note = r(f, e.sum16 + 2, e.opus16 + 6, IO);
  const lane = (x: number, lab: string, c: string, w = 400) => (
    <div style={{position: 'absolute', left: x - w / 2, top: 470, width: w, height: 540, transform: `scale(${lanes})`, transformOrigin: '50% 0', border: `4px dashed ${C.ink}`, borderRadius: 22, background: 'rgba(252,251,247,0.5)'}}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 14, textAlign: 'center', fontFamily: 'Archivo', fontWeight: 900, fontSize: 44, color: c}}>{lab}</div>
    </div>
  );
  return (
    <>
      {lane(300, 'Haiku', C.green, 440)}
      {lane(800, 'Opus', C.orange, 340)}
      {CHORES.map((c, i) => {
        const a = e.chips14[i];
        if (f < a - 4) return null;
        const p = r(f, a - 4, a + 6, BACK);
        return <div key={i} style={{position: 'absolute', left: lerp(540, 100, p), top: lerp(500, 550 + i * 62, p), width: 380, height: 54, transform: `rotate(${(random(`c${i}`) - 0.5) * 6}deg)`, background: C.card, border: `3px solid ${C.ink}`, borderRadius: 12, display: 'flex', alignItems: 'center', padding: '0 16px', fontFamily: 'Archivo', fontWeight: 900, fontSize: 30, color: C.ink, opacity: 1 - r(f, e.messy15 - 4, e.messy15 + 2) * 0.6}}>{'✓'} {c}</div>;
      })}
      <Card x={800} y={600} w={280} h={110} s={lanes} rot={2}><div style={{padding: '14px 18px', fontSize: 34}}>hard thinking</div></Card>
      {f >= e.messy15 - 2 && (
        <div style={{position: 'absolute', left: 120, top: lerp(-300, 560, pile), width: 360}}>
          {Array.from({length: 7}, (_, i) => <div key={i} style={{position: 'absolute', left: (random(`l${i}`) - 0.5) * 30, top: i * 34, width: 340, height: 40, background: C.term, border: `3px solid ${C.ink}`, borderRadius: 6, fontFamily: 'Plex', fontSize: 18, color: '#A8A294', padding: '6px 12px', transform: `rotate(${(random(`r${i}`) - 0.5) * 8}deg)`, whiteSpace: 'nowrap', overflow: 'hidden'}}>{`[log] ${['GET /api 200 12ms', 'grep: 214 matches', 'ok  build 3.4s', 'warn: deprecated', 'read 1,920 lines', 'GET /auth 304', 'tests: 48 passed'][i]}`}</div>)}
        </div>
      )}
      {f >= e.sum16 && (
        <div style={{position: 'absolute', left: lerp(240, 680, note), top: lerp(820, 760, note) - Math.sin(note * Math.PI) * 120, width: 240, height: 96, transform: `rotate(${lerp(-6, 3, note)}deg) scale(${r(f, e.sum16, e.sum16 + 6, BACK)})`, background: C.mint, border: `4px solid ${C.ink}`, borderRadius: 14, boxShadow: `6px 6px 0 ${C.ink}`, fontFamily: 'Archivo', fontWeight: 900, fontSize: 30, color: C.ink, padding: '10px 16px', lineHeight: 1.1}}>summary:<br /><span style={{fontWeight: 600, fontSize: 26}}>3 files, line 42</span></div>
      )}
    </>
  );
};

// 18 · same plan, the bar barely moves while chores tick by; the wall far away
const S18: React.FC<SP> = ({f, q}) => {
  const e = q.E, t = e.s['17'];
  const inn = r(f, t - 2, t + 8, BACK);
  const ticks = e.ticks18.filter((k: number) => f >= k).length;
  const fill = 0.12 + ticks * 0.012;
  const wall = r(f, e.wall18 - 3, e.wall18 + 6, BACK);
  return (
    <>
      <Card x={540} y={480} w={900} h={200} s={inn}>
        <div style={{padding: '18px 28px'}}>
          <div style={{display: 'flex', justifyContent: 'space-between', fontSize: 36}}><span>Same $20 plan</span><span style={{color: C.muted, fontSize: 28}}>weekly limit</span></div>
          <div style={{marginTop: 18, height: 56, borderRadius: 99, border: `4px solid ${C.ink}`, background: C.soft, overflow: 'hidden'}}>
            <div style={{width: `${fill * 100}%`, height: '100%', background: C.mint, borderRight: `4px solid ${C.ink}`}} />
          </div>
        </div>
      </Card>
      <div style={{position: 'absolute', left: 80, top: 760, display: 'flex', flexWrap: 'wrap', gap: 14, width: 680}}>
        {CHORES.slice(0, ticks).map((c, i) => <span key={i} style={{transform: `scale(${r(f, e.ticks18[i], e.ticks18[i] + 6, BACK)})`, background: C.card, border: `4px solid ${C.ink}`, borderRadius: 12, boxShadow: `4px 4px 0 ${C.ink}`, padding: '8px 16px', fontFamily: 'Archivo', fontWeight: 900, fontSize: 38, color: C.ink}}>{'✓'} {c}</span>)}
      </div>
      {f >= e.wall18 - 3 && (
        <div style={{position: 'absolute', left: 900, top: 760, transform: `scale(${wall * 1.05})`, transformOrigin: '50% 100%'}}>
          {Array.from({length: 12}, (_, i) => <div key={i} style={{position: 'absolute', left: (i % 3) * 60 + (Math.floor(i / 3) % 2) * 30 - 90, top: Math.floor(i / 3) * 34, width: 58, height: 32, background: C.red, border: `3px solid ${C.ink}`, borderRadius: 4}} />)}
          <div style={{position: 'absolute', left: -110, top: 150, width: 220, textAlign: 'center', fontFamily: 'Archivo', fontWeight: 900, fontSize: 34, color: C.ink}}>the wall</div>
        </div>
      )}
      {f >= e.wall18 && <Pill x={600} y={715} s={r(f, e.wall18, e.wall18 + 8, BACK)} bg={C.green} fs={36} rot={-3}>{'⟶'} way more room</Pill>}
    </>
  );
};

// 20-21 · CTA: type the keyword, the DM lands with the file
const S20: React.FC<SP> = ({f, q, platform}) => {
  const e = q.E, t = e.s['20'];
  const kw = 'LIMIT';
  const n = e.keys20.filter((k: number) => f >= k).length;
  const sent = f >= e.send20;
  const dm = r(f, e.dm21, e.dm21 + 9, BACK);
  return (
    <>
      <Phone x={490} y={476} w={500} h={528} s={r(f, t - 3, t + 8, BACK)}>
        <div style={{position: 'absolute', left: 24, right: 24, top: 24, height: 120, borderRadius: 18, background: C.soft, border: `3px solid ${C.line}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Archivo', fontWeight: 900, fontSize: 30, color: C.muted}}>{platform === 'ig' ? '▶ this Reel' : '✉ my DMs'}</div>
        {f >= e.dm21 && (
          <div style={{position: 'absolute', left: 24, right: 24, top: 164, background: C.card, border: `3px solid ${C.ink}`, borderRadius: 20, padding: '14px 18px', transform: `translateY(${(1 - dm) * 50}px) scale(${lerp(0.85, 1, dm)})`, opacity: r(f, e.dm21, e.dm21 + 4), fontFamily: 'Archivo', fontWeight: 800, fontSize: 32, color: C.ink, lineHeight: 1.25}}>
            <div style={{fontSize: 22, color: C.muted, marginBottom: 4}}>DM {'·'} The Exact Method</div>
            The subagent file {'\u{1F447}'}
            <div style={{marginTop: 10, height: 52, borderRadius: 12, background: C.mint, border: `3px solid ${C.ink}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900}}>Get the guide</div>
          </div>
        )}
        <div style={{position: 'absolute', left: 24, right: 24, bottom: 26, height: 84, borderRadius: 99, border: `4px solid ${sent ? C.green : C.ink}`, background: C.card, display: 'flex', alignItems: 'center', padding: '0 12px 0 28px', fontFamily: 'Archivo', fontWeight: 900, fontSize: n ? 44 : 34, whiteSpace: 'nowrap', color: n ? C.ink : C.muted}}>
          {n ? kw.slice(0, n) : platform === 'ig' ? 'Add a comment…' : 'Message…'}
          {!sent && n > 0 && <span style={{width: 4, height: 46, background: C.ink, marginLeft: 4, opacity: Math.floor(f / 8) % 2}} />}
          <div style={{marginLeft: 'auto', width: 62, height: 62, borderRadius: 99, background: sent ? C.green : C.line, display: 'flex', alignItems: 'center', justifyContent: 'center', color: C.card, fontSize: 30, transform: `scale(${sent ? 1 + Math.sin(r(f, e.send20, e.send20 + 8) * Math.PI) * 0.2 : 1})`}}>{'➤'}</div>
        </div>
      </Phone>
      <Stamp x={890} y={760} text={<>free<br />guide</>} at={e.file21} f={f} rot={7} bg={C.mint} fg={C.ink} fs={34} />
    </>
  );
};

export const L3: React.FC<{platform: 'ig' | 'tt'; scan?: boolean; cover?: boolean}> = ({platform, scan = false}) => {
  const f = useCurrentFrame();
  const q = Q[platform];
  const M = (platform === 'ig' ? MIG : MTT) as {S: number[]; B: number[]};
  const T = q.TOTAL, e = q.E, s = e.s, LS = e.LS;
  const P = {f, q, platform};
  const scenes: [number, number, React.ReactNode][] = [
    [0, s['02'] - 3, <S01 {...P} />], [s['03'] - 3, s['04'] - 3, <S03 {...P} />], [s['04'] - 3, s['05'] - 3, <S04 {...P} />],
    [s['05'] - 3, s['08'] - 3, <S05 {...P} />], [s['08'] - 3, s['10'] - 3, <S08 {...P} />], [s['11'] - 3, s['14'] - 3, <S11 {...P} />],
    [s['14'] - 3, s['17'], <S14 {...P} />], [s['17'], s['20'] - 3, <S18 {...P} />], [s['20'] - 3, LS, <S20 {...P} />],
  ];
  const closeRanges: [number, number][] = e.close as any;
  let close = 0;
  closeRanges.forEach(([a, b]) => { if (f >= a && f < b) close = 1 + 0.07 * (1 - r(f, a, a + 7, OUT)); });
  const inClose = close > 0;
  const kw = platform === 'ig' ? 'Comment LIMIT' : 'DM me LIMIT';
  const chip: [number, string, string][] = [
    [0, 'Claude Pro · $20/mo', C.red], [s['03'] - 3, 'One small file', C.mint], [s['05'] - 3, 'Default: Opus 5.5', C.orange], [s['08'] - 3, 'Anthropic docs', C.gold],
    [s['11'] - 3, 'The fix: a subagent', C.mint], [s['14'] - 3, 'Haiku does the chores', C.mint], [s['17'], 'Same $20 plan', C.mint], [s['20'] - 3, kw, C.mint], [LS, 'Claude Pro · $20/mo', C.red],
  ];
  const sPoses: [number, SPose][] = [[0, 's-finger'], [s['03'] - 3, 'sage'], [s['05'] - 3, 's-check'], [s['08'] - 3, 's-think'], [s['11'] - 3, 's-finger'], [s['14'] - 3, 's-check'], [s['18'] - 3, 'sage'], [s['20'] - 3, 's-finger'], [LS, 's-finger']];
  const SM: Record<string, number[]> = e.small as any;
  const bPoses: [number, string][] = [[0, 'b-arms'], [closeRanges[0][0], 'brick'], [closeRanges[0][1], 'b-shrug'], [SM['04'][0], 'b-think'], [s['05'] - 3, 'b-arms'], [s['08'] - 3, 'b-shock'], [closeRanges[1][0], 'brick'], [closeRanges[1][1], 'b-think'], [SM['13'][0], 'b-hips'], [s['14'] - 3, 'b-catch'], [SM['17'][0], 'b-phone'], [SM['19'][0], 'b-think'], [s['20'] - 3, 'b-arms'], [LS, 'b-arms']];
  const bubbles: [string, string][] = [['02', '2 DAYS?!'], ['10', 'THE FIX?']];
  const smallB: [string, string][] = [['04', 'Why so fast?'], ['13', 'An intern?'], ['17', 'My $20?'], ['19', 'Too easy?']];
  return (
    <AbsoluteFill style={{background: C.paper, backgroundImage: scan ? undefined : `radial-gradient(${C.rule} 2.2px, transparent 2.6px)`, backgroundSize: '40px 40px', overflow: 'hidden'}}>
      <Fonts />
      {!scan && <Audio src={staticFile(`l3v/final_${platform}.wav`)} />}
      {!scan && <Chip f={f} ev={chip} />}
      {!scan && <Headline f={f} killed={e.killed} />}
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
      {!inClose && smallB.map(([id, txt]) => {
        const [a, b] = SM[id];
        if (f < a || f >= b) return null;
        return <div key={id} style={{opacity: 1 - r(f, b - 4, b)}}><Bubble f={f} at={a + 1} text={txt} x={520} y={1178} fs={44} /></div>;
      })}
      {!scan && <Caption f={f} q={q} />}
    </AbsoluteFill>
  );
};
export const L3Cover: React.FC = () => <L3 platform="ig" cover />;
