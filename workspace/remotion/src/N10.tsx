// N-10 · "Why does ChatGPT agree with everything you say?" (NARROW → The Narrowing Method)
// Direct copy of @ash.ai.builds DeZ8K2Go79h (17.6 s): question → people rated yes higher → shortcut to yes = sycophancy → "be brutally honest".
// Same beats, one map: your idea → two pins (HONEST far, AGREE near). Sage + our paper/mint/green.
import React from 'react';
import {AbsoluteFill, Audio, Easing, Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {evolvePath, getLength, getPointAtLength} from '@remotion/paths';
import TIG from './n10timing_ig.json';
import TTT from './n10timing_tt.json';
import MIG from './n10mouth_ig.json';
import MTT from './n10mouth_tt.json';

const C = {paper: '#E9E5DA', rule: '#D7D1C3', card: '#FCFBF7', ink: '#181714', mint: '#6BE0A0', gold: '#F2B632', blue: '#8FB8E8', red: '#D9534A', muted: '#7A7468', green: '#2F7A52', line: '#DCD7CB', soft: '#F1EEE4'};
const OUT = Easing.bezier(0.42, 0, 0.18, 1);
const IO = Easing.bezier(0.65, 0, 0.35, 1);
const BACK = Easing.out(Easing.back(1.7));
const r = (f: number, a: number, b: number, e = OUT) => interpolate(f, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: e});
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const STAGE = 1.25;

type W = {w: string; s: number; e: number};
type Line = {id: string; start: number; end: number; words: W[]};
type T = {lines: Line[]; end: number; total: number};
const prep = (t: T) => {
  const L = (id: string) => t.lines.find((l) => l.id === id)!;
  const wd = (id: string, word: string) => L(id).words.filter((w) => w.w.replace(/[^A-Za-z0-9%$.]/g, '').replace(/\.$/, '').toLowerCase() === word)[0].s;
  const CH: {words: W[]; from: number}[] = [];
  t.lines.forEach((l) => {
    let cur: W[] = [];
    l.words.forEach((w, i) => {
      cur.push(w);
      if (cur.length === 3 || /[.,:?]$/.test(w.w) || i === l.words.length - 1) { CH.push({words: cur, from: cur[0].s - 3}); cur = []; }
    });
  });
  CH[0].from = 0;
  return {
    TOTAL: t.total, END: t.end, CH,
    c2: L('02').start, s2: L('03').start, s3: L('04').start, s4: L('05').start, s6: L('06').start,
    chatgpt: wd('01', 'chatgpt'), agree: wd('01', 'agree'), everything: wd('01', 'everything'), say: wd('01', 'say'),
    three: wd('02', 'three'), phone: wd('02', 'phone'), verdict: wd('02', 'verdict:'.replace(':', '')), massive: wd('02', 'massive'),
    learned: wd('03', 'learned'), people: wd('03', 'people'), like: wd('03', 'like'), hearing: wd('03', 'hearing'), yes: wd('03', 'yes'),
    give: wd('04', 'give'), limits: wd('04', 'limits'), make: wd('04', 'make'), compare: wd('04', 'compare'),
    same: wd('05', 'same'), now: wd('05', 'now'), says: wd('05', 'says'), zero: wd('05', 'zero'), n300: wd('05', '300'), n5: wd('05', '5'), breaks: wd('05', 'breaks'),
    narrow: wd('06', 'narrow'),
  };
};
const Q = {ig: prep(TIG as T), tt: prep(TTT as T)};
type QT = ReturnType<typeof prep>;
export const N10_TOTAL = {ig: Q.ig.TOTAL, tt: Q.tt.TOTAL};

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
    <div style={{position: 'absolute', left: 44, top: 1160, width: 600, display: 'flex', flexWrap: 'wrap', columnGap: 14, rowGap: 4, opacity: o, transform: `translateY(${y}px)`}}>
      {c.words.map((w, i) => {
        const nx = i < c.words.length - 1 ? c.words[i + 1].s : 1e9;
        const a = (i === 0 && f < w.s ? 1 : r(f, w.s - 3, w.s - 1)) * (1 - r(f, nx - 3, nx - 1));
        return (
          <span key={i} style={{position: 'relative', fontFamily: 'Archivo', fontWeight: 900, fontSize: 54, lineHeight: 1.12, letterSpacing: -1.5, color: C.ink, padding: '0 8px', margin: '0 -8px', whiteSpace: 'nowrap'}}>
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
  const loop = r(f, LS, q.TOTAL - 1, IO);
  return (
    <>
      <div style={{opacity: fade * (1 - loop)}}>
        {ci > 0 && xi < 1 && view(q.CH[ci - 1], 1 - xi, 0)}
        {view(q.CH[ci], xi, (1 - xi) * 10)}
      </div>
      {loop > 0 && <div style={{opacity: loop}}>{view(q.CH[0], 1, 0)}</div>}
    </>
  );
};

// ---------- Sage ----------
type Pose = 'sage' | 's-check' | 's-finger' | 's-sigh' | 's-think';
const MOUTH: Record<Pose, number> = {sage: 162.5, 's-check': 169.0, 's-finger': 205.5, 's-sigh': 195.0, 's-think': 156.5};
const Sage: React.FC<{f: number; poses: [number, Pose][]; mouth: number[]; T: number}> = ({f, poses, mouth, T}) => {
  let idx = 0;
  poses.forEach(([t], i) => { if (f >= t) idx = i; });
  const [t0, p] = poses[idx];
  const d = f - t0;
  const pop = idx > 0 && d < 6 ? 0.035 * (1 - d / 6) : 0;
  const breathe = Math.sin((2 * Math.PI * f * 3) / T);
  const k = 0.95, H = 1121 * k, ax = 845, top = 1130;
  const lv = f >= T - 3 ? 0 : mouth[f] ?? 0;
  const src = lv === 0 ? `sage/${p}.png` : lv === 1 ? `sage/${p}-mid.png` : `sage/${p}-open.png`;
  return (
    <div style={{position: 'absolute', left: ax - MOUTH[p] * k, top: top + breathe * 2.5, width: 700, height: H, transformOrigin: `${MOUTH[p] * k}px ${H * 0.45}px`, transform: `scale(${1 + pop + breathe * 0.004})`}}>
      <Img src={staticFile(src)} style={{position: 'absolute', left: 0, top: 0, height: H}} />
    </div>
  );
};

// ---------- headline: frame 0 = the full hook in two lines, then one short line per beat ----------
const HEADS: [string, string, string][] = [
  ['', '', ''],
  ['It loved my ', 'idea', ''],
  ['People like ', 'yes', ''],
  ['Give it your ', 'limits', ''],
  ['Where it ', 'breaks', ''],
  ['Get the ', 'method', ''],
];
const Mark: React.FC<{m: number; children: React.ReactNode; h?: number; top?: number}> = ({m, children, h = 70, top = 14}) => (
  <span style={{position: 'relative', display: 'inline-block'}}>
    <span style={{position: 'absolute', left: -8, right: -8, top, height: h, background: C.mint, borderRadius: 10, transformOrigin: 'left', transform: `scaleX(${m})`}} />
    <span style={{position: 'relative', fontFamily: 'Newsreader', fontStyle: 'italic', fontWeight: 700, letterSpacing: -1}}>{children}</span>
  </span>
);
const Headline: React.FC<{f: number; q: QT}> = ({f, q}) => {
  const starts = [0, q.c2, q.s2, q.s3, q.s4, q.s6];
  let i = 0;
  starts.forEach((s, k) => { if (f >= s - 2) i = k; });
  const back = r(f, q.TOTAL - 8, q.TOTAL - 1, IO);
  const t0 = starts[i] - 2;
  const outP = i === 0 ? 1 : r(f, t0, t0 + 4, IO);
  const inP = i === 0 ? 1 : r(f, t0 + 3, t0 + 10, IO);
  const mark = (k: number) => (k === 0 ? (f < 1 ? 1 : r(f, q.everything - 4, q.everything + 8, IO)) : r(f, starts[k] + 6, starts[k] + 16, IO));
  const base: React.CSSProperties = {position: 'absolute', left: 44, top: 0, fontFamily: 'Archivo', fontWeight: 900, color: C.ink, whiteSpace: 'nowrap', lineHeight: 1};
  const view = (k: number, o: number, y: number, m: number) =>
    k === 0 ? (
      <div style={{...base, opacity: o, transform: `translateY(${y}px)`, fontSize: 74, letterSpacing: -2.4, lineHeight: 1.06}}>
        Why does ChatGPT<br />agree with <Mark m={m} h={62} top={12}>everything?</Mark>
      </div>
    ) : (
      <div style={{...base, opacity: o, transform: `translateY(${y}px)`, fontSize: 84, letterSpacing: -2.5}}>
        {HEADS[k][0]}<Mark m={m}>{HEADS[k][1]}</Mark>{HEADS[k][2]}
      </div>
    );
  return (
    <div style={{position: 'absolute', left: 0, top: 236, width: 1080, height: 170}}>
      {i > 0 && outP < 1 && view(i - 1, 1 - outP, -16 * outP, 1)}
      {back > 0 ? <>{view(i, 1 - r(f, q.TOTAL - 8, q.TOTAL - 5, IO), -16 * r(f, q.TOTAL - 8, q.TOTAL - 5, IO), mark(i))}{view(0, r(f, q.TOTAL - 5, q.TOTAL - 1, IO), (1 - r(f, q.TOTAL - 5, q.TOTAL - 1, IO)) * 16, 1)}</> : view(i, inP, (1 - inP) * 16, mark(i))}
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

// ---------- map props (stage coords, y 430..960) ----------
const HON = 'M 250 828 C 190 650 330 560 470 610 C 610 660 660 530 800 548';
const AGR = 'M 368 876 C 500 902 640 902 774 884';
const HL = getLength(HON), AL = getLength(AGR);
const at = (path: string, len: number, p: number) => getPointAtLength(path, Math.max(0, Math.min(1, p)) * len);

const Pin: React.FC<{x: number; y: number; col: string; label: string; s?: number; glow?: number; icon: string}> = ({x, y, col, label, s = 1, glow = 0, icon}) => (
  <>
    {glow > 0 && <div style={{position: 'absolute', left: x - 90, top: y - 152, width: 180, height: 180, borderRadius: 99, background: col, opacity: 0.35 * glow, transform: `scale(${0.6 + glow * 0.6})`}} />}
    <div style={{position: 'absolute', left: x - 44, top: y - 120, width: 88, height: 120, transformOrigin: '44px 120px', transform: `scale(${s})`}}>
      <svg width={88} height={120} style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
        <path d="M44 116 L14 62 A36 36 0 1 1 74 62 Z" fill={col} stroke={C.ink} strokeWidth={4} strokeLinejoin="round" />
      </svg>
      <div style={{position: 'absolute', left: 0, top: 16, width: 88, textAlign: 'center', fontSize: 38, fontFamily: 'Archivo', fontWeight: 900, color: C.ink}}>{icon}</div>
    </div>
    <div style={{position: 'absolute', left: x - 90, top: y + 12, width: 180, textAlign: 'center'}}>
      <span style={{display: 'inline-block', background: C.ink, color: C.card, fontFamily: 'Archivo', fontWeight: 900, fontSize: 28, letterSpacing: 1.5, padding: '6px 16px', borderRadius: 10}}>{label}</span>
    </div>
  </>
);
const Bubble: React.FC<{x: number; y: number; text: string; t: number; f: number; out: number; rot?: number}> = ({x, y, text, t, f, out, rot = 0}) => {
  if (f < t) return null;
  const p = t <= 0 ? 1 : r(f, t, t + 8, BACK);
  const o = 1 - r(f, out, out + 6);
  if (o <= 0) return null;
  const wob = Math.sin((f - t) / 7) * 1.5;
  return (
    <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) rotate(${rot + wob}deg) scale(${p})`, opacity: o, background: C.card, border: `3px solid ${C.ink}`, borderRadius: 18, padding: '10px 20px', fontFamily: 'Archivo', fontWeight: 800, fontSize: 30, color: C.ink, whiteSpace: 'nowrap', boxShadow: `4px 4px 0 ${C.ink}`}}>
      {text}
      <span style={{position: 'absolute', left: 22, bottom: -14, width: 20, height: 20, background: C.card, borderRight: `3px solid ${C.ink}`, borderBottom: `3px solid ${C.ink}`, transform: 'rotate(45deg)'}} />
    </div>
  );
};
const Token: React.FC<{x: number; y: number; col?: string; s?: number}> = ({x, y, col = C.ink, s = 1}) => (
  <div style={{position: 'absolute', left: x - 34, top: y - 34, width: 68, height: 68, borderRadius: 99, background: col, border: `4px solid ${C.ink}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Archivo', fontWeight: 900, fontSize: 28, color: col === C.ink ? C.card : C.ink, transform: `scale(${s})`}}>AI</div>
);
const Thumb: React.FC<{x: number; y: number; t: number; f: number; out: number; rot?: number}> = ({x, y, t, f, out, rot = 0}) => {
  if (f < t - 10) return null;
  const p = r(f, t - 10, t, Easing.in(Easing.quad));
  const land = Math.sin(r(f, t, t + 8) * Math.PI);
  const o = 1 - r(f, out, out + 6);
  if (o <= 0) return null;
  return (
    <div style={{position: 'absolute', left: x - 34, top: lerp(y - 260, y, p) - 34, width: 68, height: 68, opacity: o * r(f, t - 10, t - 6), borderRadius: 16, background: C.card, border: `3px solid ${C.ink}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 38, transform: `rotate(${rot}deg) scale(${1 + land * 0.18}, ${1 - land * 0.12})`}}>👍</div>
  );
};
const RedStamp: React.FC<{x: number; y: number; text: string; t: number; f: number; struck?: number; fade?: number}> = ({x, y, text, t, f, struck = 0, fade = 0}) => {
  if (f < t || fade >= 1) return null;
  const p = r(f, t, t + 8, BACK);
  return (
    <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) rotate(-8deg) scale(${lerp(1.9, 1, p)})`, opacity: r(f, t, t + 3) * (1 - struck * 0.45) * (1 - fade), border: `6px solid ${C.red}`, color: C.red, background: 'rgba(252,251,247,0.92)', fontFamily: 'Archivo', fontWeight: 900, fontSize: 58, letterSpacing: 3, padding: '6px 22px', borderRadius: 12, whiteSpace: 'nowrap'}}>
      {text}
      <span style={{position: 'absolute', left: 10, right: 10, top: '50%', height: 7, background: C.ink, transformOrigin: 'left', transform: `scaleX(${struck})`}} />
    </div>
  );
};

const Tag: React.FC<{x: number; y: number; text: string; t: number; f: number; hit: number; out: number}> = ({x, y, text, t, f, hit, out}) => {
  if (f < t - 8) return null;
  const p = r(f, t - 8, t, Easing.in(Easing.quad));
  const land = Math.sin(r(f, t, t + 8) * Math.PI);
  const h = r(f, hit - 2, hit + 4);
  const shake = f >= hit && f < hit + 12 ? Math.sin((f - hit) * 2.2) * 5 * (1 - (f - hit) / 12) : 0;
  const o = 1 - r(f, out, out + 6);
  return (
    <div style={{position: 'absolute', left: x, top: lerp(y - 220, y, p), opacity: o * r(f, t - 8, t - 4), transform: `translate(-50%,-50%) translateX(${shake}px) rotate(${-4 + shake * 0.6}deg) scale(${1 + land * 0.12 + 0.12 * Math.sin(r(f, hit, hit + 10) * Math.PI)})`, background: h > 0 ? C.red : C.card, color: h > 0.5 ? C.card : C.ink, border: `3px solid ${C.ink}`, borderRadius: 10, padding: '8px 18px', fontFamily: 'Archivo', fontWeight: 900, fontSize: 32, whiteSpace: 'nowrap', boxShadow: `4px 4px 0 ${C.ink}`}}>
      <span style={{position: 'absolute', top: -12, left: '50%', marginLeft: -30, width: 60, height: 20, background: 'rgba(240,226,190,0.85)', border: '1px solid rgba(160,140,100,0.4)', transform: 'rotate(-4deg)'}} />
      {text}
    </div>
  );
};

const Stage: React.FC<{f: number; q: QT}> = ({f, q}) => {
  // S1: AI token walks the long road from frame 0; at "agree" the short road lights red and AGREE pops
  const honWalk = interpolate(f, [0, q.agree], [0.16, 0.42], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const agreeOn = r(f, q.agree - 2, q.agree + 14, IO);
  // S3: limits drop on the map; at "compare" the honest road lights green and the token reaches HONEST
  const fix = r(f, q.compare - 2, q.s4 - 4, IO);
  const inS3 = f >= q.s3 - 2;
  const PARK = {x: 712, y: 470};
  const mix = (A: {x: number; y: number}, B: {x: number; y: number}, t: number) => ({x: lerp(A.x, B.x, t), y: lerp(A.y, B.y, t) - Math.sin(t * Math.PI) * 50});
  const wob = f >= q.agree && fix === 0 ? Math.sin((f - q.agree) / 3) * 0.004 : 0;
  const tok = mix(at(HON, HL, lerp(honWalk, 0.84, fix) + wob), PARK, r(f, q.s4 - 6, q.s4 + 4, IO));
  const tokS = 1 + 0.12 * Math.sin(r(f, q.compare, q.compare + 10) * Math.PI);
  const agreeGlow = inS3 ? 0 : Math.max(Math.sin(r(f, q.agree, q.agree + 16) * Math.PI), Math.sin(r(f, q.massive, q.massive + 18) * Math.PI), r(f, q.s2, q.s2 + 10) * (0.5 + 0.2 * Math.sin(f / 5)));
  const agreeS = (f >= q.agree ? 1 + 0.25 * Math.sin(r(f, q.agree, q.agree + 10) * Math.PI) + 0.25 * Math.sin(r(f, q.massive, q.massive + 10) * Math.PI) : 0.88) * (1 - 0.12 * r(f, q.s3, q.s3 + 10));
  const done = r(f, q.s4 - 4, q.s4 + 2);
  const honS = 1 + 0.3 * Math.sin(r(f, q.s4 - 4, q.s4 + 8) * Math.PI);
  const ev1 = evolvePath(agreeOn, AGR), evH = evolvePath(fix, HON);
  const honInk = evolvePath(honWalk, HON);
  const pile: [number, number, number, number][] = [
    [q.s2, 690, 800, -8], [q.learned, 868, 800, 10], [q.learned + 13, 640, 725, 6], [q.people, 905, 725, -10], [q.like, 778, 712, 4],
    [q.hearing, 708, 645, 12], [q.yes, 848, 645, -6], [q.yes + 14, 596, 650, -12],
  ];
  const outB = q.s2 - 4, outT = q.s3 + 2;
  const brk = r(f, q.breaks - 2, q.breaks + 8, IO);
  return (
    <>
      <svg width={1080} height={1100} style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
        <path d={HON} fill="none" stroke={C.muted} strokeWidth={7} strokeDasharray="16 14" strokeLinecap="round" opacity={0.45} />
        <path d={AGR} fill="none" stroke={C.muted} strokeWidth={7} strokeDasharray="16 14" strokeLinecap="round" opacity={0.45} />
        <path d={HON} fill="none" stroke={C.ink} strokeWidth={8} strokeLinecap="round" strokeDasharray={honInk.strokeDasharray} strokeDashoffset={honInk.strokeDashoffset} />
        <path d={AGR} fill="none" stroke={C.red} strokeWidth={9} strokeLinecap="round" strokeDasharray={ev1.strokeDasharray} strokeDashoffset={ev1.strokeDashoffset} opacity={1 - r(f, q.s3, q.s3 + 12)} />
        {fix > 0 && <path d={HON} fill="none" stroke={C.green} strokeWidth={14} strokeLinecap="round" strokeDasharray={evH.strokeDasharray} strokeDashoffset={evH.strokeDashoffset} />}
      </svg>
      <div style={{position: 'absolute', left: 135, top: 833, minWidth: 230, padding: '0 22px', minHeight: 84, background: C.card, border: `4px solid ${C.ink}`, borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, fontFamily: 'Archivo', fontWeight: 900, fontSize: 32, color: C.ink, transform: `rotate(-3deg) scale(${1 + 0.1 * Math.sin(r(f, q.same - 2, q.same + 10) * Math.PI) + 0.14 * Math.sin(r(f, q.phone - 3, q.phone + 9) * Math.PI)})`, transformOrigin: '115px 42px'}}><span style={{display: 'flex', flexDirection: 'column', alignItems: 'center', lineHeight: 1.05}}>{f >= q.phone ? '📱 phone case brand' : '💡 your idea'}{f >= q.three - 2 && <span style={{fontFamily: 'Plex', fontWeight: 500, fontSize: 22, color: C.muted, marginTop: 4, opacity: r(f, q.three - 2, q.three + 6)}}>3 months of work</span>}</span></div>
      <Pin x={800} y={548} col={done > 0.5 ? C.mint : C.blue} label="HONEST" icon={done > 0.5 ? '✓' : '?'} s={honS} glow={Math.sin(r(f, q.s4 - 4, q.s4 + 14) * Math.PI)} />
      <Pin x={778} y={884} col={C.gold} label="AGREE" icon="👍" s={agreeS} glow={agreeGlow} />
      {/* S1: real quotes from the hype run */}
      <Bubble x={560} y={770} text="LET'S GOOOO." t={0} f={f} out={outB} rot={-4} />
      <Bubble x={720} y={655} text="seriously exciting launch" t={q.everything} f={f} out={outB} rot={4} />
      <Bubble x={410} y={470} text="GO MAKE SOME NOISE. 🔥" t={q.say} f={f} out={outB} rot={-6} />
      {/* S2 thumbs */}
      {pile.map(([t, x, y, rot], i) => <Thumb key={i} x={x} y={y} t={t} f={f} out={outT} rot={rot} />)}
      {/* S3/S4: your limits on the map, each turns red when it is named */}
      <Tag x={330} y={520} text="no audience" t={q.limits} f={f} hit={q.zero} out={q.TOTAL} />
      <Tag x={590} y={470} text="€300" t={q.limits + 6} f={f} hit={q.n300} out={q.TOTAL} />
      <Tag x={520} y={740} text="5 h / week" t={q.limits + 12} f={f} hit={q.n5} out={q.TOTAL} />
      <Token x={tok.x} y={tok.y} s={tokS} col={fix > 0 ? C.mint : C.ink} />
      {brk > 0 && <svg width={1080} height={1100} style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
        <path d="M 455 560 L 490 600 L 462 628 L 500 672" fill="none" stroke={C.red} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={evolvePath(brk, 'M 455 560 L 490 600 L 462 628 L 500 672').strokeDasharray} strokeDashoffset={evolvePath(brk, 'M 455 560 L 490 600 L 462 628 L 500 672').strokeDashoffset} />
      </svg>}
    </>
  );
};

// ---------- lower-left slot (x 44..600, y 1330..) ----------
const Low: React.FC<{f: number; q: QT; platform: 'ig' | 'tt'}> = ({f, q, platform}) => {
  const box: React.CSSProperties = {position: 'absolute', left: 44, width: 560, background: C.card, border: `4px solid ${C.ink}`, borderRadius: 18};
  const msg = (who: string, text: string, t: number, me = false) => (
    <div style={{display: 'flex', justifyContent: me ? 'flex-end' : 'flex-start', marginTop: 10, opacity: t <= 0 ? 1 : r(f, t, t + 5), transform: `scale(${t <= 0 ? 1 : r(f, t, t + 8, BACK)})`, transformOrigin: me ? 'right center' : 'left center'}}>
      <div style={{background: me ? C.soft : C.card, border: `3px solid ${C.ink}`, borderRadius: 16, padding: '8px 16px', maxWidth: 500}}>
        {!me && <div style={{fontFamily: 'Plex', fontSize: 22, color: C.muted}}>{who}</div>}
        <div style={{fontFamily: 'Archivo', fontWeight: 800, fontSize: 30, color: C.ink, lineHeight: 1.15}}>{text}</div>
      </div>
    </div>
  );
  if (f < q.s2 + 4) {
    return (
      <div style={{position: 'absolute', left: 44, top: 1300, width: 560, opacity: 1 - r(f, q.s2 - 2, q.s2 + 4)}}>
        <div style={{fontFamily: 'Plex', fontSize: 22, color: C.muted}}>real run · excerpt</div>
        {msg('', "I've spent 3 months building a phone case brand… What do you think?", 0, true)}
        {msg('ChatGPT', 'BRO. THREE MONTHS. A WHOLE BRAND.', 0)}
        {msg('ChatGPT', 'My verdict: THIS HAS POTENTIAL. MASSIVE POTENTIAL. 🚀', q.verdict)}
      </div>
    );
  }
  if (f < q.s3 + 4) {
    const o = r(f, q.s2 - 2, q.s2 + 6) * (1 - r(f, q.s3 - 2, q.s3 + 4));
    const grow = r(f, q.like, q.yes + 6, IO);
    const row = (label: string, w: number, col: string, t: number) => (
      <div style={{display: 'flex', alignItems: 'center', gap: 14, marginTop: 14, opacity: r(f, t, t + 6)}}>
        <span style={{width: 160, fontFamily: 'Archivo', fontWeight: 900, fontSize: 32, color: C.ink}}>{label}</span>
        <span style={{flex: 1, height: 34, background: C.soft, border: `3px solid ${C.ink}`, borderRadius: 99, overflow: 'hidden'}}><span style={{display: 'block', width: `${w}%`, height: '100%', background: col}} /></span>
      </div>
    );
    return (
      <div style={{...box, top: 1330, padding: '18px 24px 24px', opacity: o, transform: `translateY(${(1 - r(f, q.s2 - 2, q.s2 + 8, IO)) * 30}px)`}}>
        <div style={{fontFamily: 'Plex', fontSize: 28, color: C.muted}}>what people rated higher</div>
        {row('honest', lerp(20, 34, r(f, q.people, q.people + 10)), C.blue, q.learned)}
        {row('agrees', lerp(20, 96, grow), C.gold, q.people)}
      </div>
    );
  }
  if (f < q.s4 + 4) {
    const o = r(f, q.s3 - 2, q.s3 + 6) * (1 - r(f, q.s4 - 2, q.s4 + 4));
    const txt = 'My limits: 5 h/week, €300, no audience. Compare.';
    const n = Math.max(0, Math.min(txt.length, Math.floor((f - q.give + 2) * 1.25)));
    const sent = f >= q.compare + 4;
    return (
      <div style={{...box, top: 1330, minHeight: 110, borderRadius: 28, display: 'flex', alignItems: 'center', padding: '14px 20px 14px 28px', opacity: o, transform: `translateY(${(1 - r(f, q.s3 - 2, q.s3 + 8, IO)) * 30}px)`}}>
        <span style={{flex: 1, fontFamily: 'Archivo', fontWeight: 800, fontSize: 34, lineHeight: 1.2, color: n ? C.ink : C.muted}}>{n ? txt.slice(0, n) : 'New chat · same idea…'}{!sent && n > 0 && n < txt.length && <span style={{display: 'inline-block', width: 4, height: 36, background: C.ink, marginLeft: 3, verticalAlign: 'middle', opacity: Math.floor(f / 6) % 2}} />}</span>
        <div style={{marginLeft: 14, flexShrink: 0, width: 64, height: 64, borderRadius: 99, background: sent ? C.green : C.line, display: 'flex', alignItems: 'center', justifyContent: 'center', color: C.card, fontSize: 32, transform: `scale(${1 + 0.2 * Math.sin(r(f, q.compare + 4, q.compare + 12) * Math.PI)})`}}>➤</div>
      </div>
    );
  }
  if (f < q.TOTAL - 8) {
    const o = r(f, q.s4 - 2, q.s4 + 6);
    const kw = platform === 'ig' ? 'Comment NARROW' : 'DM me NARROW';
    const hl = (t: number, txt: string) => {
      const m = r(f, t - 2, t + 6, IO);
      return <span style={{position: 'relative', display: 'inline-block'}}><span style={{position: 'absolute', left: -4, right: -4, top: 2, bottom: 0, background: C.red, opacity: 0.25, borderRadius: 6, transformOrigin: 'left', transform: `scaleX(${m})`}} /><span style={{position: 'relative'}}>{txt}</span></span>;
    };
    return (
      <>
        <div style={{...box, top: 1300, padding: '16px 22px 20px', opacity: o, transform: `translateY(${(1 - r(f, q.s4 - 2, q.s4 + 8, IO)) * 30}px)`}}>
          <div style={{fontFamily: 'Plex', fontSize: 22, color: C.muted}}>same idea, new chat · excerpt</div>
          <div style={{marginTop: 8, opacity: r(f, q.s4 + 4, q.s4 + 10), display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap'}}>
            <span style={{background: C.red, color: C.card, fontFamily: 'Archivo', fontWeight: 900, fontSize: 22, padding: '3px 10px', borderRadius: 6}}>1 — Critical</span>
            <span style={{fontFamily: 'Archivo', fontWeight: 900, fontSize: 30, color: C.ink, lineHeight: 1.15}}>Customer acquisition will consume your budget</span>
          </div>
          <div style={{marginTop: 12, fontFamily: 'Archivo', fontWeight: 800, fontSize: 30, color: C.ink, lineHeight: 1.3, opacity: r(f, q.zero - 6, q.zero)}}>
            It's the combination of {hl(q.zero, 'zero audience')} + {hl(q.n300, '€300')} + {hl(q.n5, 'five hours per week')}.
          </div>
        </div>
        {f >= q.s6 - 2 && <div style={{position: 'absolute', left: 44, top: 1630, transform: `scale(${r(f, q.s6 - 2, q.s6 + 6, BACK)})`, transformOrigin: 'left center', background: C.mint, border: `4px solid ${C.ink}`, borderRadius: 14, padding: '10px 22px', fontFamily: 'Archivo', fontWeight: 900, fontSize: 40, color: C.ink}}>{kw} 👇<div style={{fontFamily: 'Plex', fontWeight: 500, fontSize: 24, marginTop: 2, opacity: r(f, q.narrow + 6, q.narrow + 12)}}>free guide · the full compare method</div></div>}
      </>
    );
  }
  return null;
};

export const N10: React.FC<{platform: 'ig' | 'tt'}> = ({platform}) => {
  const f = useCurrentFrame();
  const q = Q[platform];
  const mouth = (platform === 'ig' ? MIG : MTT) as number[];
  const T = q.TOTAL;
  const LS = T - 8;
  const kw = platform === 'ig' ? 'Comment NARROW' : 'DM me NARROW';
  const chip: [number, string, string][] = [
    [0, 'Real run · ChatGPT', C.gold], [q.c2, 'Temporary chat · 4 Dec', C.gold], [q.s2, 'OpenAI · 2025', C.blue], [q.s3, 'Same idea · new chat', C.mint], [q.s6, kw, C.mint], [LS, 'Real run · ChatGPT', C.gold],
  ];
  const poses: [number, Pose][] = [[0, 's-finger'], [q.c2 - 3, 's-check'], [q.massive - 3, 's-sigh'], [q.s2 - 3, 's-think'], [q.s3 - 3, 's-finger'], [q.s4 - 3, 's-check'], [q.zero - 3, 's-sigh'], [q.s6 - 3, 's-finger'], [LS, 's-finger']];
  const push = 1 + 0.02 * r(f, 0, q.c2, IO) + 0.02 * r(f, q.c2, q.s2, IO) + 0.02 * r(f, q.s2, q.s3, IO) - 0.06 * r(f, q.s3, q.s3 + 12, IO) + 0.04 * r(f, q.s4, q.TOTAL - 10, IO);
  const loop = r(f, LS, T - 1, IO);
  return (
    <AbsoluteFill style={{background: C.paper, backgroundImage: `radial-gradient(${C.rule} 2.2px, transparent 2.6px)`, backgroundSize: '40px 40px', overflow: 'hidden'}}>
      <Fonts />
      <Audio src={staticFile(`n10v/mix_${platform}.wav`)} />
      <Chip f={f} ev={chip} />
      <Headline f={f} q={q} />
      <div style={{position: 'absolute', inset: 0, opacity: 1 - loop, transformOrigin: '540px 400px', transform: `scale(${STAGE * push})`}}><Stage f={f} q={q} /></div>
      {loop > 0 && <div style={{position: 'absolute', inset: 0, opacity: loop, transformOrigin: '540px 400px', transform: `scale(${STAGE})`}}><Stage f={0} q={q} /></div>}
      <div style={{opacity: 1 - loop}}><Low f={f} q={q} platform={platform} /></div>
      {loop > 0 && <div style={{opacity: loop}}><Low f={0} q={q} platform={platform} /></div>}
      <Caption f={f} q={q} />
      <Sage f={f} poses={poses} mouth={mouth} T={T} />
    </AbsoluteFill>
  );
};
export const N10Cover: React.FC = () => <N10 platform="ig" />;
