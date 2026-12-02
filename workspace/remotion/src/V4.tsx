// V-4 · "Stop typing 'make it look professional'" (VIDEO → The Video Brief, section 13 p15)
// Reference: @beshhq "Stop prompting cinematic" (13x, 2.3% leads): title on top, empty numbered list from frame 0,
// presenter centre, cut at ~4 s, list fills one item per beat with an example, CTA at the end.
// House style: W-8 (paper + ruled lines, ink cards with tape, status chip, Archivo 900, mint caption highlight, Sage from N9).
// remocn: ScribbleCircle, Squiggle, RollingNumber, Caret, TrimBurst, ImpactShake-style nudge, whip.
// Real footage: v4runC.mp4 (Claude, "make it look professional"), v4runB.mp4 (same ad, ban list pasted), 2 Dec 2026.
import React from 'react';
import {AbsoluteFill, Audio, Easing, Img, interpolate, OffthreadVideo, Sequence, staticFile, useCurrentFrame, random} from 'remotion';
import {ScribbleCircle} from '@/components/remocn/scribble-circle';
import {Squiggle} from '@/components/remocn/squiggle';
import {RollingNumber} from '@/components/remocn/rolling-number';
import {Caret} from '@/components/remocn/caret';
import {TrimBurst} from '@/components/remocn/trim-burst';
import TIG from './v4timing_ig.json';
import TTT from './v4timing_tt.json';
import MIG from './v4mouth_ig.json';
import MTT from './v4mouth_tt.json';

const C = {paper: '#E9E5DA', rule: '#D7D1C3', card: '#FCFBF7', ink: '#181714', mint: '#6BE0A0', gold: '#F2B632', red: '#D9534A', muted: '#7A7468', green: '#2F7A52', line: '#DCD7CB', soft: '#F1EEE4'};
const OUT = Easing.bezier(0.42, 0, 0.18, 1);
const IO = Easing.bezier(0.65, 0, 0.35, 1);
const BACK = Easing.out(Easing.back(1.6));
const r = (f: number, a: number, b: number, e = OUT) => interpolate(f, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: e});
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const hx = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mix = (a: string, b: string, t: number) => { const x = hx(a), y = hx(b), k = Math.max(0, Math.min(1, t)); return `rgb(${x.map((v, i) => Math.round(v + (y[i] - v) * k)).join(',')})`; };

type W = {w: string; s: number; e: number};
type Line = {id: string; start: number; end: number; words: W[]};
type T = {lines: Line[]; end: number; total: number};

// ---------- timing ----------
const prep = (t: T) => {
  const L = (id: string) => t.lines.find((l) => l.id === id)!;
  const wd = (id: string, word: string, nth = 0) => L(id).words.filter((w) => w.w.replace(/[^A-Za-z]/g, '').toLowerCase() === word)[nth].s;
  // 13 items = sentences of lines 03-06
  const items: number[] = [];
  ['03', '04', '05', '06'].forEach((id) => {
    let startNext = true;
    L(id).words.forEach((w) => { if (startNext) items.push(w.s); startNext = /[.]$/.test(w.w); });
  });
  if (items.length !== 13) throw new Error('items ' + items.length);
  // caption chunks: max 3 words, break after punctuation
  const CH: {words: W[]; from: number}[] = [];
  t.lines.forEach((l) => {
    let cur: W[] = [];
    l.words.forEach((w, i) => {
      cur.push(w);
      const nextQuote = i < l.words.length - 1 && /^["“]/.test(l.words[i + 1].w);
      if (cur.length === 3 || nextQuote || /[.,:]["”]?$/.test(w.w) || i === l.words.length - 1) { CH.push({words: cur, from: cur[0].s - 3}); cur = []; }
    });
  });
  CH[0].from = 0;
  const TOTAL = t.total;
  return {
    TOTAL, END: t.end, CH, items,
    prof: wd('01', 'professional'), typing: wd('01', 'typing'),
    paste: L('02').start, list: wd('02', 'list'), instead: wd('02', 'instead'),
    cut: L('03').start,
    ask: L('07').start, askPro: wd('07', 'professional'),
    glows: wd('08', 'glows'), dark: wd('08', 'dark'), zoom: wd('08', 'zoom'),
    same: L('09').start, pasted: wd('09', 'pasted'), all: wd('09', 'all'), three: wd('09', 'three'), gone: wd('09', 'gone'),
    cta: L('10').start, kw: L('10').words[2].s, ctaEnd: L('10').end,
  };
};
const Q = {ig: prep(TIG as T), tt: prep(TTT as T)};
type QT = ReturnType<typeof prep>;
export const V4_TOTAL = {ig: Q.ig.TOTAL, tt: Q.tt.TOTAL};

const Fonts: React.FC = () => (
  <style>{`
@font-face{font-family:Archivo;src:url(${staticFile('archivo-variable.woff2')}) format('woff2');font-weight:100 900;font-stretch:62% 125%}
@font-face{font-family:Newsreader;src:url(${staticFile('newsreader-variable.woff2')}) format('woff2');font-weight:200 800;font-style:normal italic}
@font-face{font-family:Plex;src:url(${staticFile('plex-mono-500.woff2')}) format('woff2');font-weight:500}
`}</style>
);

// ---------- captions (P-7/W-8 system): ink, spoken word in mint ----------
const Caption: React.FC<{f: number; q: QT}> = ({f, q}) => {
  const LS = q.TOTAL - 12;
  let ci = 0;
  q.CH.forEach((c, i) => { if (f >= c.from) ci = i; });
  const loop = r(f, LS, q.TOTAL - 1, IO);
  const view = (c: {words: W[]}, o: number, y: number, first: boolean) => (
    <div style={{position: 'absolute', left: 44, top: 990, display: 'flex', columnGap: 14, opacity: o, transform: `translateY(${y}px)`, whiteSpace: 'nowrap'}}>
      {c.words.map((w, i) => {
        const s0 = w.s, nx = i < c.words.length - 1 ? c.words[i + 1].s : 1e9;
        const a = first ? (i === 0 ? 1 : 0) : (i === 0 && f < s0 ? 1 : r(f, s0 - 3, s0 - 1)) * (1 - r(f, nx - 3, nx - 1));
        return (
          <span key={i} style={{position: 'relative', fontFamily: 'Archivo', fontWeight: 900, fontSize: 62, lineHeight: 1.12, letterSpacing: -1.5, color: C.ink, padding: '0 8px', margin: '0 -8px'}}>
            <span style={{position: 'absolute', inset: 0, borderRadius: 10, background: C.mint, opacity: a}} />
            <span style={{position: 'relative'}}>{w.w.replace(/^"|"$/g, '').replace(/\."$/, '.')}</span>
          </span>
        );
      })}
    </div>
  );
  const from = q.CH[ci].from;
  const xi = ci === 0 ? 1 : r(f, from, from + 4);
  const fade = 1 - r(f, LS - 4, LS + 2, IO);
  return (
    <>
      <div style={{opacity: fade * (1 - loop)}}>
        {ci > 0 && xi < 1 && view(q.CH[ci - 1], 1 - xi, 0, false)}
        {view(q.CH[ci], xi, (1 - xi) * 10, false)}
      </div>
      {loop > 0 && view(q.CH[0], loop, 0, true)}
    </>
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
  const breathe = Math.sin((2 * Math.PI * f * 6) / T);
  const k = 0.95, H = 1121 * k, ax = 845, top = 1130;
  const lv = f >= T - 3 ? 0 : mouth[f] ?? 0;
  const src = lv === 0 ? `sage/${p}.png` : lv === 1 ? `sage/${p}-mid.png` : `sage/${p}-open.png`;
  return (
    <div style={{position: 'absolute', left: ax - MOUTH[p] * k, top: top + breathe * 2.5, width: 700, height: H, transformOrigin: `${MOUTH[p] * k}px ${H * 0.45}px`, transform: `scale(${1 + pop + breathe * 0.004})`}}>
      <Img src={staticFile(src)} style={{position: 'absolute', left: 0, top: 0, height: H}} />
    </div>
  );
};

// ---------- status chip (W-8) ----------
const Chip: React.FC<{f: number; ev: [number, React.ReactNode, string][]}> = ({f, ev}) => {
  let i = 0;
  ev.forEach(([t], k) => { if (f >= t) i = k; });
  const [t, label, col] = ev[i];
  const p = i === 0 ? 1 : r(f, t, t + 8, IO);
  const prev = i > 0 ? ev[i - 1] : ev[0];
  const pop = i > 0 ? Math.sin(r(f, t, t + 10) * Math.PI) : 0;
  const txt: React.CSSProperties = {gridArea: '1 / 1', fontFamily: 'Archivo', fontWeight: 900, fontSize: 34, letterSpacing: 1.2, color: C.card, whiteSpace: 'nowrap', lineHeight: '60px', display: 'flex', alignItems: 'center', gap: 8};
  return (
    <div style={{position: 'absolute', left: 44, top: 150, transform: `scale(${1 + pop * 0.06})`, transformOrigin: 'left center', display: 'flex', alignItems: 'center', gap: 14, background: C.ink, borderRadius: 999, padding: '0 28px 0 20px', height: 60}}>
      {/* slop-ok(shadow): hard spread ring that pulses on a status change, no blur, same as W-8 */}
      <span style={{width: 22, height: 22, borderRadius: 99, background: mix(prev[2], col, p), boxShadow: `0 0 0 ${6 * pop}px ${col}55`}} />
      <span style={{display: 'grid', overflow: 'hidden', height: 60}}>
        {p < 1 && <span style={{...txt, transform: `translateY(${-p * 60}px)`, opacity: 1 - p}}>{prev[1]}</span>}
        <span style={{...txt, transform: `translateY(${(1 - p) * 60}px)`}}>{label}</span>
      </span>
    </div>
  );
};

const BanCount: React.FC<{f: number; items: number[]}> = ({f, items}) => {
  const n = items.filter((t) => f >= t).length;
  return <>Ban list · <span style={{display: 'inline-block', minWidth: n >= 10 ? 40 : 20}}>{n === 0 ? 0 : <Sequence from={items[n - 1]} layout="none"><RollingNumber from={n - 1} to={n} duration={0.25} fontSize={34} fontFamily="Archivo" fontWeight={900} color={C.card} inline /></Sequence>}</span>/13</>;
};

// ---------- headline ----------
const Headline: React.FC<{f: number; q: QT}> = ({f, q}) => {
  const swap = r(f, q.cut, q.cut + 6, IO);
  const back = r(f, q.TOTAL - 12, q.TOTAL - 1, IO);
  const strike = Math.min(r(f, q.prof + 1, q.prof + 13), 1 - back);
  const showA = 1 - swap + back;
  const hs: React.CSSProperties = {fontFamily: 'Archivo', fontWeight: 900, fontSize: 64, lineHeight: 1.04, letterSpacing: -2, color: C.ink, whiteSpace: 'nowrap'};
  return (
    <div style={{position: 'absolute', left: 44, top: 232, width: 1000, height: 150}}>
      {showA > 0 && (
        <div style={{...hs, position: 'absolute', opacity: Math.min(1, showA), transform: `translateY(${(1 - Math.min(1, showA)) * -14}px)`}}>
          Stop typing<br />
          <span style={{position: 'relative', display: 'inline-block'}}>
            <span style={{position: 'absolute', left: -6, top: 10, height: 58, width: `calc(${r(f, q.typing, q.prof + 4, IO)} * (100% + 12px))`, background: C.mint, borderRadius: 8, opacity: 0.85 * (1 - r(f, q.cut - 6, q.cut))}} />
            <span style={{position: 'relative'}}>“make it look</span>
          </span><span style={{position: 'relative', display: 'inline-block', marginLeft: 18}}>
            <span style={{position: 'absolute', left: -6, top: 10, height: 58, width: `calc(${r(f, q.prof - 4, q.prof + 6, IO)} * (100% + 12px))`, background: C.mint, borderRadius: 8, opacity: 0.85 * (1 - r(f, q.prof + 8, q.prof + 16))}} />
            <span style={{position: 'relative'}}>professional</span>
            {strike > 0 && (
              <svg width={420} height={60} style={{position: 'absolute', left: -12, top: 12, overflow: 'visible'}}>
                <path d="M4 34 C 120 22, 250 42, 400 20" stroke={C.red} strokeWidth={10} fill="none" strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - strike} />
              </svg>
            )}
          </span>”
        </div>
      )}
      {swap > 0 && back < 1 && (
        <div style={{...hs, position: 'absolute', opacity: swap * (1 - back), transform: `translateY(${(1 - swap) * 14}px)`}}>
          13 things that make<br />a video look AI-made
        </div>
      )}
      {/* green squiggle under the headline: drawn on frame 0, redrawn at the cut */}
      {(f < q.cut || back > 0) && <div style={{position: 'absolute', left: -44, top: -232, width: 1080, height: 1920, opacity: f < q.cut ? 1 : back}}>
        <Sequence from={-60} layout="none"><Squiggle shape="wave" x={0.04} y={0.198} length={520} amplitude={8} wavelength={46} weight={8} color={C.green} hold={99999} erase={false} /></Sequence>
      </div>}
      {f >= q.cut && back < 1 && <div style={{position: 'absolute', left: -44, top: -232, width: 1080, height: 1920, opacity: 1 - back}}>
        <Sequence from={q.cut + 2} layout="none"><Squiggle shape="wave" x={0.04} y={0.198} length={640} amplitude={8} wavelength={46} weight={8} color={C.green} hold={99999} erase={false} /></Sequence>
      </div>}
    </div>
  );
};

// ---------- the screen card ----------
const SW = 1000, SH = 562;
const tape = (side: 'l' | 'r') => <div style={{position: 'absolute', [side]: side === 'l' ? 40 : 170, top: -24, width: 150, height: 46, background: 'rgba(240,226,190,0.78)', border: '1px solid rgba(160,140,100,0.35)', transform: `rotate(${side === 'l' ? -8 : 7}deg)`, zIndex: 4} as React.CSSProperties} />;
const Tag: React.FC<{children: React.ReactNode; bg?: string; fg?: string; x?: number; y?: number; o?: number}> = ({children, bg = C.card, fg = C.ink, x = 18, y = 36, o = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, padding: '6px 16px', borderRadius: 10, background: bg, color: fg, fontFamily: 'Archivo', fontWeight: 800, fontSize: 26, border: `3px solid ${C.ink}`, opacity: o, whiteSpace: 'nowrap', zIndex: 3}}>{children}</div>
);
const Vid: React.FC<{src: string; from: number; start: number}> = ({src, from, start}) => (
  <Sequence from={from} layout="none"><OffthreadVideo src={staticFile(src)} startFrom={start} muted style={{position: 'absolute', left: 0, top: 0, width: SW, height: SH, objectFit: 'cover'}} /></Sequence>
);

// ---------- 13 examples (each keeps moving; "example" unless real) ----------
const Box: React.FC<{children?: React.ReactNode; bg?: string}> = ({children, bg = C.card}) => <AbsoluteFill style={{background: bg, overflow: 'hidden'}}>{children}</AbsoluteFill>;
const ex = (i: number, lf: number, at: number): React.ReactNode => {
  const sl = (k: number, d = 0) => r(lf, d - 6 + k * 4, d + k * 4 + 6);
  switch (i) {
    case 0: // shadows on boxes
      // slop-ok(shadow): this example shows banned item 1 on purpose, labelled "example"
      return <Box bg="#F4F1EA">{[0, 1, 2].map((k) => <div key={k} style={{position: 'absolute', left: 90 + k * 290, top: 140 + (1 - sl(k)) * 80, opacity: sl(k), width: 240, height: 280, borderRadius: 22, background: '#fff', boxShadow: '0 30px 60px rgba(0,0,0,0.35), 0 10px 20px rgba(0,0,0,0.25)'}}><div style={{margin: 30, height: 18, width: 120, borderRadius: 9, background: '#D9D5CB'}} /><div style={{margin: '0 30px', height: 14, width: 170, borderRadius: 7, background: '#ECE9E1'}} /></div>)}</Box>;
    case 1: // glows, dark edges: REAL
      return <><Vid src="v4runC.mp4" from={at} start={150} /><Tag bg={C.gold}>Claude, today · real</Tag></>;
    case 2: // icon grid
      return <Box>{Array.from({length: 9}).map((_, k) => { const p = r(lf, k * 2.5, k * 2.5 + 8, BACK); const x = 230 + (k % 3) * 200, y = 70 + Math.floor(k / 3) * 150; return <div key={k} style={{position: 'absolute', left: x, top: y, width: 130, textAlign: 'center', transform: `scale(${p})`}}><div style={{width: 84, height: 84, margin: '0 auto', borderRadius: 24, background: ['#B9D7F7', '#F7C9B9', '#C9F0D6'][k % 3]}} /><div style={{fontFamily: 'Archivo', fontWeight: 700, fontSize: 22, color: C.muted, marginTop: 6}}>{['Fast', 'Secure', 'Smart'][k % 3]}</div></div>; })}</Box>;
    case 3: // nothing moving
      return <Box bg="#20304A"><div style={{position: 'absolute', left: 70, top: 150, fontFamily: 'Newsreader', fontSize: 84, color: '#fff'}}>Our mission</div><div style={{position: 'absolute', left: 74, top: 270, fontFamily: 'Archivo', fontSize: 30, color: '#B8C4D9'}}>We help teams do more with less.</div><div style={{position: 'absolute', right: 26, bottom: 22, fontFamily: 'Plex', fontSize: 34, color: C.gold}}>0:0{Math.min(9, 1 + Math.floor(lf / 15))}</div><div style={{position: 'absolute', right: 26, top: 22, fontFamily: 'Archivo', fontWeight: 800, fontSize: 26, color: C.gold}}>nothing moves</div></Box>;
    case 4: { // text parked on top
      const y = Math.sin(lf / 7) * 18;
      return <Box bg="#EFEAE0"><div style={{position: 'absolute', top: 24, left: 0, right: 0, textAlign: 'center', fontFamily: 'Archivo', fontWeight: 900, fontSize: 56, color: C.ink}}>NEW COLLECTION</div><div style={{position: 'absolute', left: 430, top: 300 + y, width: 140, height: 190, borderRadius: 18, background: '#C99A68', transform: `rotate(${Math.sin(lf / 9) * 8}deg)`}} /><div style={{position: 'absolute', left: 420, top: 520, width: 160, height: 18, borderRadius: 99, background: 'rgba(0,0,0,0.12)'}} /></Box>;
    }
    case 5: { // flashes, black cuts: film strip, slowed
      const x = 20 - lf * 5; // one slow continuous slide, no wrap (a wrap would jump)
      return <Box bg="#2A2723">{Array.from({length: 9}).map((_, k) => { const black = k % 3 === 1; return <div key={k} style={{position: 'absolute', left: x + k * 260, top: 150, width: 230, height: 260, borderRadius: 8, background: black ? '#000' : ['#C9A27A', '#8FB3A0', '#D7C1A1'][k % 3], outline: black ? `5px solid ${C.red}` : 'none'}}>{black && <div style={{position: 'absolute', bottom: 10, left: 0, right: 0, textAlign: 'center', fontFamily: 'Archivo', fontWeight: 800, fontSize: 22, color: C.red}}>cut to black</div>}</div>; })}<div style={{position: 'absolute', left: 0, right: 0, top: 110, height: 16, backgroundImage: 'repeating-linear-gradient(90deg,#EEE 0 18px,transparent 18px 40px)', opacity: 0.6}} /><div style={{position: 'absolute', left: 0, right: 0, top: 436, height: 16, backgroundImage: 'repeating-linear-gradient(90deg,#EEE 0 18px,transparent 18px 40px)', opacity: 0.6}} /></Box>;
    }
    case 6: { // glitch, gentle (no strobing)
      const j = Math.floor(lf / 4);
      const dx = (random(`g${j}`) - 0.5) * 16, dy = (random(`h${j}`) - 0.5) * 6;
      const tx: React.CSSProperties = {position: 'absolute', left: 0, right: 0, top: 200, textAlign: 'center', fontFamily: 'Archivo', fontWeight: 900, fontSize: 150, letterSpacing: -4};
      return <Box bg="#15141A"><div style={{...tx, color: '#00E5FF', transform: `translate(${dx - 8}px,${dy}px)`, opacity: 0.8}}>LAUNCH</div><div style={{...tx, color: '#FF2E63', transform: `translate(${-dx + 8}px,${-dy}px)`, opacity: 0.8}}>LAUNCH</div><div style={{...tx, color: '#fff'}}>LAUNCH</div></Box>;
    }
    case 7: { // constant zoom: REAL + speed from its code
      const pts = Array.from({length: 40}, (_, k) => `${40 + k * 7},${70 - k * 1.2}`).join(' ');
      const dot = Math.min(39, lf * 0.6);
      return <><Vid src="v4runC.mp4" from={at} start={240} /><Tag bg={C.gold}>Claude, today · real</Tag>
        <div style={{position: 'absolute', right: 18, top: 18, width: 360, height: 120, borderRadius: 14, background: C.card, border: `3px solid ${C.ink}`, zIndex: 3, marginTop: 18}}>
          <div style={{position: 'absolute', left: 16, top: 8, fontFamily: 'Archivo', fontWeight: 800, fontSize: 22, color: C.ink}}>zoom speed (its code)</div>
          <svg width={360} height={120} style={{position: 'absolute', left: 0, top: 0}}><polyline points={pts} fill="none" stroke={C.red} strokeWidth={5} strokeLinecap="round" transform="translate(0,30)" /><circle cx={40 + dot * 7} cy={100 - dot * 1.2} r={8} fill={C.red} /></svg>
          <div style={{position: 'absolute', right: 14, bottom: 6, fontFamily: 'Plex', fontSize: 18, color: C.muted}}>never eases</div>
        </div></>;
    }
    case 8: { // fake colour filter: wipe over a real frame
      const w = r(lf, 4, 30, IO);
      return <><Vid src="v4runB.mp4" from={at} start={250} /><AbsoluteFill style={{clipPath: `inset(0 ${(1 - w) * 100}% 0 0)`, background: 'linear-gradient(135deg, rgba(255,140,40,0.55), rgba(0,150,160,0.55))', mixBlendMode: 'multiply'}} /><div style={{position: 'absolute', left: `${w * 100}%`, top: 0, bottom: 0, width: 5, background: C.ink, opacity: w < 1 ? 1 : 0}} /></>;
    }
    case 9: { // tweet-screenshot review
      const p = r(lf, 0, 12);
      return <Box bg="#EEF1F5"><div style={{position: 'absolute', left: 180, top: 100 + (1 - p) * 40, opacity: p, width: 640, height: 330, borderRadius: 24, background: '#fff', border: '2px solid #D5DBE3'}}><div style={{position: 'absolute', left: 30, top: 30, width: 70, height: 70, borderRadius: 99, background: '#C9D3E0'}} /><div style={{position: 'absolute', left: 116, top: 36, fontFamily: 'Archivo', fontWeight: 800, fontSize: 30, color: '#14171A'}}>Happy customer</div><div style={{position: 'absolute', left: 116, top: 74, fontFamily: 'Archivo', fontSize: 24, color: '#657786'}}>@customer</div><div style={{position: 'absolute', left: 30, top: 130, fontFamily: 'Archivo', fontSize: 40, color: '#14171A'}}>This changed everything.</div><div style={{position: 'absolute', left: 30, top: 250, fontFamily: 'Archivo', fontSize: 26, color: '#657786'}}>♥ {Math.round(lerp(120, 1840, r(lf, 6, 36)))}</div></div></Box>;
    }
    case 10: { // two bright buttons
      const pu = (o: number) => 1 + 0.04 * Math.sin((lf + o) / 4);
      const b: React.CSSProperties = {position: 'absolute', top: 230, width: 330, height: 110, borderRadius: 18, background: C.mint, fontFamily: 'Archivo', fontWeight: 900, fontSize: 40, color: C.ink, display: 'flex', alignItems: 'center', justifyContent: 'center'};
      return <Box><div style={{position: 'absolute', top: 90, left: 0, right: 0, textAlign: 'center', fontFamily: 'Archivo', fontWeight: 800, fontSize: 44, color: C.ink}}>Which one do I press?</div><div style={{...b, left: 150, transform: `scale(${pu(0)})`}}>Buy now</div><div style={{...b, left: 520, transform: `scale(${pu(6)})`}}>Start free</div></Box>;
    }
    case 11: // whoosh on every landing
      return <Box>{[0, 1, 2].map((k) => { const p = r(lf, k * 9, k * 9 + 8, OUT); return <React.Fragment key={k}><div style={{position: 'absolute', left: 110 + k * 280 - (1 - p) * 300, top: 90, opacity: p, width: 220, height: 160, borderRadius: 16, background: ['#F7C9B9', '#C9F0D6', '#B9D7F7'][k], border: `3px solid ${C.ink}`}} /><svg width={220} height={150} style={{position: 'absolute', left: 110 + k * 280, top: 330}}>{Array.from({length: 22}).map((_, b) => { const spike = Math.abs(b - 6) < 3 && p > 0.6 ? 1 : 0; const h = 6 + spike * (60 - Math.abs(b - 6) * 16) * r(lf, k * 9 + 6, k * 9 + 10); return <rect key={b} x={b * 10} y={75 - h} width={6} height={h * 2} rx={3} fill={spike ? C.red : C.line} />; })}</svg></React.Fragment>; })}<div style={{position: 'absolute', left: 0, right: 0, bottom: 26, textAlign: 'center', fontFamily: 'Archivo', fontWeight: 800, fontSize: 28, color: C.red}}>whoosh · whoosh · whoosh</div></Box>;
    case 12: { // voice cut mid-word
      const cut = r(lf, 8, 16);
      return <Box><svg width={SW} height={300} style={{position: 'absolute', left: 0, top: 120}}>{Array.from({length: 70}).map((_, b) => { const h = 10 + 70 * Math.abs(Math.sin(b * 0.55) * Math.sin(b * 0.13 + 1)); const gone = b > 44 && cut > 0.5; return <rect key={b} x={80 + b * 12} y={150 - h} width={7} height={h * 2} rx={3} fill={gone ? C.line : C.ink} opacity={gone ? 0.5 : 1} />; })}<line x1={80 + 44.5 * 12} x2={80 + 44.5 * 12} y1={150 - 120 * cut} y2={150 + 120 * cut} stroke={C.red} strokeWidth={8} strokeLinecap="round" /></svg><div style={{position: 'absolute', left: 0, right: 0, top: 440, textAlign: 'center', fontFamily: 'Archivo', fontWeight: 900, fontSize: 52, color: C.ink}}>“profess<span style={{color: C.red}}>—</span>”</div></Box>;
    }
  }
  return null;
};
const LABELS = ['Shadows on boxes', 'Glows, dark edges', 'Icon grids', 'Nothing moving', 'Text parked on top', 'Flashes, black cuts', 'Glitch transitions', 'One-speed zooms', 'Fake colour filters', 'Tweet-shot reviews', 'Two bright buttons', 'A whoosh per landing', 'Voice cut mid-word'];

// ---------- the list (note card, left) ----------
const ListCard: React.FC<{f: number; q: QT}> = ({f, q}) => {
  const back = r(f, q.TOTAL - 12, q.TOTAL - 1, IO);
  const cur = q.items.filter((t) => f >= t).length - 1;
  return (
    <div style={{position: 'absolute', left: 40, top: 1080, width: 560, height: 372, transform: `scale(${1 + 0.035 * Math.sin(r(f, q.paste, q.paste + 10) * Math.PI)})`, transformOrigin: '280px 186px', borderRadius: 18, background: C.card, border: `4px solid ${C.ink}`, padding: '8px 0 0 18px'}}>
      {LABELS.map((lab, i) => {
        const at = q.items[i];
        const slot = r(f, q.paste + 2 + i * 2, q.paste + 12 + i * 2);
        const ip = r(f, at, at + 7) * (1 - back);
        const on = i === cur && f < q.ask;
        const mark = i === 1 || i === 7 ? (f >= q.glows && i === 1) || (f >= q.zoom && i === 7) : false;
        const ok = mark && f >= (i === 1 ? q.all : q.gone);
        return (
          <div key={i} style={{position: 'relative', height: 27.4, display: 'flex', alignItems: 'center', fontFamily: 'Archivo', fontSize: 23}}>
            <span style={{width: 40, fontWeight: 800, color: ip > 0 ? C.ink : C.muted}}>{i + 1}.</span>
            <div style={{position: 'relative', height: 27, width: 470}}>
              <div style={{position: 'absolute', left: 0, top: 21, height: 3, width: 300 * slot * (1 - ip) * (1 - back), background: C.line, borderRadius: 2}} />
              {i === 0 && f >= q.paste + 8 && f < at && <span style={{position: 'absolute', left: 0, top: 2}}><Caret color={C.ink} width={3} height={22} blink /></span>}
              {ip > 0 && (
                <span style={{position: 'absolute', left: 0, top: 1, display: 'flex', alignItems: 'center', gap: 8, opacity: ip, transform: `translateX(${(1 - ip) * -16}px)`, whiteSpace: 'nowrap'}}>
                  <span style={{width: 20, height: 20, borderRadius: 99, border: `3px solid ${C.red}`, position: 'relative', display: 'inline-block'}}><span style={{position: 'absolute', left: 6, top: -2, width: 3, height: 20, background: C.red, transform: 'rotate(45deg)'}} /></span>
                  <span style={{fontWeight: on ? 900 : 700, color: C.ink, background: on ? `${C.mint}` : 'transparent', borderRadius: 6, padding: '0 6px'}}>{lab}</span>
                  {mark && <span style={{width: 18, height: 18, borderRadius: 99, background: ok ? C.green : C.red, color: '#fff', fontSize: 14, fontWeight: 900, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${r(f, i === 1 ? q.glows : q.zoom, (i === 1 ? q.glows : q.zoom) + 6, BACK)})`}}>{ok ? '✓' : '!'}</span>}
                </span>
              )}
              {i === cur && f >= at && f < at + 12 && <span style={{position: 'absolute', left: -46, top: -26, width: 80, height: 80}}><Sequence from={at} layout="none"><TrimBurst x={0.5} y={0.5} count={8} innerRadius={22} reach={12} strokeLength={9} weight={3} color={C.red} seed={`b${i}`} /></Sequence></span>}
            </div>
          </div>
        );
      })}
    </div>
  );
};

// ---------- screen content by time ----------
const Screen: React.FC<{f: number; q: QT}> = ({f, q}) => {
  const back = r(f, q.TOTAL - 12, q.TOTAL - 1, IO);
  // hook: Claude's ad (clip frame 30 on f0: sparks flying, flame popping)
  if (f < q.cut) {
    const ring = f >= q.list - 2;
    return (
      <>
        <Vid src="v4runC.mp4" from={0} start={30} />
        <Tag bg={C.gold}>Claude, today: “make it look professional”</Tag>
        {ring && <div style={{position: 'absolute', left: 300, top: 40, width: 420, height: 380}}><Sequence from={q.list - 2} layout="none"><ScribbleCircle width={420} height={380} color={C.red} strokeWidth={9} durationSteps={8} seed="v4glow" /></Sequence></div>}
      </>
    );
  }
  if (f < q.ask) {
    let i = 0;
    q.items.forEach((t, k) => { if (f >= t) i = k; });
    const at = q.items[i], lf = f - at;
    const pin = i === 0 ? 1 : r(f, at - 5, at + 6, IO);
    const prev = i > 0 ? q.items[i - 1] : at;
    const real = i === 1 || i === 7;
    return (
      <>
        {i > 0 && pin < 1 && <AbsoluteFill style={{opacity: 1 - pin}}>{ex(i - 1, f - prev, prev)}</AbsoluteFill>}
        <AbsoluteFill style={{opacity: pin, transform: `translateY(${(1 - pin) * 18}px)`}}>{ex(i, lf, at)}</AbsoluteFill>
        {!real && <Tag x={SW - 150} y={SH - 64} bg={C.card}>example</Tag>}
      </>
    );
  }
  // proof: Run C with three tags, then wipe to Run B
  const w = r(f, q.same + 4, q.same + 16, IO);
  const strikes = [q.all, q.three, q.gone];
  const tagP = [q.glows, q.dark, q.zoom].map((t) => r(f, t, t + 8, BACK));
  if (f < q.cta) {
    return (
      <>
        <Vid src="v4runC.mp4" from={q.ask} start={110} />
        <div style={{position: 'absolute', left: 300, top: 60, width: 380, height: 340, opacity: 1 - w}}>{f >= q.glows && <Sequence from={q.glows} layout="none"><ScribbleCircle width={380} height={340} color={C.red} strokeWidth={8} durationSteps={7} seed="v4p1" /></Sequence>}</div>
        {[[14, 14, 0], [SW - 74, 14, 90], [14, SH - 74, 270], [SW - 74, SH - 74, 180]].map(([x, y, rot], k) => <svg key={k} width={60} height={60} style={{position: 'absolute', left: x, top: y, opacity: r(f, q.dark, q.dark + 6) * (1 - w), transform: `rotate(${rot}deg)`}}><path d="M6 54 V6 H54" stroke={C.red} strokeWidth={9} fill="none" strokeLinecap="round" /></svg>)}
        {(() => {
          const full = 'Make me a 15-second animated promo video for my candle shop Ember & Oak, as one HTML file. Make it look professional.';
          const k = Math.round(full.length * r(f, q.ask + 4, q.askPro + 8, (t: number) => t));
          const o = r(f, q.ask, q.ask + 6) * (1 - r(f, q.glows - 4, q.glows + 4));
          if (o <= 0) return null;
          const head = full.slice(0, Math.min(k, 88)), tail = k > 88 ? full.slice(88, k) : '';
          return <div style={{position: 'absolute', left: 20, bottom: 20, width: 760, padding: '14px 20px', borderRadius: 18, background: C.card, border: `3px solid ${C.ink}`, fontFamily: 'Archivo', fontWeight: 700, fontSize: 27, lineHeight: 1.25, color: C.ink, opacity: o, transform: `translateY(${(1 - r(f, q.ask, q.ask + 8)) * 30}px)`, zIndex: 3}}>
            <div style={{fontFamily: 'Archivo', fontWeight: 800, fontSize: 20, color: C.muted, marginBottom: 4}}>My prompt to Claude (incognito, Opus 5.5)</div>
            {head}<span style={{background: k > 88 ? C.mint : 'transparent', borderRadius: 6}}>{tail}</span>{k < full.length && <Caret color={C.ink} width={3} height={26} blink={false} marginLeft={2} />}
          </div>;
        })()}
        <AbsoluteFill style={{clipPath: `inset(0 ${(1 - w) * 100}% 0 0)`}}><Vid src="v4runB.mp4" from={q.same} start={150} /></AbsoluteFill>
        {w > 0 && w < 1 && <div style={{position: 'absolute', left: w * SW - 3, top: 0, bottom: 0, width: 6, background: C.ink}} />}
        <Tag bg={w > 0.5 ? C.mint : C.gold}>{w > 0.5 ? 'Same ad, ban list pasted · real' : 'Claude, today · real'}</Tag>
        <div style={{position: 'absolute', right: 16, top: 36, display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 10, zIndex: 3}}>
          {['Glows', 'Dark edges', 'Zoom never eases'].map((t, k) => {
            const s = r(f, strikes[k], strikes[k] + 7);
            return tagP[k] > 0 && (
              <div key={k} style={{position: 'relative', transform: `scale(${tagP[k]})`, transformOrigin: 'right center', padding: '6px 16px', borderRadius: 10, background: s > 0.5 ? C.card : C.red, color: s > 0.5 ? C.muted : '#fff', border: `3px solid ${C.ink}`, fontFamily: 'Archivo', fontWeight: 900, fontSize: 28, whiteSpace: 'nowrap'}}>
                {s > 0.5 ? '✓ ' : ''}{t}
                <div style={{position: 'absolute', left: 8, right: 8, top: '50%', height: 4, background: C.ink, transform: `scaleX(${s})`, transformOrigin: 'left'}} />
              </div>
            );
          })}
        </div>
      </>
    );
  }
  // CTA: a comment box, keyword types in
  const word = 'VIDEO';
  const n = Math.max(0, Math.min(word.length, Math.floor((f - q.kw + 2) / 2.5)));
  const sent = q.kw + 18;
  const pin = r(f, q.cta - 2, q.cta + 8, IO);
  return (
    <Box bg={C.card}>
      <div style={{opacity: pin * (1 - back), transform: `translateY(${(1 - pin) * 20}px)`}}>
        <div style={{position: 'absolute', left: 60, top: 70, fontFamily: 'Archivo', fontWeight: 900, fontSize: 50, color: C.ink, letterSpacing: -1}}>Get the 13-item ban list</div>
        <div style={{position: 'absolute', left: 60, top: 140, fontFamily: 'Archivo', fontWeight: 700, fontSize: 30, color: C.muted}}>free, ready to paste into any video prompt</div>
        <div style={{position: 'absolute', left: 60, top: 250, width: 880, height: 120, borderRadius: 60, border: `4px solid ${C.ink}`, background: '#fff', display: 'flex', alignItems: 'center', padding: '0 20px 0 24px', gap: 20}}>
          <div style={{width: 74, height: 74, borderRadius: 99, background: C.ink, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Img src={staticFile('tem-mark.svg')} style={{width: 46, height: 46}} /></div>
          <div style={{flex: 1, fontFamily: 'Archivo', fontWeight: 900, fontSize: 50, color: n > 0 ? C.ink : C.muted, display: 'flex', alignItems: 'center'}}>{n > 0 ? word.slice(0, n) : 'Add a comment…'}{f >= q.kw - 10 && f < sent && <Caret color={C.ink} width={4} height={46} blink={n === 0} marginLeft={4} />}</div>
          <div style={{width: 84, height: 84, borderRadius: 99, background: f >= sent ? C.mint : C.line, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${1 + 0.12 * Math.sin(r(f, sent, sent + 8) * Math.PI)})`}}><svg width={40} height={40}><path d="M6 20 H32 M22 9 L33 20 L22 31" stroke={C.ink} strokeWidth={5} fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg></div>
        </div>
        {f >= sent && <div style={{position: 'absolute', left: 60, top: 410, display: 'flex', alignItems: 'center', gap: 14, opacity: r(f, sent, sent + 8), fontFamily: 'Archivo', fontWeight: 800, fontSize: 34, color: C.green}}><span style={{width: 40, height: 40, borderRadius: 99, background: C.mint, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', color: C.ink}}>✓</span> the list lands in your DMs</div>}
        <div style={{position: 'absolute', right: 60, top: 400 - 1, display: 'flex', alignItems: 'center', gap: 14, opacity: r(f, q.cta + 6, q.cta + 14), transform: `translateY(${(1 - r(f, q.cta + 6, q.cta + 16)) * 20}px)`}}>
          <div style={{fontFamily: 'Archivo', fontWeight: 800, fontSize: 26, color: C.ink, textAlign: 'right', lineHeight: 1.2}}>The Video Brief<br /><span style={{color: C.muted}}>section 13 · page 15</span></div>
          <Img src={staticFile('cover-videobrief.jpg')} style={{height: 140, borderRadius: 8, border: `3px solid ${C.ink}`}} />
        </div>
        {f >= sent && f < sent + 14 && <span style={{position: 'absolute', left: 860, top: 230, width: 160, height: 160}}><Sequence from={sent} layout="none"><TrimBurst x={0.5} y={0.5} count={8} innerRadius={56} reach={22} strokeLength={16} weight={5} color={C.mint} seed="v4send" /></Sequence></span>}
      </div>
    </Box>
  );
};

export const V4: React.FC<{platform: 'ig' | 'tt'}> = ({platform}) => {
  const f = useCurrentFrame();
  const q = Q[platform];
  const mouth = (platform === 'ig' ? MIG : MTT) as number[];
  const T = q.TOTAL;
  const back = r(f, T - 12, T - 1, IO);
  // camera on the screen card: eased push toward the flame in the hook, a nudge on the strike, a hard re-frame at the cut
  const hookPush = f < q.cut ? 0.1 * r(f, 0, q.prof + 2, IO) - 0.1 * r(f, q.prof + 8, q.prof + 20, OUT) + 0.04 * r(f, q.paste, q.cut, IO) : 0;
  const nudge = f >= q.prof + 8 && f < q.prof + 18 ? Math.sin(r(f, q.prof + 8, q.prof + 18) * Math.PI * 3) * 6 * (1 - r(f, q.prof + 8, q.prof + 18)) : 0;
  const cutPop = f >= q.cut ? 0.03 * (1 - r(f, q.cut, q.cut + 10, OUT)) : 0;
  const scale = 1 + hookPush + cutPop;
  const kw = platform === 'ig' ? 'Comment VIDEO' : 'DM me VIDEO';
  const n = q.items.filter((t) => f >= t).length;
  const chip: [number, React.ReactNode, string][] = [
    [0, 'Real run · Claude', C.gold],
    [q.paste, <BanCount f={f} items={q.items} />, C.red],
    [q.ask, 'The proof', C.gold],
    [q.same + 6, 'List pasted', C.mint],
    [q.cta, kw, C.mint],
    [T - 10, 'Real run · Claude', C.gold],
  ];
  const poses: [number, Pose][] = [
    [0, 's-finger'], [q.paste - 3, 's-think'], [q.cut - 2, 's-check'],
    [q.items[3] - 3, 's-finger'], [q.items[6] - 3, 's-think'], [q.items[9] - 3, 's-check'], [q.items[12] - 3, 's-finger'],
    [q.ask - 3, 's-sigh'], [q.glows - 3, 's-check'], [q.same - 3, 's-think'], [q.all - 3, 'sage'], [q.cta - 3, 's-finger'],
  ];
  return (
    <AbsoluteFill style={{background: C.paper, backgroundImage: `repeating-linear-gradient(0deg, transparent 0 63px, ${C.rule} 63px 65px)`, overflow: 'hidden'}}>
      <Fonts />
      <Audio src={staticFile(`v4v/mix_${platform}.wav`)} />
      <Chip f={f} ev={chip} />
      <Headline f={f} q={q} />
      {/* the screen card */}
      <div style={{position: 'absolute', left: 40, top: 412, width: SW, height: SH, transform: `translateX(${nudge}px)`}}>
        {tape('l')}{tape('r')}
        <div style={{position: 'absolute', inset: 0, borderRadius: 22, overflow: 'hidden', border: `4px solid ${C.ink}`, background: C.card}}>
          <div style={{position: 'absolute', inset: 0, transform: `scale(${scale})`, transformOrigin: '480px 250px'}}><Screen f={f} q={q} /></div>
          {back > 0 && <Img src={staticFile('v4c30.png')} style={{position: 'absolute', left: 0, top: 0, width: SW, height: SH, objectFit: 'cover', opacity: back}} />}
          {back > 0 && <div style={{opacity: back}}><Tag bg={C.gold}>Claude, today: “make it look professional”</Tag></div>}
        </div>
      </div>
      <Caption f={f} q={q} />
      <ListCard f={f} q={q} />
      <Sage f={f} poses={poses} mouth={mouth} T={T} />
      {n === 13 && f < q.ask + 6 && <div style={{position: 'absolute', left: 520, top: 1046, opacity: r(f, q.items[12] + 8, q.items[12] + 14) * (1 - r(f, q.ask, q.ask + 6)), fontFamily: 'Archivo', fontWeight: 900, fontSize: 30, color: C.card, background: C.green, borderRadius: 99, padding: '4px 16px'}}>13/13</div>}
    </AbsoluteFill>
  );
};

export const V4Cover: React.FC = () => <V4 platform="ig" />;
