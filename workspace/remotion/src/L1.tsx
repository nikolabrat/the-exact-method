// L-1 · "Stop burning your limit" (LIMIT → The Limit Fix, section 03 p3)
// Direct copy of @chenbuildsai DeXc5m1CCzt (276k, re-upload 109k, 3.3% comments, 24.6 s): six scenes, one headline each,
// paper props in the middle, caption under them, presenter in the corner. Same beats and timing; Sage + our paper/mint/green.
// Facts: workspace/reels/l1/facts.md (official docs, 3 Dec 2026).
import React from 'react';
import {AbsoluteFill, Audio, Easing, Img, interpolate, Sequence, staticFile, useCurrentFrame, random} from 'remotion';
import {ScribbleCircle} from '@/components/remocn/scribble-circle';
import TIG from './l1timing_ig.json';
import TTT from './l1timing_tt.json';
import MIG from './l1mouth_ig.json';
import MTT from './l1mouth_tt.json';

const C = {paper: '#E9E5DA', rule: '#D7D1C3', card: '#FCFBF7', ink: '#181714', mint: '#6BE0A0', gold: '#F2B632', goldD: '#B98512', blue: '#8FB8E8', blueD: '#3E6FA8', red: '#D9534A', muted: '#7A7468', green: '#2F7A52', line: '#DCD7CB', soft: '#F1EEE4'};
const OUT = Easing.bezier(0.42, 0, 0.18, 1);
const IO = Easing.bezier(0.65, 0, 0.35, 1);
const BACK = Easing.out(Easing.back(1.7));
const r = (f: number, a: number, b: number, e = OUT) => interpolate(f, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: e});
const STAGE = 1.25;
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

type W = {w: string; s: number; e: number};
type Line = {id: string; start: number; end: number; words: W[]};
type T = {lines: Line[]; end: number; total: number};

const prep = (t: T) => {
  const L = (id: string) => t.lines.find((l) => l.id === id)!;
  const wd = (id: string, word: string, nth = 0) => L(id).words.filter((w) => w.w.replace(/[^A-Za-z0-9%$.]/g, '').replace(/\.$/, '').toLowerCase() === word)[nth].s;
  const CH: {words: W[]; from: number}[] = [];
  t.lines.forEach((l) => {
    let cur: W[] = [];
    l.words.forEach((w, i) => {
      cur.push(w);
      if (cur.length === 3 || /[.,:]$/.test(w.w) || i === l.words.length - 1) { CH.push({words: cur, from: cur[0].s - 3}); cur = []; }
    });
  });
  CH[0].from = 0;
  return {
    TOTAL: t.total, END: t.end, CH,
    s2: L('02').start, s3: L('03').start, s4: L('04').start, s5: L('05').start, s6: L('06').start,
    wasting: wd('01', 'wasting'), ninety: wd('01', '90%'), cheaper: wd('01', 'cheaper'),
    everything: wd('02', 'everything'), renaming: wd('02', 'renaming'), every: wd('02', 'every'), eats: wd('02', 'eats'),
    hand: wd('03', 'hand'), searching: wd('03', 'searching'), logs: wd('03', 'logs'), hard: wd('03', 'hard'), stays: wd('03', 'stays'),
    short: wd('04', 'short'), n90: wd('04', '90%'), last: wd('04', 'last'), easy: wd('04', 'easy'), barely: wd('04', 'barely'),
    way: wd('05', 'way'), wall: wd('05', 'wall'),
    kw: L('06').words[L('06').words.length - 1].s,
  };
};
const Q = {ig: prep(TIG as T), tt: prep(TTT as T)};
type QT = ReturnType<typeof prep>;
export const L1_TOTAL = {ig: Q.ig.TOTAL, tt: Q.tt.TOTAL};

const Fonts: React.FC = () => (
  <style>{`
@font-face{font-family:Archivo;src:url(${staticFile('archivo-variable.woff2')}) format('woff2');font-weight:100 900;font-stretch:62% 125%}
@font-face{font-family:Newsreader;src:url(${staticFile('newsreader-variable.woff2')}) format('woff2');font-weight:200 800;font-style:normal italic}
@font-face{font-family:Plex;src:url(${staticFile('plex-mono-500.woff2')}) format('woff2');font-weight:500}
`}</style>
);

// ---------- captions (V-4 system) ----------
const Caption: React.FC<{f: number; q: QT}> = ({f, q}) => {
  const LS = q.TOTAL - 8;
  let ci = 0;
  q.CH.forEach((c, i) => { if (f >= c.from) ci = i; });
  const view = (c: {words: W[]}, o: number, y: number) => (
    <div style={{position: 'absolute', left: 44, top: 1210, display: 'flex', columnGap: 14, opacity: o, transform: `translateY(${y}px)`, whiteSpace: 'nowrap'}}>
      {c.words.map((w, i) => {
        const nx = i < c.words.length - 1 ? c.words[i + 1].s : 1e9;
        const a = (i === 0 && f < w.s ? 1 : r(f, w.s - 3, w.s - 1)) * (1 - r(f, nx - 3, nx - 1));
        return (
          <span key={i} style={{position: 'relative', fontFamily: 'Archivo', fontWeight: 900, fontSize: 62, lineHeight: 1.12, letterSpacing: -1.5, color: C.ink, padding: '0 8px', margin: '0 -8px'}}>
            <span style={{position: 'absolute', inset: 0, borderRadius: 10, background: C.mint, opacity: a}} />
            <span style={{position: 'relative'}}>{w.w}</span>
          </span>
        );
      })}
    </div>
  );
  const from = q.CH[ci].from;
  const xi = ci === 0 ? 1 : r(f, from, from + 4);
  const fade = 1 - r(f, LS - 4, LS + 2, IO);
  return (
    <div style={{opacity: fade}}>
      {ci > 0 && xi < 1 && view(q.CH[ci - 1], 1 - xi, 0)}
      {view(q.CH[ci], xi, (1 - xi) * 10)}
    </div>
  );
};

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

// ---------- headline per scene (reference: one short headline, one coloured word) ----------
const HEADS: [string, string, string][] = [
  ['Stop burning your ', 'limit', ''],
  ['Even ', 'easy', ' jobs'],
  ['Haiku takes the ', 'chores', ''],
  ['From $1 to ', '$0.10', ''],
  ['Same plan, ', 'more', ' work'],
  ['The ', 'setup', ' link'],
];
const Headline: React.FC<{f: number; q: QT}> = ({f, q}) => {
  const starts = [0, q.s2, q.s3, q.s4, q.s5, q.s6];
  let i = 0;
  starts.forEach((s, k) => { if (f >= s - 2) i = k; });
  const back = r(f, q.TOTAL - 8, q.TOTAL - 1, IO);
  const t0 = starts[i] - 2;
  const inP = i === 0 ? 1 : r(f, t0, t0 + 7, IO);
  const prevI = Math.max(0, i - 1);
  const mark = i === 0 ? r(f, 2, 14, IO) : r(f, t0 + 5, t0 + 15, IO);
  const view = (k: number, o: number, y: number, m: number) => (
    <div style={{position: 'absolute', left: 44, top: 0, opacity: o, transform: `translateY(${y}px)`, fontFamily: 'Archivo', fontWeight: 900, fontSize: 84, letterSpacing: -2.5, color: C.ink, whiteSpace: 'nowrap', lineHeight: 1}}>
      {HEADS[k][0]}
      <span style={{position: 'relative', display: 'inline-block'}}>
        <span style={{position: 'absolute', left: -8, right: -8, top: 14, height: 70, background: C.mint, borderRadius: 10, transformOrigin: 'left', transform: `scaleX(${m})`}} />
        <span style={{position: 'relative', fontFamily: 'Newsreader', fontStyle: 'italic', fontWeight: 700, letterSpacing: -1}}>{HEADS[k][1]}</span>
      </span>
      {HEADS[k][2]}
    </div>
  );
  return (
    <div style={{position: 'absolute', left: 0, top: 236, width: 1080, height: 120}}>
      {i > 0 && inP < 1 && view(prevI, 1 - inP, -16 * inP, 1)}
      {back > 0 ? <>{view(i, 1 - back, 0, mark)}{view(0, back, 0, back)}</> : view(i, inP, (1 - inP) * 16, mark)}
    </div>
  );
};

// ---------- status chip ----------
const Chip: React.FC<{f: number; ev: [number, string, string][]}> = ({f, ev}) => {
  let i = 0;
  ev.forEach(([t], k) => { if (f >= t) i = k; });
  const [t, label, col] = ev[i];
  const p = i === 0 ? 1 : r(f, t, t + 8, IO);
  const prev = i > 0 ? ev[i - 1] : ev[0];
  const pop = i > 0 ? Math.sin(r(f, t, t + 10) * Math.PI) : 0;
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
const Pill: React.FC<{x: number; y: number; children: React.ReactNode; s?: number; o?: number; bg?: string; fg?: string; rot?: number}> = ({x, y, children, s = 1, o = 1, bg = C.ink, fg = C.card, rot = 0}) => (
  <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) rotate(${rot}deg) scale(${s})`, opacity: o, background: bg, color: fg, fontFamily: 'Archivo', fontWeight: 900, fontSize: 40, padding: '10px 26px', borderRadius: 12, whiteSpace: 'nowrap', border: `3px solid ${C.ink}`}}>{children}</div>
);
const Stamp: React.FC<{x: number; y: number; text: string; at: number; f: number; rot?: number}> = ({x, y, text, at, f, rot = -8}) => {
  if (f < at) return null;
  const p = r(f, at, at + 8, BACK);
  return <Pill x={x} y={y} s={lerp(1.8, 1, p)} o={r(f, at, at + 3)} bg={C.green} fg={C.card} rot={rot}>{text}</Pill>;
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

// ---------- scenes (stage = y 380..980, x 0..1080) ----------
const S1: React.FC<{f: number; q: QT; part?: 'stage' | 'low'}> = ({f, q, part = 'stage'}) => {
  if (part === 'low') return null;
  // reference: full coin + "limit 100%" at 0.0, bitten to 40% by 1.5 s, Haiku coin lands at 1.5 s, note flies to it, stamp ~2.8 s
  const bite = interpolate(f, [4, 12, 20, 28, 36, 45], [0, 1, 2, 3, 4, 4.6], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const pct = interpolate(f, [0, 4, 12, 20, 28, 36, 45], [100, 100, 92, 77, 63, 48, 40], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const shrink = r(f, 45, 58, IO);
  const ox = lerp(540, 380, shrink), oy = lerp(640, 660, shrink), od = lerp(400, 300, shrink);
  const hp = r(f, 45, 55, BACK);
  const nt = fly(f, 58, 76, [ox + od * 0.3, oy - od * 0.42], [760, 505], 90);
  const crunch = f >= 4 && f < 46 ? Math.sin(f * 1.7) * 3 * (1 - r(f, 36, 46)) : 0;
  return (
    <>
      <div style={{position: 'absolute', inset: 0, transform: `translateX(${crunch}px)`}}>
        <Coin x={ox} y={oy} d={od} label="Opus" sub="5.5" col={C.gold} dark={C.goldD} bites={bite} seed="op" />
      </div>
      {f >= 45 && <Coin x={760} y={660} d={250} label="Haiku" sub="5.5" col={C.blue} dark={C.blueD} s={hp} seed="hk" />}
      <Note x={nt.p > 0 ? nt.x : ox + od * 0.3} y={nt.p > 0 ? nt.y : oy - od * 0.42} text="rename file" rot={lerp(12, -6, nt.p)} />
      <Pill x={ox} y={oy + od / 2 + 40}>limit <span style={{display: 'inline-block', minWidth: 58, textAlign: 'right'}}>{Math.round(pct)}</span>%</Pill>
      <Stamp x={720} y={830} text="90% CHEAPER" at={Math.min(q.ninety, 84)} f={f} />
    </>
  );
};

const S2: React.FC<{f: number; q: QT; part?: 'stage' | 'low'}> = ({f, q, part = 'stage'}) => {
  const t = q.s2;
  const notes: [number, string, number, number][] = [[q.everything, 'read logs', 300, 470], [q.renaming, 'rename file', 790, 500], [q.every, 'list folder', 360, 760]];
  const landed = notes.filter(([at]) => f >= at + 8).length;
  const pct = interpolate(f, [t, notes[0][0] + 8, notes[1][0] + 8, notes[2][0] + 8, q.eats + 6], [90, 72, 55, 34, 20], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const shake = landed > 0 ? Math.sin(r(f, notes[landed - 1][0] + 8, notes[landed - 1][0] + 16) * Math.PI * 3) * 6 * (1 - r(f, notes[landed - 1][0] + 8, notes[landed - 1][0] + 16)) : 0;
  if (part === 'low') return <Usage x={330} y={0} w={560} pct={pct} o={r(f, t, t + 8)} />;
  return (
    <>
      <div style={{transform: `translateY(${shake}px)`}}><Coin x={540} y={610} d={330} label="Opus" sub="does it all" col={C.gold} dark={C.goldD} seed="op2" s={r(f, t - 2, t + 8, BACK)} /></div>
      {notes.map(([at, txt, sx, sy], i) => {
        if (f < at - 2) return null;
        const n = fly(f, at - 2, at + 8, [sx, sy - 160], [lerp(470, 610, i / 2), 520 + i * 70], 40);
        return <Note key={i} x={n.x} y={n.y} text={txt} rot={[-8, 6, -3][i]} o={r(f, at - 2, at + 2)} />;
      })}
    </>
  );
};

const S3: React.FC<{f: number; q: QT; part?: 'stage' | 'low'}> = ({f, q, part = 'stage'}) => {
  if (part === 'low') return null;
  const t = q.s3;
  const drops: [number, string, 'h' | 'o'][] = [[q.searching, 'search files', 'h'], [q.logs - 4, 'read logs', 'h'], [q.hard, 'hard thinking', 'o']];
  const fun = r(f, t - 2, t + 8, BACK);
  return (
    <>
      {/* sorter funnel */}
      <div style={{position: 'absolute', left: 540 - 170, top: 420, width: 340, height: 230, transform: `scale(${fun})`, transformOrigin: '50% 0%'}}>
        <svg width={340} height={230} style={{overflow: 'visible'}}>
          <path d="M8 8 H332 L210 150 V210 H130 V150 Z" fill={C.card} stroke={C.ink} strokeWidth={6} strokeLinejoin="round" />
        </svg>
        <div style={{position: 'absolute', left: 0, right: 0, top: 168, textAlign: 'center', fontFamily: 'Archivo', fontWeight: 900, fontSize: 30, color: C.ink}}>SORTER</div>
      </div>
      <Coin x={330} y={820} d={230} label="Haiku" sub="5.5" col={C.blue} dark={C.blueD} seed="hk3" s={r(f, t + 2, t + 12, BACK)} />
      <Coin x={750} y={820} d={230} label="Opus" sub="5.5" col={C.gold} dark={C.goldD} seed="op3" s={r(f, t + 4, t + 14, BACK)} />
      {drops.map(([at, txt, to], i) => {
        if (f < at - 2) return null;
        const p1 = r(f, at - 2, at + 6, IO), p2 = r(f, at + 6, at + 16, IO);
        const tx = to === 'h' ? 330 + (i - 0.5) * 60 : 750;
        const x = p2 > 0 ? lerp(540, tx, p2) : 540;
        const y = p2 > 0 ? lerp(640, 690 - i * 6, p2) - Math.sin(p2 * Math.PI) * 60 : lerp(380, 560, p1);
        return <Note key={i} x={x} y={y} text={txt} w={to === 'o' ? 230 : 200} bg={to === 'o' ? '#FFF4D6' : C.card} rot={[-6, 5, -3][i]} s={lerp(1, 0.86, p2)} />;
      })}
      {f >= q.stays && <Pill x={750} y={960} s={r(f, q.stays, q.stays + 8, BACK)} bg={C.gold} fg={C.ink}>hard part only</Pill>}
      {f >= q.logs + 10 && <Pill x={330} y={960} s={r(f, q.logs + 10, q.logs + 18, BACK)} bg={C.blue} fg={C.ink}>the chores</Pill>}
    </>
  );
};

const S4: React.FC<{f: number; q: QT; part?: 'stage' | 'low'}> = ({f, q, part = 'stage'}) => {
  const t = q.s4;
  const card = r(f, t - 2, t + 10, BACK);
  const dropUp = r(f, q.easy - 4, q.easy + 6, IO);
  const row = (name: string, inp: string, out: string, hi = false) => (
    <div style={{display: 'grid', gridTemplateColumns: '1.6fr 1fr 1fr', padding: '16px 0', borderTop: `2px solid ${C.line}`, fontFamily: 'Archivo', fontWeight: hi ? 900 : 700, fontSize: 36, color: C.ink}}>
      <span>{name}</span><span style={{position: 'relative'}}>{inp}</span><span>{out}</span>
    </div>
  );
  if (part === 'low') return f >= q.easy - 4 ? <div style={{transform: `translateY(${(1 - dropUp) * 40}px)`}}><Usage x={330} y={0} w={560} pct={interpolate(f, [q.easy, q.barely + 10], [94, 92], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})} o={dropUp} /></div> : null;
  return (
    <>
      <div style={{position: 'absolute', left: 160, top: 430, width: 760, transform: `scale(${card}) rotate(-1.2deg)`, transformOrigin: '50% 30%', background: C.card, border: `4px solid ${C.ink}`, borderRadius: 18, padding: '26px 36px 18px'}}>
        <div style={{fontFamily: 'Archivo', fontWeight: 900, fontSize: 34, color: C.ink, display: 'flex', justifyContent: 'space-between'}}><span>Claude API pricing</span><span style={{fontFamily: 'Plex', fontWeight: 500, fontSize: 24, color: C.muted}}>3 Dec 2026</span></div>
        <div style={{display: 'grid', gridTemplateColumns: '1.6fr 1fr 1fr', marginTop: 14, fontFamily: 'Plex', fontSize: 24, color: C.muted}}><span>per 1M tokens</span><span>input</span><span>output</span></div>
        {row('Haiku 5.5', '$0.10', '$0.50', true)}
        {row('Haiku 4.5', '$1', '$5')}
        <div style={{fontFamily: 'Plex', fontSize: 22, color: C.muted, marginTop: 8}}>Haiku 5.5 price for prompts up to 100k tokens</div>
        {f >= q.n90 - 4 && <div style={{position: 'absolute', left: 300, top: 104}}><Sequence from={q.n90 - 4} layout="none"><ScribbleCircle width={250} height={100} color={C.red} strokeWidth={6} /></Sequence></div>}
      </div>
      <Stamp x={850} y={430} text="−90%" at={q.n90 + 4} f={f} rot={8} />
    </>
  );
};

const S5: React.FC<{f: number; q: QT; part?: 'stage' | 'low'}> = ({f, q, part = 'stage'}) => {
  const t = q.s5;
  const n = Math.min(6, Math.max(0, Math.floor((f - t) / 7)));
  if (part === 'low') return <Usage x={330} y={0} w={560} pct={interpolate(f, [t, q.wall + 6], [88, 81], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})} o={r(f, t - 2, t + 6)} />;
  return (
    <>
      {/* the wall, far right */}
      <div style={{position: 'absolute', left: 770, top: 600, width: 140, height: 380, transform: `scaleY(${r(f, t, t + 10, BACK)})`, transformOrigin: 'bottom', backgroundColor: '#B5523F', backgroundImage: `repeating-linear-gradient(0deg, transparent 0 44px, ${C.paper} 44px 48px)`, border: `4px solid ${C.ink}`, borderRadius: 6}} />
      {Array.from({length: n}, (_, i) => {
        const at = t + i * 7;
        return <div key={i} style={{position: 'absolute', left: 330, top: 940 - (i + 1) * 58 + (1 - r(f, at, at + 6, BACK)) * -60, width: 230, height: 52, background: C.card, border: `3px solid ${C.ink}`, borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, fontFamily: 'Archivo', fontWeight: 900, fontSize: 28, color: C.green, opacity: r(f, at, at + 3)}}>✓ done</div>;
      })}
      {f >= q.wall - 2 && <Pill x={840} y={560} s={r(f, q.wall - 2, q.wall + 6, BACK)} bg={C.card} fg={C.ink}>wall</Pill>}
    </>
  );
};

const S6: React.FC<{f: number; q: QT; platform: 'ig' | 'tt'; part?: 'stage' | 'low'}> = ({f, q, platform, part = 'stage'}) => {
  if (part === 'low') return null;
  const t = q.s6;
  const kw = 'LIMIT';
  const typed = Math.max(0, Math.min(kw.length, Math.floor((f - q.kw) / 2) + 1));
  const env = r(f, t - 2, t + 8, BACK);
  return (
    <>
      <div style={{position: 'absolute', left: 540 - 150, top: 440, width: 300, height: 210, transform: `scale(${env}) rotate(-3deg)`, background: C.card, border: `4px solid ${C.ink}`, borderRadius: 14}}>
        <svg width={300} height={210} style={{position: 'absolute', inset: 0}}><path d="M6 10 L150 120 L294 10" fill="none" stroke={C.ink} strokeWidth={5} /></svg>
        <div style={{position: 'absolute', right: -24, top: -24, width: 64, height: 64, borderRadius: 99, background: C.red, border: `3px solid ${C.ink}`, color: C.card, fontFamily: 'Archivo', fontWeight: 900, fontSize: 34, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${r(f, t + 8, t + 14, BACK)})`}}>1</div>
      </div>
      <div style={{position: 'absolute', left: 190, top: 760, width: 700, height: 110, opacity: r(f, t, t + 6), transform: `translateY(${(1 - r(f, t, t + 8, IO)) * 30}px)`, background: C.card, border: `4px solid ${C.ink}`, borderRadius: 99, display: 'flex', alignItems: 'center', padding: '0 34px', fontFamily: 'Archivo', fontWeight: 900, fontSize: 46, color: f >= q.kw ? C.ink : C.muted}}>
        {f >= q.kw ? <>{kw.slice(0, typed)}<span style={{width: 4, height: 50, background: C.ink, marginLeft: 4, opacity: Math.floor(f / 8) % 2}} /></> : platform === 'ig' ? 'Add a comment…' : 'Message…'}
        <div style={{marginLeft: 'auto', width: 64, height: 64, borderRadius: 99, background: f >= q.kw + 10 ? C.green : C.line, display: 'flex', alignItems: 'center', justifyContent: 'center', color: C.card, fontSize: 34}}>➤</div>
      </div>
    </>
  );
};

export const L1: React.FC<{platform: 'ig' | 'tt'}> = ({platform}) => {
  const f = useCurrentFrame();
  const q = Q[platform];
  const mouth = (platform === 'ig' ? MIG : MTT) as number[];
  const T = q.TOTAL;
  const LS = T - 8;
  const scenes: [number, number, React.ReactNode][] = [
    [0, q.s2, <S1 f={f} q={q} />], [q.s2, q.s3, <S2 f={f} q={q} />], [q.s3, q.s4, <S3 f={f} q={q} />],
    [q.s4, q.s5, <S4 f={f} q={q} />], [q.s5, q.s6, <S5 f={f} q={q} />], [q.s6, LS, <S6 f={f} q={q} platform={platform} />],
  ];
  const kw = platform === 'ig' ? 'Comment LIMIT' : 'DM me LIMIT';
  const chip: [number, string, string][] = [
    [0, 'Claude Code · default Opus', C.gold], [q.s3, 'Chores → Haiku', C.blue], [q.s4, 'API prices · 3 Dec', C.mint],
    [q.s6, kw, C.mint], [LS, 'Claude Code · default Opus', C.gold],
  ];
  const poses: [number, Pose][] = [[0, 's-finger'], [q.s2 - 3, 's-sigh'], [q.s3 - 3, 's-think'], [q.hard - 3, 's-check'], [q.s4 - 3, 's-finger'], [q.s5 - 3, 'sage'], [q.s6 - 3, 's-check'], [LS, 's-finger']];
  return (
    <AbsoluteFill style={{background: C.paper, backgroundImage: `radial-gradient(${C.rule} 2.2px, transparent 2.6px)`, backgroundSize: '40px 40px', overflow: 'hidden'}}>
      <Fonts />
      <Audio src={staticFile(`l1v/mix_${platform}.wav`)} />
      <Chip f={f} ev={chip} />
      <Headline f={f} q={q} />
      {scenes.map(([a, b, node], i) => {
        if (f < a - 2 || f >= b + 4) return null;
        const o = (i === 0 ? 1 : r(f, a - 2, a + 4)) * (1 - r(f, b - 2, b + 4));
        const low = React.cloneElement(node as React.ReactElement<any>, {part: 'low'});
        return (
          <React.Fragment key={i}>
            <div style={{position: 'absolute', inset: 0, opacity: o, transformOrigin: '540px 400px', transform: `translateY(${(1 - r(f, a - 2, a + 6, IO)) * (i === 0 ? 0 : 24)}px) scale(${STAGE})`}}>{node}</div>
            <div style={{position: 'absolute', left: 0, top: 1330, width: 1080, opacity: o}}>{low}</div>
          </React.Fragment>
        );
      })}
      {/* loop: the opening coin comes back for the last 8 frames */}
      {f >= LS && <div style={{position: 'absolute', inset: 0, opacity: r(f, LS, T - 1, IO), transformOrigin: '540px 400px', transform: `scale(${STAGE})`}}><S1 f={0} q={q} /></div>}
      <Caption f={f} q={q} />
      <Sage f={f} poses={poses} mouth={mouth} T={T} />
    </AbsoluteFill>
  );
};
export const L1Cover: React.FC = () => <L1 platform="ig" />;
