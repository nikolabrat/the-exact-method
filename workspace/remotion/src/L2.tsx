// L-2 · "Your limit isn't the problem" (LIMIT → The Limit Fix, section 04 /advisor)
// Remix of our own L-1 (itself a copy of @chenbuildsai 276k): six scenes, one headline each, paper props in the middle,
// caption in its own band above Sage's head, presenter in the corner. Only the content changes.
// Facts: code.claude.com/docs/en/advisor (checked 8 Dec 2026): `/advisor opus`, "Advisor set to" + model name,
// Sonnet main + Opus advisor = Sonnet does routine work and escalates planning, ambiguous failures and completion checks to Opus.
import React from 'react';
import {AbsoluteFill, Audio, Easing, Img, interpolate, Sequence, staticFile, useCurrentFrame, random} from 'remotion';
import TIG from './l2timing_ig.json';
import TTT from './l2timing_tt.json';
import MIG from './l2mouth_ig.json';
import MTT from './l2mouth_tt.json';
import EIG from './l2events_ig.json';
import ETT from './l2events_tt.json';

const C = {paper: '#E9E5DA', rule: '#D7D1C3', card: '#FCFBF7', ink: '#181714', mint: '#6BE0A0', gold: '#F2B632', goldD: '#B98512', blue: '#8FB8E8', blueD: '#3E6FA8', red: '#D9534A', muted: '#7A7468', green: '#2F7A52', line: '#DCD7CB', soft: '#F1EEE4', term: '#1C1B19', termBar: '#2B2926', orange: '#D97757'};
const OUT = Easing.bezier(0.42, 0, 0.18, 1);
const IO = Easing.bezier(0.65, 0, 0.35, 1);
const BACK = Easing.out(Easing.back(1.7));
const r = (f: number, a: number, b: number, e = OUT) => interpolate(f, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: e});
const STAGE = 1.25;
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const lin = (f: number, xs: number[], ys: number[]) => interpolate(f, xs, ys, {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
// layout: caption band (reserved, nothing from the scenes may enter) sits right above Sage's head (head top y = 1130)
export const BAND = {top: 1016, bottom: 1126};

type W = {w: string; s: number; e: number};
type Line = {id: string; start: number; end: number; words: W[]};
type T = {lines: Line[]; end: number; total: number};
type EV = typeof EIG;

const prep = (t: T, E: EV) => {
  const CH: {words: W[]; from: number}[] = [];
  t.lines.forEach((l) => {
    let cur: W[] = [];
    l.words.forEach((w, i) => {
      cur.push(w);
      if (cur.length === 3 || /[.,:]$/.test(w.w) || i === l.words.length - 1) { CH.push({words: cur, from: cur[0].s - 1}); cur = []; }
    });
  });
  CH[0].from = 0;
  return {TOTAL: t.total, CH, E, s: E.s};
};
const Q = {ig: prep(TIG as T, EIG), tt: prep(TTT as T, ETT as any)};
type QT = ReturnType<typeof prep>;
export const L2_TOTAL = {ig: Q.ig.TOTAL, tt: Q.tt.TOTAL};

const Fonts: React.FC = () => (
  <style>{`
@font-face{font-family:Archivo;src:url(${staticFile('archivo-variable.woff2')}) format('woff2');font-weight:100 900;font-stretch:62% 125%}
@font-face{font-family:Newsreader;src:url(${staticFile('newsreader-variable.woff2')}) format('woff2');font-weight:200 800;font-style:normal italic}
@font-face{font-family:Plex;src:url(${staticFile('plex-mono-500.woff2')}) format('woff2');font-weight:500}
`}</style>
);

// ---------- captions: max 3 words, own band above Sage's head, instant swap (no crossfade), never later than the word ----------
const Caption: React.FC<{f: number; q: QT}> = ({f, q}) => {
  const LS = q.TOTAL - 8;
  if (f >= LS) {
    // seamless loop: same picture as frame 0 (first chunk, nothing lit)
    return <CapChunk c={q.CH[0]} f={-1} />;
  }
  let ci = 0;
  q.CH.forEach((c, i) => { if (f >= c.from) ci = i; });
  return <CapChunk c={q.CH[ci]} f={f} />;
};
const CapChunk: React.FC<{c: {words: W[]}; f: number}> = ({c, f}) => (
  <div style={{position: 'absolute', left: 0, width: 1080, top: BAND.top + 20, height: 76, display: 'flex', justifyContent: 'center', alignItems: 'center', columnGap: 16, whiteSpace: 'nowrap'}}>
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

// ---------- Sage (N-9 system) ----------
type Pose = 'sage' | 's-check' | 's-finger' | 's-sigh' | 's-think';
const MOUTH: Record<Pose, number> = {sage: 162.5, 's-check': 169.0, 's-finger': 205.5, 's-sigh': 195.0, 's-think': 156.5};
const Sage: React.FC<{f: number; poses: [number, Pose][]; mouth: number[]; T: number}> = ({f, poses, mouth, T}) => {
  let idx = 0;
  poses.forEach(([t], i) => { if (f >= t) idx = i; });
  const [t0, p] = poses[idx];
  const d = f - t0;
  const pop = idx > 0 && d < 6 ? 0.035 * (1 - d / 6) : 0;
  const breathe = Math.sin((2 * Math.PI * f * 4) / T);
  const k = 0.95, H = 1121 * k, ax = 845, top = 1130;
  const lv = f >= T - 3 ? 0 : mouth[f] ?? 0;
  const src = lv === 0 ? `sage/${p}.png` : lv === 1 ? `sage/${p}-mid.png` : `sage/${p}-open.png`;
  return (
    <div style={{position: 'absolute', left: ax - MOUTH[p] * k, top: top + breathe * 2.5, width: 700, height: H, transformOrigin: `${MOUTH[p] * k}px ${H * 0.45}px`, transform: `scale(${1 + pop + breathe * 0.004})`}}>
      <Img src={staticFile(src)} style={{position: 'absolute', left: 0, top: 0, height: H}} />
    </div>
  );
};

// ---------- headline per scene (one short headline, one coloured word) ----------
const HEADS: [string, string, string, number][] = [
  ['Opus burns your ', 'limit', '', 84],
  ['Built in, just ', 'off', '', 84],
  ['Sonnet takes the ', 'chores', '', 70],
  ['Hard part? ', 'Ask', ' Opus', 84],
  ['Opus makes the ', 'hard', ' calls', 76],
  ['The full ', 'setup', '', 84],
];
const Headline: React.FC<{f: number; q: QT; cover?: boolean}> = ({f, q, cover}) => {
  const starts = q.s;
  let i = 0;
  starts.forEach((s, k) => { if (f >= s - 2) i = k; });
  const back = r(f, q.E.LS, q.TOTAL - 1, IO);
  const t0 = starts[i] - 2;
  const inP = i === 0 ? 1 : r(f, t0, t0 + 7, IO);
  const prevI = Math.max(0, i - 1);
  const mark = cover ? 1 : i === 0 ? r(f, 2, 14, IO) : r(f, t0 + 5, t0 + 15, IO);
  const view = (k: number, o: number, y: number, m: number) => {
    const sz = HEADS[k][3];
    return (
      <div style={{position: 'absolute', left: 0, width: 1080, textAlign: 'center', top: 0, opacity: o, transform: `translateY(${y}px)`, fontFamily: 'Archivo', fontWeight: 900, fontSize: sz, letterSpacing: -2.5 * (sz / 84), color: C.ink, whiteSpace: 'nowrap', lineHeight: 1}}>
        {HEADS[k][0]}
        <span style={{position: 'relative', display: 'inline-block'}}>
          <span style={{position: 'absolute', left: -8, right: -8, top: sz * 0.17, height: sz * 0.83, background: k === 0 ? 'transparent' : C.mint, borderRadius: 10, transformOrigin: 'left', transform: `scaleX(${m})`}} />
          <span style={{position: 'relative', fontFamily: 'Newsreader', fontStyle: 'italic', fontWeight: 700, letterSpacing: -1, color: k === 0 ? C.red : C.ink}}>{HEADS[k][1]}</span>
        </span>
        {HEADS[k][2]}
      </div>
    );
  };
  return (
    <div style={{position: 'absolute', left: 0, top: 236, width: 1080, height: 120}}>
      {i > 0 && inP < 1 && view(prevI, 1 - inP, -16 * inP, 1)}
      {back > 0 ? <>{view(i, 1 - back, 0, mark)}{view(0, back, 0, cover ? 1 : 1 - back)}</> : view(i, inP, (1 - inP) * 16, mark)}
    </div>
  );
};

// ---------- status chip ----------
const Chip: React.FC<{f: number; ev: [number, string, string][]}> = ({f, ev}) => {
  let i = 0;
  ev.forEach(([t], k) => { if (f >= t) i = k; });
  const [t, label, col] = ev[i];
  const lastEv = i === ev.length - 1;
  const p = i === 0 ? 1 : r(f, t, t + (lastEv ? 6 : 8), IO);
  const prev = i > 0 ? ev[i - 1] : ev[0];
  const pop = i > 0 && !lastEv ? Math.sin(r(f, t, t + 10) * Math.PI) : 0;
  const txt: React.CSSProperties = {gridArea: '1 / 1', fontFamily: 'Archivo', fontWeight: 900, fontSize: 34, letterSpacing: 1.2, color: C.card, whiteSpace: 'nowrap', lineHeight: '60px'};
  return (
    <div style={{position: 'absolute', left: 44, top: 150, transform: `scale(${1 + pop * 0.06})`, transformOrigin: 'left center', display: 'flex', alignItems: 'center', gap: 14, background: C.ink, borderRadius: 999, padding: '0 28px 0 20px', height: 60}}>
      <span style={{width: 22, height: 22, borderRadius: 99, background: col}} />
      <span style={{display: 'grid', overflow: 'hidden', height: 60}}>
        {p < 1 && <span style={{...txt, transform: `translateY(${-p * 60}px)`, opacity: 1 - p}}>{prev[1]}</span>}
        <span style={{...txt, transform: `translateY(${(1 - p) * 60}px)`}}>{label}</span>
      </span>
    </div>
  );
};

// ---------- props ----------
// coin with bites taken out of its edge (bites = circles masked out)
const Coin: React.FC<{x: number; y: number; d: number; label: string; sub?: string; col: string; dark: string; bites?: number; seed?: string; s?: number; rot?: number}> = ({x, y, d, label, sub, col, dark, bites = 0, seed = 'c', s = 1, rot = 0}) => {
  const n = Math.floor(bites), part = bites - n;
  const holes = Array.from({length: Math.ceil(bites)}, (_, i) => {
    const a = -0.6 + i * 0.95 + random(`${seed}a${i}`) * 0.3;
    const rr = d * (0.17 + random(`${seed}r${i}`) * 0.06) * (i < n ? 1 : part);
    return {cx: d / 2 + Math.cos(a) * d * 0.5, cy: d / 2 + Math.sin(a) * d * 0.5, rr};
  });
  const id = `m${seed}`;
  return (
    <div style={{position: 'absolute', left: x - d / 2, top: y - d / 2, width: d, height: d, transform: `scale(${s}) rotate(${rot}deg)`}}>
      <svg width={d} height={d} style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
        <defs><mask id={id}><rect width={d} height={d} fill="#fff" />{holes.map((h, i) => <circle key={i} cx={h.cx} cy={h.cy} r={h.rr} fill="#000" />)}</mask></defs>
        <g mask={`url(#${id})`}>
          <circle cx={d / 2} cy={d / 2 + 10} r={d / 2 - 4} fill={dark} />
          <circle cx={d / 2} cy={d / 2} r={d / 2 - 4} fill={col} stroke={C.ink} strokeWidth={5} />
          <circle cx={d / 2} cy={d / 2} r={d * 0.38} fill="none" stroke={dark} strokeWidth={4} opacity={0.55} />
        </g>
      </svg>
      <div style={{position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
        <div style={{fontFamily: 'Newsreader', fontWeight: 800, fontSize: d * 0.2, color: C.ink, lineHeight: 1}}>{label}</div>
        {sub && <div style={{fontFamily: 'Archivo', fontWeight: 900, fontSize: d * 0.09, color: C.ink, marginTop: 6, opacity: 0.75}}>{sub}</div>}
      </div>
    </div>
  );
};
const Note: React.FC<{x: number; y: number; text: string; rot?: number; s?: number; o?: number; w?: number; bg?: string}> = ({x, y, text, rot = 0, s = 1, o = 1, w = 190, bg = C.card}) => (
  <div style={{position: 'absolute', left: x - w / 2, top: y - 34, width: w, height: 68, opacity: o, transform: `rotate(${rot}deg) scale(${s})`, background: bg, border: `3px solid ${C.ink}`, borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Plex', fontSize: 26, color: C.ink, whiteSpace: 'nowrap'}}>
    <span style={{position: 'absolute', top: -14, left: '50%', marginLeft: -36, width: 72, height: 24, background: 'rgba(240,226,190,0.85)', border: '1px solid rgba(160,140,100,0.4)', transform: 'rotate(-4deg)'}} />
    {text}
  </div>
);
const Pill: React.FC<{x: number; y: number; children: React.ReactNode; s?: number; o?: number; bg?: string; fg?: string; rot?: number; fs?: number}> = ({x, y, children, s = 1, o = 1, bg = C.ink, fg = C.card, rot = 0, fs = 40}) => (
  <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) rotate(${rot}deg) scale(${s})`, opacity: o, background: bg, color: fg, fontFamily: 'Archivo', fontWeight: 900, fontSize: fs, padding: '10px 26px', borderRadius: 12, whiteSpace: 'nowrap', border: `3px solid ${C.ink}`}}>{children}</div>
);
const Stamp: React.FC<{x: number; y: number; text: string; at: number; f: number; rot?: number; bg?: string; fg?: string; fs?: number}> = ({x, y, text, at, f, rot = -8, bg = C.green, fg = C.card, fs = 40}) => {
  if (f < at) return null;
  const p = r(f, at, at + 8, BACK);
  return <Pill x={x} y={y} s={lerp(1.8, 1, p)} o={r(f, at, at + 3)} bg={bg} fg={fg} rot={rot} fs={fs}>{text}</Pill>;
};
const Usage: React.FC<{x: number; y: number; pct: number; w?: number; o?: number}> = ({x, y, pct, w = 620, o = 1}) => {
  const col = pct > 50 ? C.green : pct > 30 ? C.gold : C.red;
  return (
    <div style={{position: 'absolute', left: x - w / 2, top: y, width: w, opacity: o, background: C.card, border: `4px solid ${C.ink}`, borderRadius: 18, padding: '18px 24px'}}>
      <div style={{display: 'flex', justifyContent: 'space-between', fontFamily: 'Archivo', fontWeight: 900, fontSize: 32, color: C.ink}}>
        <span>Plan usage left</span><span style={{color: col}}>{Math.round(pct)}%</span>
      </div>
      <div style={{marginTop: 12, height: 26, borderRadius: 99, background: C.soft, border: `3px solid ${C.ink}`, overflow: 'hidden'}}>
        <div style={{width: `${pct}%`, height: '100%', background: col}} />
      </div>
    </div>
  );
};
// a note that flies from a to b between t0 and t1 (arc)
const fly = (f: number, t0: number, t1: number, a: [number, number], b: [number, number], lift = 120) => {
  const p = r(f, t0, t1, IO);
  return {x: lerp(a[0], b[0], p), y: lerp(a[1], b[1], p) - Math.sin(p * Math.PI) * lift, p};
};

// ---------- extra props ----------
const Card: React.FC<{x: number; y: number; w: number; s?: number; o?: number; children: React.ReactNode}> = ({x, y, w, s = 1, o = 1, children}) => (
  <div style={{position: 'absolute', left: x - w / 2, top: y, width: w, opacity: o, transform: `scale(${s})`, transformOrigin: '50% 0%', background: C.card, border: `4px solid ${C.ink}`, borderRadius: 18, padding: '16px 24px', fontFamily: 'Archivo', fontWeight: 900, fontSize: 34, color: C.ink}}>{children}</div>
);
const Badge: React.FC<{x: number; y: number; text: string; s?: number}> = ({x, y, text, s = 1}) => (
  <div style={{position: 'absolute', left: x - 150, top: y - 30, width: 300, height: 60, transform: `scale(${s})`, background: C.card, border: `3px solid ${C.ink}`, borderRadius: 10, display: 'flex', alignItems: 'center', gap: 14, padding: '0 20px', fontFamily: 'Archivo', fontWeight: 900, fontSize: 30, color: C.ink}}>
    <span style={{color: C.green, fontSize: 34}}>{'✓'}</span>{text}
  </div>
);
const Arrow: React.FC<{d: string; p: number; col?: string; dash?: boolean; head: [number, number, number]}> = ({d, p, col = C.ink, dash, head}) => (
  <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
    <path d={d} fill="none" stroke={col} strokeWidth={8} strokeLinecap="round" pathLength={1} strokeDasharray={dash ? '0.04 0.035' : '1'} strokeDashoffset={dash ? 0 : 1 - p} style={dash ? {clipPath: `inset(0 ${(1 - p) * 100}% 0 0)`} : undefined} />
    {p > 0.92 && <polygon points="-20,-16 12,0 -20,16" fill={col} transform={`translate(${head[0]},${head[1]}) rotate(${head[2]})`} />}
  </svg>
);
const shakeAt = (f: number, ats: number[], amp = 5) => ats.reduce((a, t) => a + Math.sin(r(f, t, t + 9) * Math.PI * 3) * amp * (1 - r(f, t, t + 9)) * (f >= t ? 1 : 0), 0);

// ---------- scenes (stage = y 400..880 so that, scaled 1.25, nothing passes y 1010) ----------
const S1: React.FC<{f: number; q: QT; part?: 'stage' | 'low'}> = ({f, q, part = 'stage'}) => {
  const e = q.E.s1, L = e.land;
  const bite = lin(f, [4, 12, 20, 28, 36, 45, L[0], L[1], L[2], L[3]], [0, 1, 2, 3, 4, 4.6, 5.2, 5.8, 6.3, 6.8]);
  const pct = lin(f, [0, 4, 12, 20, 28, 36, 45, L[0], L[1], L[2], L[3], e.ones + 4], [100, 100, 92, 77, 63, 48, 40, 32, 22, 14, 6, 0]);
  if (part === 'low') return <Usage x={330} y={0} w={560} pct={pct} />;
  const crunch = f >= 4 && f < 46 ? Math.sin(f * 1.7) * 3 * (1 - r(f, 36, 46)) : 0;
  const shake = shakeAt(f, L, 5);
  const names = ['rename file', 'read logs', 'list folder', 'format code'];
  const from: [number, number][] = [[220, 440], [860, 450], [220, 560], [860, 600]];
  const to: [number, number][] = [[450, 505], [645, 522], [440, 708], [640, 716]];
  const rot = [-8, 6, -4, 7];
  return (
    <>
      <div style={{position: 'absolute', inset: 0, transform: `translateX(${crunch + shake}px)`}}>
        <Coin x={540} y={610} d={380} label="Opus" sub="5.5" col={C.gold} dark={C.goldD} bites={bite} seed="op" />
        {names.map((n, i) => {
          if (f < L[i] - 12) return null;
          const t = fly(f, L[i] - 12, L[i], from[i], to[i], 70);
          return <Note key={i} x={t.x} y={t.y} text={n} rot={lerp(rot[i] * 2, rot[i], t.p)} o={r(f, L[i] - 12, L[i] - 8)} />;
        })}
      </div>
      <Pill x={540} y={830} bg={pct <= 15 ? C.red : C.ink}>limit <span style={{display: 'inline-block', minWidth: 58, textAlign: 'right'}}>{Math.round(pct)}</span>%</Pill>
      <Stamp x={790} y={485} text="RAN OUT" at={e.ones} f={f} rot={8} bg={C.red} />
    </>
  );
};

const S2: React.FC<{f: number; q: QT; part?: 'stage' | 'low'}> = ({f, q, part = 'stage'}) => {
  const e = q.E.s2, t = q.s[1];
  if (part === 'low') return <Card x={330} y={0} w={560} s={r(f, e.called, e.called + 8, BACK)} o={r(f, e.called, e.called + 3)}>Claude decides when to ask</Card>;
  const on = r(f, e.turn, e.turn + 8, BACK);
  const hi = r(f, e.fix, e.fix + 8);
  const row = (label: string, y: number, right: React.ReactNode, hl = false) => (
    <div style={{position: 'absolute', left: 30, right: 30, top: y, height: 78, borderRadius: 14, border: `4px solid ${hl ? C.ink : 'transparent'}`, background: hl ? `rgba(107,224,160,${0.35 * hi})` : 'transparent', boxShadow: hl ? `0 0 0 ${hi * 0}px ${C.mint}` : undefined, display: 'flex', alignItems: 'center', padding: '0 22px', fontFamily: 'Archivo', fontWeight: 900, fontSize: 38, color: C.ink, borderTop: hl ? undefined : `2px solid ${C.line}`}}>
      <span>{label}</span><span style={{marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 18}}>{right}</span>
    </div>
  );
  const toggle = (p: number, off = C.line) => (
    <span style={{position: 'relative', display: 'inline-block', width: 116, height: 62, borderRadius: 99, border: `4px solid ${C.ink}`, background: p > 0.5 ? C.green : off}}>
      <span style={{position: 'absolute', top: 5, left: 5 + 54 * p, width: 44, height: 44, borderRadius: 99, background: C.card, border: `3px solid ${C.ink}`}} />
    </span>
  );
  const lab = r(f, e.advisor, e.advisor + 7, BACK);
  return (
    <>
      <div style={{position: 'absolute', left: 190, top: 440, width: 700, height: 410, transform: `scale(${r(f, t - 2, t + 8, BACK)}) rotate(-1deg)`, transformOrigin: '50% 40%', background: C.card, border: `4px solid ${C.ink}`, borderRadius: 18}}>
        <div style={{position: 'absolute', left: 52, top: 22, fontFamily: 'Archivo', fontWeight: 900, fontSize: 40, color: C.muted, letterSpacing: 1}}>Settings</div>
        {row('Theme', 82, <span style={{fontFamily: 'Plex', fontWeight: 500, fontSize: 30, color: C.muted}}>Light</span>)}
        {row('Notifications', 160, toggle(1))}
        {row('Advisor', 238, <>{f >= e.advisor && <span style={{fontFamily: 'Plex', fontWeight: 500, fontSize: 32, background: C.ink, color: C.mint, borderRadius: 10, padding: '4px 14px', transform: `scale(${lab})`}}>/advisor</span>}{toggle(on)}</>, true)}
        {row('Verbose output', 316, toggle(0))}
      </div>
      <Stamp x={800} y={452} text="BUILT IN" at={e.built} f={f} rot={8} />
    </>
  );
};

const S3: React.FC<{f: number; q: QT; part?: 'stage' | 'low'}> = ({f, q, part = 'stage'}) => {
  const e = q.E.s3, t = q.s[2];
  if (part === 'low') return <Usage x={330} y={0} w={560} pct={lin(f, [t, e.land[2] + 10], [92, 91])} o={r(f, t, t + 8)} />;
  const fun = r(f, t - 2, t + 8, BACK);
  const names = ['read files', 'run tests', 'small edits'];
  const pulse = shakeAt(f, e.land, 4);
  return (
    <>
      <div style={{position: 'absolute', left: 220, top: 410, width: 340, height: 220, transform: `scale(${fun})`, transformOrigin: '50% 0%'}}>
        <svg width={340} height={220} viewBox="0 0 300 200" style={{overflow: 'visible'}}><path d="M8 8 H292 L190 128 V184 H110 V128 Z" fill={C.card} stroke={C.ink} strokeWidth={6} strokeLinejoin="round" /></svg>
        <div style={{position: 'absolute', left: 0, right: 0, top: 62, textAlign: 'center', fontFamily: 'Archivo', fontWeight: 900, fontSize: 32, color: C.ink}}>SORTER</div>
      </div>
      <div style={{transform: `translateY(${pulse}px)`}}><Coin x={390} y={750} d={230} label="Sonnet" sub="5.5" col={C.blue} dark={C.blueD} seed="so3" s={r(f, e.sonnet, e.sonnet + 10, BACK)} /></div>
      {names.map((n, i) => {
        const a = e.drops[i], l = e.land[i];
        if (f < a || f > l + 1) return null;
        const p = r(f, a + 4, l, IO);
        return <Note key={i} x={390} y={lerp(470, 740, p)} text={n} w={200} rot={[-5, 4, -3][i]} s={lerp(0.85, 0.4, p)} o={r(f, a, a + 4) * (1 - r(f, l - 2, l + 1))} />;
      })}
      {f >= e.everyday && <Pill x={770} y={505} s={r(f, e.everyday, e.everyday + 8, BACK)} bg={C.blue} fg={C.ink}>everyday work</Pill>}
      {names.map((n, i) => f >= e.land[i] + 1 ? <Badge key={i} x={770} y={595 + i * 80} text={n} s={r(f, e.land[i] + 1, e.land[i] + 9, BACK)} /> : null)}
    </>
  );
};

const S4: React.FC<{f: number; q: QT; part?: 'stage' | 'low'}> = ({f, q, part = 'stage'}) => {
  const e = q.E.s4, t = q.s[3];
  if (part === 'low') return <Usage x={330} y={0} w={560} pct={lin(f, [t, e.asks, e.then + 12], [91, 91, 90])} o={r(f, t, t + 8)} />;
  const wake = r(f, e.opus - 2, e.opus + 8, BACK);
  const sSh = shakeAt(f, [e.crack], 7);
  const clear = r(f, e.then - 2, e.then + 3, IO);
  const ask = r(f, e.asks, e.asks + 10, IO), back = r(f, e.then, e.then + 10, IO);
  const note = (at: number, txt: string, x: number, y: number, rot: number) => {
    if (f < at - 10) return null;
    const n = fly(f, at - 10, at, [x - 120, y - 70], [x, y], 40);
    return <Note key={txt} x={n.x} y={n.y - clear * 60} text={txt} w={220} rot={lerp(rot * 2, rot, n.p)} o={r(f, at - 10, at - 6) * (1 - clear)} />;
  };
  return (
    <>
      <div style={{transform: `translateX(${sSh}px)`}}><Coin x={290} y={640} d={290} label="Sonnet" sub="5.5" col={C.blue} dark={C.blueD} seed="so4" s={r(f, t - 2, t + 8, BACK)} /></div>
      <div style={{opacity: lerp(0.38, 1, wake), filter: `grayscale(${1 - wake})`, transform: `scale(${r(f, t - 2, t + 8, BACK) * (1 + Math.sin(wake * Math.PI) * 0.1)})`, transformOrigin: '790px 640px'}}><Coin x={790} y={640} d={290} label="Opus" sub="5.5" col={C.gold} dark={C.goldD} seed="op4" /></div>
      {note(e.plan, 'make a plan', 290, 470, -5)}
      {note(e.bug, 'stuck bug', 300, 530, 4)}
      <Stamp x={455} y={450} text="HARD" at={e.hard} f={f} rot={-8} bg={C.red} />
      {f >= e.crack && clear < 1 && <div style={{position: 'absolute', left: 392, top: 548, width: 64, height: 64, borderRadius: 99, background: C.card, border: `4px solid ${C.ink}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Archivo', fontWeight: 900, fontSize: 42, color: C.red, transform: `scale(${r(f, e.crack, e.crack + 7, BACK) * (1 - clear)})`}}>?</div>}
      <Arrow d="M450 620 Q540 540 640 610" p={ask} head={[646, 614, 38]} />
      {f >= e.asks && <Pill x={545} y={548} s={r(f, e.asks, e.asks + 8, BACK)} fs={34}>ask</Pill>}
      <Arrow d="M640 705 Q540 790 450 715" p={back} col={C.green} dash head={[444, 711, 150]} />
      {f >= e.then && <Pill x={545} y={775} s={r(f, e.then, e.then + 8, BACK)} bg={C.green} fs={34}>advice</Pill>}
      <Pill x={290} y={838} bg={f >= e.back ? C.green : C.ink} fs={34} s={f >= e.back ? 1 + Math.sin(r(f, e.back, e.back + 9) * Math.PI) * 0.12 : 1}>{f >= e.back ? '✓ back to work' : 'main model'}</Pill>
      {f >= e.opus && <Pill x={790} y={838} s={r(f, e.opus, e.opus + 8, BACK)} bg={C.gold} fg={C.ink} fs={34}>advisor</Pill>}
    </>
  );
};

// terminal (Claude Code look)
const TERM = {x: 140, y: 415, w: 800, h: 435};
const typedN = (f: number, fr: number[]) => fr.filter((t) => f >= t).length;
const S5: React.FC<{f: number; q: QT; part?: 'stage' | 'low'}> = ({f, q, part = 'stage'}) => {
  const e = q.E.s5, t = q.s[4];
  if (part === 'low') return <Card x={330} y={0} w={560} s={r(f, e.low, e.low + 8, BACK)} o={r(f, e.low, e.low + 3)}>Sonnet main + Opus advisor</Card>;
  const c1 = '/model sonnet', c2 = '/advisor opus';
  const n1 = typedN(f, e.type1), n2 = typedN(f, e.type2);
  const sub1 = f >= e.enter1, sub2 = f >= e.enter2;
  const typing1 = n1 > 0 && !sub1, typing2 = n2 > 0 && !sub2;
  const inp = typing1 ? c1.slice(0, n1) : typing2 ? c2.slice(0, n2) : '';
  const caret = typing1 || typing2 ? 1 : Math.floor(f / 10) % 2;
  const mono: React.CSSProperties = {fontFamily: 'Plex', fontWeight: 500, fontSize: 31, lineHeight: '40px', whiteSpace: 'pre'};
  const flip = r(f, e.enter1 + 2, e.enter1 + 10, IO);
  const cmdLine = (txt: string, at: number, y: number) => (
    <div style={{...mono, position: 'absolute', left: 22, right: 22, top: y, color: '#E9E5DA', background: '#2A2825', borderRadius: 6, padding: '2px 12px', opacity: r(f, at, at + 3), transform: `translateY(${(1 - r(f, at, at + 5)) * 8}px)`}}><span style={{color: '#8D877A'}}>{'> '}</span>{txt}</div>
  );
  return (
    <>
      <div style={{position: 'absolute', left: TERM.x, top: TERM.y, width: TERM.w, height: TERM.h, transform: `scale(${r(f, t - 2, t + 8, BACK)})`, background: C.term, border: `4px solid ${C.ink}`, borderRadius: 16, overflow: 'hidden'}}>
        <div style={{height: 46, background: C.termBar, display: 'flex', alignItems: 'center', padding: '0 18px', gap: 10}}>
          {['#D9534A', '#F2B632', '#6BE0A0'].map((c) => <span key={c} style={{width: 16, height: 16, borderRadius: 99, background: c, opacity: 0.85}} />)}
          <span style={{...mono, fontSize: 21, lineHeight: '30px', color: '#A8A294', margin: '0 auto', transform: 'translateX(-30px)'}}>claude {'\u2014'} ~/my-project</span>
        </div>
        <div style={{position: 'absolute', left: 22, right: 22, top: 62, border: `2px solid ${C.orange}`, borderRadius: 8, padding: '8px 18px'}}>
          <div style={{...mono, color: C.orange, fontSize: 30, lineHeight: '38px'}}>{'\u273B'} Welcome to Claude Code!</div>
          <div style={{...mono, color: '#8D877A', fontSize: 22, lineHeight: '30px'}}>/help for help, /status for your setup</div>
        </div>
        {sub1 && cmdLine('/model sonnet', e.enter1, 164)}
        {sub2 && cmdLine('/advisor opus', e.enter2, 214)}
        {f >= e.res && (
          <div style={{...mono, position: 'absolute', left: 34, top: 264, color: C.mint, opacity: r(f, e.res, e.res + 3), transform: `translateX(${(1 - r(f, e.res, e.res + 6)) * -14}px)`}}>
            <span style={{color: '#8D877A'}}>{'\u23BF  '}</span>Advisor set to Opus
          </div>
        )}
        <div style={{position: 'absolute', left: 22, right: 22, top: 322, height: 62, border: `2px solid #4A463F`, borderRadius: 10, display: 'flex', alignItems: 'center', padding: '0 16px', ...mono, color: '#E9E5DA'}}>
          <span style={{color: '#8D877A'}}>{'> '}</span>
          {inp === '' ? <><span style={{display: 'inline-block', width: 16, height: 32, background: C.orange, opacity: caret, marginRight: 10}} />{f < e.type1[0] && <span style={{color: '#6E695E', fontSize: 26}}>Try "fix the failing tests"</span>}</> : <>{inp}<span style={{display: 'inline-block', width: 16, height: 32, background: C.orange, opacity: caret}} /></>}
        </div>
        <div style={{position: 'absolute', left: 24, right: 24, top: 394, ...mono, fontSize: 22, lineHeight: '30px', color: '#8D877A', display: 'flex', justifyContent: 'space-between'}}>
          <span>? for shortcuts</span>
          <span style={{position: 'relative', display: 'grid', overflow: 'hidden', height: 30, color: C.orange}}>
            {flip < 1 && <span style={{gridArea: '1 / 1', textAlign: 'right', transform: `translateY(${-flip * 30}px)`, opacity: 1 - flip}}>{'\u25CF'} Opus 5.5</span>}
            <span style={{gridArea: '1 / 1', textAlign: 'right', transform: `translateY(${(1 - flip) * 30}px)`}}>{'\u25CF'} {flip > 0 ? 'Sonnet 5.5' : 'Opus 5.5'}</span>
          </span>
        </div>
      </div>
      <Stamp x={335} y={372} text="Opus: hard calls" at={e.calls} f={f} rot={-5} bg={C.gold} fg={C.ink} fs={34} />
      <Stamp x={745} y={372} text="Sonnet: chores" at={e.chores} f={f} rot={5} bg={C.blue} fg={C.ink} fs={34} />
    </>
  );
};

const S6: React.FC<{f: number; q: QT; platform: 'ig' | 'tt'; part?: 'stage' | 'low'}> = ({f, q, platform, part = 'stage'}) => {
  if (part === 'low') return null;
  const t = q.s[5], e = q.E.s6, kw = q.E.s6.comment;
  const word = 'LIMIT';
  const typed = Math.max(0, Math.min(word.length, Math.floor((f - kw) / 3) + 1));
  const env = r(f, t - 2, t + 8, BACK);
  const focus = r(f, e.comment - 5, e.comment);
  return (
    <>
      <div style={{position: 'absolute', left: 540 - 150, top: 440, width: 300, height: 210, transform: `scale(${env}) rotate(-3deg)`, background: C.card, border: `4px solid ${C.ink}`, borderRadius: 14}}>
        <svg width={300} height={210} style={{position: 'absolute', inset: 0}}><path d="M6 10 L150 120 L294 10" fill="none" stroke={C.ink} strokeWidth={5} /></svg>
        <div style={{position: 'absolute', right: -24, top: -24, width: 64, height: 64, borderRadius: 99, background: C.red, border: `3px solid ${C.ink}`, color: C.card, fontFamily: 'Archivo', fontWeight: 900, fontSize: 34, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${r(f, t + 8, t + 14, BACK)})`}}>1</div>
      </div>
      {f >= e.setup && <Pill x={540} y={690} s={r(f, e.setup, e.setup + 8, BACK)} bg={C.mint} fg={C.ink} fs={36}>The Limit Fix {'·'} free</Pill>}
      <div style={{position: 'absolute', left: 190, top: 735, width: 700, height: 110, opacity: r(f, t, t + 6), transform: `translateY(${(1 - r(f, t, t + 8, IO)) * 20}px)`, background: C.card, border: `4px solid ${focus > 0.5 ? C.green : C.ink}`, boxShadow: `0 0 0 ${focus * 6}px rgba(107,224,160,0.55)`, borderRadius: 99, display: 'flex', alignItems: 'center', padding: '0 34px', fontFamily: 'Archivo', fontWeight: 900, fontSize: 46, color: f >= kw ? C.ink : C.muted}}>
        {f >= kw ? <>{word.slice(0, typed)}<span style={{width: 4, height: 50, background: C.ink, marginLeft: 4, opacity: Math.floor(f / 8) % 2}} /></> : platform === 'ig' ? 'Add a comment…' : 'Message…'}
        <div style={{marginLeft: 'auto', width: 64, height: 64, borderRadius: 99, background: f >= kw + 15 ? C.green : C.line, display: 'flex', alignItems: 'center', justifyContent: 'center', color: C.card, fontSize: 34}}>{'➤'}</div>
      </div>
    </>
  );
};

export const L2: React.FC<{platform: 'ig' | 'tt'; scan?: boolean; cover?: boolean}> = ({platform, scan = false, cover = false}) => {
  const f = useCurrentFrame();
  const q = Q[platform];
  const mouth = (platform === 'ig' ? MIG : MTT) as number[];
  const T = q.TOTAL, LS = q.E.LS, s = q.s, e = q.E;
  const scenes: [number, number, React.ReactNode][] = [
    [0, s[1], <S1 f={f} q={q} />], [s[1], s[2], <S2 f={f} q={q} />], [s[2], s[3], <S3 f={f} q={q} />],
    [s[3], s[4], <S4 f={f} q={q} />], [s[4], s[5], <S5 f={f} q={q} />], [s[5], LS, <S6 f={f} q={q} platform={platform} />],
  ];
  const kw = platform === 'ig' ? 'Comment LIMIT' : 'DM me LIMIT';
  const chip: [number, string, string][] = [
    [0, 'Claude Code · default Opus', C.gold], [s[1], 'Advisor · built in', C.mint], [s[2], 'Main model → Sonnet', C.blue],
    [s[3], 'Hard part → Opus', C.gold], [s[4], 'Two commands', C.mint], [s[5], kw, C.mint], [LS, 'Claude Code · default Opus', C.gold],
  ];
  const poses: [number, Pose][] = [[0, 's-finger'], [s[1] - 3, 'sage'], [s[2] - 3, 's-check'], [e.s4.hard - 3, 's-think'], [e.s4.then - 3, 's-check'], [s[4] - 3, 's-finger'], [e.s5.type1[0] - 4, 'sage'], [s[5] - 3, 's-check'], [LS, 's-finger']];
  return (
    <AbsoluteFill style={{background: C.paper, backgroundImage: scan ? undefined : `radial-gradient(${C.rule} 2.2px, transparent 2.6px)`, backgroundSize: '40px 40px', overflow: 'hidden'}}>
      <Fonts />
      {!scan && <Audio src={staticFile(`l2v/mix_${platform}.wav`)} />}
      {!scan && <Chip f={f} ev={chip} />}
      {!scan && <Headline f={f} q={q} cover={cover} />}
      {scenes.map(([a, b, node], i) => {
        if (f < a - 2 || f >= b + 4) return null;
        const o = (i === 0 ? 1 : r(f, a - 2, a + 4)) * (1 - r(f, b - 2, b + 4));
        const low = React.cloneElement(node as React.ReactElement<any>, {part: 'low'});
        return (
          <React.Fragment key={i}>
            <div style={{position: 'absolute', inset: 0, opacity: o, transformOrigin: '540px 400px', transform: `translateY(${(1 - r(f, a - 2, a + 6, IO)) * (i === 0 ? 0 : 14)}px) scale(${STAGE})`}}>{node}</div>
            <div style={{position: 'absolute', left: 0, top: 1330, width: 1080, opacity: o}}>{low}</div>
          </React.Fragment>
        );
      })}
      {/* loop: the opening coin comes back for the last 8 frames */}
      {f >= LS && <div style={{position: 'absolute', inset: 0, opacity: r(f, LS, T - 1, IO), transformOrigin: '540px 400px', transform: `scale(${STAGE})`}}><S1 f={0} q={q} /></div>}
      {f >= LS && <div style={{position: 'absolute', left: 0, top: 1330, width: 1080, opacity: r(f, LS, T - 1, IO)}}><S1 f={0} q={q} part="low" /></div>}
      {!scan && <Caption f={f} q={q} />}
      {!scan && <Sage f={f} poses={poses} mouth={mouth} T={T} />}
    </AbsoluteFill>
  );
};
export const L2Cover: React.FC = () => <L2 platform="ig" cover />;
