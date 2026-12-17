// L-4 · "If you keep hitting your Claude Code limit, you might be paying for the same conversation over and over" (LIMIT → Lab, Free: The Limit Playbook)
// Direct copy of george-limits (video/mining-r4/george-limits.mp4): hook tile with a full usage bar, the cause, the stack that gets
// re-sent, the bar racing, a re-hook screen, the fix screen, set-up steps, CTA. Our style: paper, ink cards, Sage, F-1 layout.
// Facts: code.claude.com/docs/en/costs (read 17 Dec). Docs example row shown verbatim and labelled. No invented numbers.
import React from 'react';
import {AbsoluteFill, Audio, Easing, Img, interpolate, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {ScribbleCircle} from './components/remocn/scribble-circle';
import {TrimBurst} from './components/remocn/trim-burst';
import TIG from './l5timing_ig.json';
import TTT from './l5timing_tt.json';
import MIG from './l5mouth_ig.json';
import MTT from './l5mouth_tt.json';
import EIG from './l5events_ig.json';
import ETT from './l5events_tt.json';

const C = {paper: '#E9E5DA', rule: '#D7D1C3', card: '#FCFBF7', ink: '#181714', mint: '#6BE0A0', gold: '#F2B632', red: '#D9534A', muted: '#7A7468', green: '#2F7A52', line: '#DCD7CB', soft: '#F1EEE4', term: '#1C1B19', termBar: '#2B2926', orange: '#D97757', blue: '#8FB8E8'};
const OUT = Easing.bezier(0.42, 0, 0.18, 1);
const IO = Easing.bezier(0.65, 0, 0.35, 1);
const BACK = Easing.out(Easing.back(1.7));
const r = (f: number, a: number, b: number, e = OUT) => interpolate(f, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: e});
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const BAND = {top: 1028};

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
      if (cur.length === 3 || /[.,:?]$/.test(w.w) || i === l.words.length - 1) { CH.push({words: cur, from: cur[0].s - 1}); cur = []; }
    });
  });
  CH[0].from = 0;
  return {TOTAL: t.total, CH, E};
};
const Q = {ig: prep(TIG as T, EIG), tt: prep(TTT as T, ETT as any)};
type QT = ReturnType<typeof prep>;
export const L5_TOTAL = {ig: Q.ig.TOTAL, tt: Q.tt.TOTAL};

const Fonts: React.FC = () => (
  <style>{`
@font-face{font-family:Archivo;src:url(${staticFile('archivo-variable.woff2')}) format('woff2');font-weight:100 900;font-stretch:62% 125%}
@font-face{font-family:Newsreader;src:url(${staticFile('newsreader-variable.woff2')}) format('woff2');font-weight:200 800;font-style:normal italic}
@font-face{font-family:Plex;src:url(${staticFile('plex-mono-500.woff2')}) format('woff2');font-weight:500}
`}</style>
);

// ---------- captions: black pill like the reference, mint highlight on the spoken word ----------
const Caption: React.FC<{f: number; q: QT}> = ({f, q}) => {
  if (f >= q.E.LS) return <CapChunk c={q.CH[0]} f={-1} />;
  let ci = 0;
  q.CH.forEach((c, i) => { if (f >= c.from) ci = i; });
  return <CapChunk c={q.CH[ci]} f={f} />;
};
const CapChunk: React.FC<{c: {words: W[]}; f: number}> = ({c, f}) => (
  <div style={{position: 'absolute', left: 0, width: 1080, top: BAND.top + 8, height: 84, display: 'flex', justifyContent: 'center', alignItems: 'center'}}>
    <div style={{display: 'flex', columnGap: 16, background: C.ink, borderRadius: 999, padding: '8px 30px', whiteSpace: 'nowrap'}}>
      {c.words.map((w, i) => {
        const nx = i < c.words.length - 1 ? c.words[i + 1].s : 1e9;
        const on = f >= w.s - 1 && f < nx - 1;
        return <span key={i} style={{fontFamily: 'Archivo', fontWeight: 900, fontSize: 56, lineHeight: 1.12, letterSpacing: -1.2, color: on ? C.mint : C.card}}>{w.w}</span>;
      })}
    </div>
  </div>
);

// ---------- headline: copy of the ref (one headline per beat, key word red italic); frame 0 carries the hook ----------
const Headline: React.FC<{f: number; hs: [number, string, string][]}> = ({f, hs}) => {
  let i = 0;
  hs.forEach(([t], k) => { if (f >= t) i = k; });
  const [t, a, b] = hs[i];
  const p = i === 0 ? 1 : r(f, t - 2, t + 8, BACK);
  return (
    <div style={{position: 'absolute', left: 0, top: 182, width: 1080, textAlign: 'center', color: C.ink, transform: `scale(${lerp(0.85, 1, p)})`, opacity: i === 0 ? 1 : r(f, t - 2, t + 3)}}>
      {b === 'thinking' && <div style={{fontFamily: 'Archivo', fontWeight: 800, fontSize: 44, color: C.muted, letterSpacing: -0.5, marginBottom: 4}}>Hitting your Claude limit?</div>}
      <span style={{fontFamily: 'Archivo', fontWeight: 900, fontSize: 76, letterSpacing: -2.5, lineHeight: 1}}>{a} </span>
      <span style={{fontFamily: 'Newsreader', fontStyle: 'italic', fontWeight: 700, fontSize: 96, letterSpacing: -2, lineHeight: 1, color: C.red}}>{b}</span>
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
    <div style={{position: 'absolute', left: '50%', top: 106, transform: `translateX(-50%) scale(${1 + pop * 0.06})`, display: 'flex', alignItems: 'center', gap: 14, background: C.ink, borderRadius: 999, padding: '0 28px 0 20px', height: 56}}>
      <span style={{width: 20, height: 20, borderRadius: 99, background: col}} />
      <span style={{display: 'grid', overflow: 'hidden', height: 56}}>
        {p < 1 && <span style={{...txt, transform: `translateY(${-p * 56}px)`, opacity: 1 - p}}>{prev[1]}</span>}
        <span style={{...txt, transform: `translateY(${(1 - p) * 56}px)`}}>{label}</span>
      </span>
    </div>
  );
};

// ---------- Sage (M-1 system) ----------
type SPose = 'sage' | 's-check' | 's-finger' | 's-sigh' | 's-think' | 's-point';
const SMOUTH: Record<SPose, number> = {sage: 162.5, 's-check': 169.0, 's-finger': 205.5, 's-sigh': 195.0, 's-think': 156.5, 's-point': 175};
const pick = <P,>(f: number, list: [number, P][]) => { let i = 0; list.forEach(([t], k) => { if (f >= t) i = k; }); return {i, t: list[i][0], p: list[i][1]}; };
const Sage: React.FC<{f: number; poses: [number, SPose][]; mouth: number[]; T: number}> = ({f, poses, mouth, T}) => {
  const {i, t, p} = pick(f, poses);
  const d = f - t;
  const pop = i > 0 && d < 6 ? 0.035 * (1 - d / 6) : 0;
  const breathe = Math.sin((2 * Math.PI * f * 4) / T);
  const k = 0.8, H = 1121 * k, ax = 262, top = 1168;
  const lv = f >= T - 3 ? 0 : mouth[f] ?? 0;
  const src = lv === 0 ? `sage/${p}.png` : lv === 1 ? `sage/${p}-mid.png` : `sage/${p}-open.png`;
  return (
    <div style={{position: 'absolute', left: ax - SMOUTH[p] * k, top: top + breathe * 2.5, width: 600, height: H, transformOrigin: `${SMOUTH[p] * k}px ${H * 0.45}px`, transform: `scale(${1 + pop + breathe * 0.004})`}}>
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
const shakeAt = (f: number, ats: number[], amp = 6) => ats.reduce((a, t) => a + Math.sin(r(f, t, t + 9) * Math.PI * 3) * amp * (1 - r(f, t, t + 9)) * (f >= t ? 1 : 0), 0);
const Claude: React.FC<{x: number; y: number; d: number; s?: number; spin?: number}> = ({x, y, d, s = 1, spin = 0}) => (
  <div style={{position: 'absolute', left: x - d / 2, top: y - d / 2, width: d, height: d, borderRadius: 26, background: C.orange, border: `4px solid ${C.ink}`, boxShadow: `6px 6px 0 ${C.ink}`, transform: `scale(${s})`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
    <span style={{fontSize: d * 0.62, color: C.card, lineHeight: 1, transform: `rotate(${spin}deg)`, fontFamily: 'Archivo'}}>{'✻'}</span>
  </div>
);
const Burst: React.FC<{at: number; x: number; y: number; color?: string; reach?: number}> = ({at, x, y, color = C.ink, reach = 120}) => (
  <AbsoluteFill><TrimBurst width={1080} height={1920} x={x / 1080} y={y / 1920} delay={at} count={10} innerRadius={reach * 0.7} reach={reach * 0.6} strokeLength={reach * 0.3} weight={7} color={color} jitter={0.4} seed={Math.round(x + y)} /></AbsoluteFill>
);
const Rays: React.FC<{f: number; a: number}> = ({f, a}) => {
  const p = r(f, a, a + 6, OUT);
  const n = 18, R = 900;
  return (
    <svg width={1080} height={1100} style={{position: 'absolute', left: 0, top: 300, opacity: 0.55 * p}}>
      <g transform={`translate(540 400) rotate(${(f - a) * 0.35}) scale(${lerp(0.7, 1, p)})`}>
        {Array.from({length: n}, (_, i) => {
          const a0 = (i / n) * Math.PI * 2, a1 = a0 + Math.PI / n;
          return <path key={i} d={`M0 0 L${Math.cos(a0) * R} ${Math.sin(a0) * R} L${Math.cos(a1) * R} ${Math.sin(a1) * R} Z`} fill={C.rule} />;
        })}
      </g>
    </svg>
  );
};
const Term: React.FC<{x: number; y: number; w: number; s?: number; fs?: number; children: React.ReactNode}> = ({x, y, w, s = 1, fs = 44, children}) => (
  <div style={{position: 'absolute', left: x - w / 2, top: y, width: w, transform: `scale(${s})`, transformOrigin: '50% 0%', background: C.term, border: `4px solid ${C.ink}`, borderRadius: 20, boxShadow: `8px 8px 0 ${C.ink}`, overflow: 'hidden'}}>
    <div style={{height: 46, background: C.termBar, display: 'flex', alignItems: 'center', gap: 10, padding: '0 18px'}}>
      {[C.red, C.gold, C.mint].map((c) => <span key={c} style={{width: 16, height: 16, borderRadius: 9, background: c}} />)}
      <span style={{marginLeft: 12, fontFamily: 'Plex', fontSize: 24, color: C.muted}}>{'✻'} Claude Code</span>
    </div>
    <div style={{padding: '20px 28px', fontFamily: 'Plex', fontSize: fs, color: C.card}}>{children}</div>
  </div>
);
const typed = (f: number, at: number, txt: string, per = 2) => (f >= at ? txt.slice(0, Math.floor((f - at) / per) + 1) : '');
const Cursor: React.FC<{f: number; h?: number}> = ({f, h = 44}) => <span style={{display: 'inline-block', width: h / 2, height: h, background: C.mint, verticalAlign: -6, opacity: Math.floor(f / 8) % 2}} />;
// Usage bar (the ref's green 100% bar, ours turns red as it fills)
const UBar: React.FC<{x: number; y: number; w: number; v: number; label?: boolean}> = ({x, y, w, v, label = true}) => {
  const col = v > 0.8 ? C.red : v > 0.5 ? C.gold : C.green;
  return (
    <div style={{position: 'absolute', left: x - w / 2, top: y, width: w}}>
      <div style={{height: 44, borderRadius: 99, background: C.card, border: `4px solid ${C.ink}`, overflow: 'hidden', boxShadow: `5px 5px 0 ${C.ink}`}}>
        <div style={{width: `${Math.max(3, v * 100)}%`, height: '100%', background: col}} />
      </div>
      {label && <div style={{marginTop: 10, textAlign: 'center', fontFamily: 'Archivo', fontWeight: 900, fontSize: 52, color: col}}>{Math.round(v * 100)}%</div>}
    </div>
  );
};
// A chat card (one message row)
const Msg: React.FC<{x: number; y: number; w: number; txt: string; s?: number; o?: number; you?: boolean; rot?: number}> = ({x, y, w, txt, s = 1, o = 1, you = true, rot = 0}) => (
  <div style={{position: 'absolute', left: x - w / 2, top: y, width: w, opacity: o, transform: `rotate(${rot}deg) scale(${s})`, display: 'flex', alignItems: 'center', gap: 12, background: you ? C.card : C.soft, border: `3px solid ${C.ink}`, borderRadius: 14, padding: '8px 16px', fontFamily: 'Archivo', fontWeight: 800, fontSize: 28, color: C.ink, whiteSpace: 'nowrap', boxShadow: `4px 4px 0 ${C.ink}`}}>
    <span style={{width: 26, height: 26, borderRadius: 8, background: you ? C.blue : C.orange, border: `2px solid ${C.ink}`, flexShrink: 0}} />{txt}
  </div>
);

type SP = {f: number; q: QT; platform: 'ig' | 'tt'};

// Thought bubble with the "thinking…" dots (the ref's gold Opus coin → our thinking card)
const Think: React.FC<{x: number; y: number; w: number; f: number; s?: number; o?: number; label?: string; fs?: number}> = ({x, y, w, f, s = 1, o = 1, label = 'thinking', fs = 56}) => (
  <div style={{position: 'absolute', left: x - w / 2, top: y, width: w, opacity: o, transform: `scale(${s})`}}>
    <div style={{background: C.card, border: `5px solid ${C.ink}`, borderRadius: 999, boxShadow: `10px 10px 0 ${C.ink}`, padding: `${fs * 0.42}px ${fs * 0.6}px`, textAlign: 'center', fontFamily: 'Newsreader', fontStyle: 'italic', fontWeight: 700, fontSize: fs, color: C.ink, whiteSpace: 'nowrap'}}>
      {label}<span>{'.'.repeat(1 + (Math.floor(f / 7) % 3))}</span><span style={{opacity: 0}}>{'.'.repeat(2 - (Math.floor(f / 7) % 3))}</span>
    </div>
    <div style={{position: 'absolute', left: w * 0.18, bottom: -46, width: 34, height: 34, borderRadius: 99, background: C.card, border: `5px solid ${C.ink}`}} />
    <div style={{position: 'absolute', left: w * 0.1, bottom: -78, width: 20, height: 20, borderRadius: 99, background: C.card, border: `4px solid ${C.ink}`}} />
  </div>
);
const Sticky: React.FC<{x: number; y: number; txt: string; s?: number; rot?: number; bg?: string}> = ({x, y, txt, s = 1, rot = 4, bg = '#F7E08A'}) => (
  <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) rotate(${rot}deg) scale(${s})`, background: bg, border: `3px solid ${C.ink}`, boxShadow: `5px 5px 0 ${C.ink}`, padding: '14px 22px', fontFamily: 'Plex', fontSize: 34, color: C.ink, whiteSpace: 'nowrap'}}>{txt}</div>
);

// 01 · hook: the thinking card, sticky note "rename file", chip "limit 100%"
const S01: React.FC<SP> = ({f, q}) => {
  const e = q.E;
  const tick = Math.floor(Math.max(0, f - 4) / 3);
  return (
    <div style={{position: 'absolute', inset: 0, transform: `translateX(${shakeAt(f, [e.limit1])}px)`}}>
      <Think x={540} y={455} w={720} f={f} fs={104} s={1 + Math.sin(r(f, e.thinking1, e.thinking1 + 10) * Math.PI) * 0.06} />
      <Sticky x={270} y={760} txt="rename file" rot={-5} s={1.35} />
      <Pill x={790} y={760} bg={C.ink} fs={50} rot={3}><span style={{color: C.red}}>{'●'}</span> limit 100%</Pill>
      <div style={{position: 'absolute', left: 290, top: 840, width: 500, textAlign: 'center', fontFamily: 'Plex', fontSize: 40, color: C.red}}>tokens {'▲'.repeat(1 + (tick % 4))}</div>
      {f >= e.need1 - 4 && <Stamp x={540} y={930} text="does a rename need this?" at={e.need1 - 4} f={f} rot={-2} bg={C.red} fs={40} />}
    </div>
  );
};

// 02 · on by default: toggle ON, tasks each get a thinking bubble, the bar drains
const TASKS = ['rename file', 'fix a typo', 'read a log'];
const S02: React.FC<SP> = ({f, q}) => {
  const e = q.E;
  const on = r(f, e.default2 - 4, e.default2 + 4, IO);
  return (
    <>
      <Card x={540} y={450} w={560} h={110} s={r(f, e.s['02'] - 3, e.s['02'] + 6, BACK)}>
        <div style={{display: 'flex', alignItems: 'center', gap: 18, padding: '18px 26px', fontSize: 38}}>
          <span>Extended thinking</span>
          <div style={{marginLeft: 'auto', width: 120, height: 62, borderRadius: 99, border: `4px solid ${C.ink}`, background: on > 0.5 ? C.mint : C.line, position: 'relative'}}>
            <div style={{position: 'absolute', top: 5, left: lerp(6, 62, on), width: 44, height: 44, borderRadius: 99, background: C.card, border: `4px solid ${C.ink}`}} />
          </div>
        </div>
      </Card>
      <Stamp x={880} y={440} text="ON by default" at={e.default2} f={f} rot={6} bg={C.ink} fs={32} />
      {TASKS.map((t, i) => {
        const at = e.rename2 + i * 6;
        if (f < at - 2) return null;
        return (
          <div key={t} style={{position: 'absolute', left: 0, top: 0, opacity: r(f, at - 2, at + 3)}}>
            <Sticky x={200 + i * 340} y={800} txt={t} rot={[-4, 2, -2][i]} s={r(f, at - 2, at + 7, BACK)} bg={['#F7E08A', '#CFE8FF', '#F6C8B8'][i]} />
            <Think x={200 + i * 340} y={590} w={270} f={f + i * 5} fs={36} s={r(f, at + 3, at + 11, BACK)} />
          </div>
        );
      })}
      {f >= e.eats2 && <Pill x={540} y={950} s={r(f, e.eats2, e.eats2 + 8, BACK)} bg={C.red} fs={42} rot={-2}>all of it eats your limit</Pill>}
    </>
  );
};

// 03 · the fix: /effort typed, slider high → low, chips sort into two lanes
const S03: React.FC<SP> = ({f, q}) => {
  const e = q.E;
  const cmd = typed(f, e.effort3 - 4, '/effort', 2);
  const lv = lerp(1, 0, r(f, e.down3 - 2, e.down3 + 10, IO));
  const lanes = f >= e.easy3 - 2;
  const LOW = ['rename file', 'fix a typo', 'read a log', 'format code'];
  return (
    <>
      <Term x={540} y={440} w={760} fs={40} s={r(f, e.s['03'] - 3, e.s['03'] + 6, BACK)}>
        <div><span style={{color: C.mint}}>{'>'} </span>{cmd}{f < e.down3 && <Cursor f={f} h={40} />}</div>
        <div style={{display: 'flex', alignItems: 'center', gap: 18, marginTop: 18, fontSize: 28}}>
          <span style={{color: lv < 0.5 ? C.mint : C.muted}}>low</span>
          <div style={{flex: 1, height: 14, borderRadius: 8, background: C.termBar, position: 'relative'}}>
            <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: `${lv * 100}%`, borderRadius: 8, background: lv > 0.5 ? C.red : C.mint}} />
            <div style={{position: 'absolute', top: -11, left: `calc(${lv * 100}% - 18px)`, width: 36, height: 36, borderRadius: 99, background: C.card, border: `4px solid ${C.ink}`}} />
          </div>
          <span style={{color: lv > 0.5 ? C.red : C.muted}}>high</span>
        </div>
      </Term>
      {lanes && (
        <>
          <div style={{position: 'absolute', left: 70, top: 690, width: 600, opacity: r(f, e.easy3 - 2, e.easy3 + 4)}}>
            <div style={{fontFamily: 'Archivo', fontWeight: 900, fontSize: 40, color: C.green, marginBottom: 12}}>low effort · easy stuff</div>
            <div style={{display: 'flex', flexWrap: 'wrap', gap: 12}}>
              {LOW.map((t, i) => <span key={t} style={{transform: `scale(${r(f, e.easy3 + i * 4, e.easy3 + i * 4 + 7, BACK)})`, background: '#E3F5EA', border: `3px solid ${C.ink}`, borderRadius: 12, padding: '10px 18px', fontFamily: 'Plex', fontSize: 36}}>{t}</span>)}
            </div>
          </div>
          <div style={{position: 'absolute', left: 700, top: 690, width: 330, opacity: r(f, e.high3 - 2, e.high3 + 4)}}>
            <div style={{fontFamily: 'Archivo', fontWeight: 900, fontSize: 40, color: C.red, marginBottom: 12}}>high · hard thinking</div>
            <span style={{display: 'inline-block', transform: `scale(${r(f, e.hard3, e.hard3 + 8, BACK)})`, background: '#FBE3DF', border: `3px solid ${C.ink}`, borderRadius: 12, padding: '10px 18px', fontFamily: 'Plex', fontSize: 36}}>plan the app</span>
          </div>
        </>
      )}
    </>
  );
};

// 04 · and get this: the docs line, verbatim
const S04: React.FC<SP> = ({f, q}) => {
  const e = q.E;
  const hl = (at: number, txt: string, col: string) => <span style={{background: f >= at ? col : 'transparent', borderRadius: 6, padding: '0 4px', transition: 'none'}}>{txt}</span>;
  return (
    <>
      <Card x={540} y={450} w={880} h={420} s={r(f, e.anth4 - 6, e.anth4 + 4, BACK)} rot={-1}>
        <div style={{padding: '22px 30px 0', fontFamily: 'Plex', fontSize: 24, color: C.muted}}>{'✻'} Anthropic docs · Claude Code · Manage costs</div>
        <div style={{padding: '14px 30px', fontFamily: 'Newsreader', fontWeight: 600, fontSize: 46, lineHeight: 1.28, color: C.ink}}>
          “Thinking tokens are {hl(e.billed4, 'billed as output tokens', '#F7E08A')}, and the default budget can be {hl(e.tens4, 'tens of thousands of tokens per request', '#F6C8B8')} depending on the model.”
        </div>
      </Card>
      {f >= e.tens4 + 6 && <Burst at={e.tens4 + 6} x={760} y={700} color={C.red} reach={90} />}
      <Stamp x={540} y={935} text="per request" at={e.req4} f={f} rot={-2} bg={C.red} fs={44} />
    </>
  );
};

// 05 · same plan: the bar barely moves, the wall is far away
const S05: React.FC<SP> = ({f, q}) => {
  const e = q.E;
  const go = r(f, e.s['05'], e.wall5 + 4, IO);
  return (
    <>
      <div style={{position: 'absolute', left: 120, top: 470, width: 840}}>
        <div style={{fontFamily: 'Archivo', fontWeight: 900, fontSize: 34, color: C.ink, marginBottom: 10}}>Plan usage left</div>
        <UBar x={420} y={60} w={840} v={lerp(0.9, 0.84, go)} label={false} />
      </div>
      {/* road to the wall */}
      <div style={{position: 'absolute', left: 110, top: 720, width: 860, height: 8, background: C.ink, borderRadius: 4}} />
      <div style={{position: 'absolute', left: lerp(110, 520, go), top: 590, fontSize: 120, transform: 'scaleX(-1)'}}>{'🚶'}</div>
      <div style={{position: 'absolute', left: 880, top: 520, width: 110, height: 200, background: C.red, border: `4px solid ${C.ink}`, backgroundImage: `repeating-linear-gradient(0deg, transparent 0 26px, ${C.ink} 26px 30px)`, opacity: 0.9, transform: `scale(${r(f, e.wall5 - 4, e.wall5 + 6, BACK)})`, transformOrigin: '50% 100%'}} />
      <Stamp x={340} y={880} text="same plan" at={e.same5} f={f} rot={-4} bg={C.ink} fs={44} />
      <Stamp x={720} y={910} text="way more work" at={e.more5} f={f} rot={3} bg={C.green} fs={44} />
    </>
  );
};

// 06 · CTA: comment the keyword, the playbook arrives in the DMs
const S06: React.FC<SP> = ({f, q, platform}) => {
  const e = q.E, t = e.s['06'];
  const n = e.keys6.filter((k: number) => f >= k).length;
  const sent = f >= e.send6;
  const dm = r(f, e.play6 - 2, e.play6 + 8, BACK);
  return (
    <div style={{position: 'absolute', left: 540 - 300, top: 430, width: 600, height: 560, transform: `scale(${r(f, t - 3, t + 8, BACK)})`, background: C.ink, borderRadius: 54, padding: 14, boxShadow: `10px 10px 0 rgba(24,23,20,0.25)`}}>
      <div style={{position: 'relative', width: '100%', height: '100%', background: C.card, borderRadius: 42, overflow: 'hidden'}}>
        {f >= e.play6 - 2 && (
          <div style={{position: 'absolute', left: 22, right: 22, top: 22, background: C.card, border: `3px solid ${C.ink}`, borderRadius: 20, padding: 12, transform: `translateY(${(1 - dm) * 50}px) scale(${lerp(0.85, 1, dm)})`, opacity: r(f, e.play6 - 2, e.play6 + 3), fontFamily: 'Archivo', fontWeight: 800, fontSize: 28, color: C.ink}}>
            <div style={{fontSize: 20, color: C.muted, marginBottom: 6}}>DM {'·'} The Exact Method</div>
            <Img src={staticFile('l4/cover.jpg')} style={{width: '100%', borderRadius: 10, border: `2px solid ${C.ink}`}} />
            <div style={{marginTop: 8}}>Full limit guide {'·'} free in The Exact Lab</div>
          </div>
        )}
        <div style={{position: 'absolute', left: 22, right: 22, bottom: 22, height: 84, borderRadius: 99, border: `4px solid ${sent ? C.green : C.ink}`, background: C.card, display: 'flex', alignItems: 'center', padding: '0 12px 0 28px', fontFamily: 'Archivo', fontWeight: 900, fontSize: n ? 44 : 32, whiteSpace: 'nowrap', color: n ? C.ink : C.muted}}>
          {n ? 'LIMIT'.slice(0, n) : platform === 'ig' ? 'Add a comment…' : 'Message…'}
          {!sent && n > 0 && <span style={{width: 4, height: 46, background: C.ink, marginLeft: 4, opacity: Math.floor(f / 8) % 2}} />}
          <div style={{marginLeft: 'auto', width: 62, height: 62, borderRadius: 99, background: sent ? C.green : C.line, display: 'flex', alignItems: 'center', justifyContent: 'center', color: C.card, fontSize: 30, transform: `scale(${sent ? 1 + Math.sin(r(f, e.send6, e.send6 + 8) * Math.PI) * 0.2 : 1})`}}>{'➤'}</div>
        </div>
      </div>
    </div>
  );
};

// plan-used meter (illustration): full at the hook, fills with every thinking task, then barely moves after /effort
const Meter: React.FC<{f: number; e: any; T: number}> = ({f, e, T}) => {
  const s = e.s;
  let v: number;
  if (f < s['02'] - 3) v = 1;
  else if (f < s['03']) v = 0.15 + [0, 1, 2].reduce((a, i) => a + 0.16 * r(f, e.rename2 + i * 6 + 3, e.rename2 + i * 6 + 14), 0) + 0.15 * r(f, e.eats2, e.eats2 + 12);
  else v = lerp(0.78, 0.3, r(f, e.down3, e.down3 + 14, IO));
  if (f >= s['05'] - 3) v = lerp(0.3, 0.34, r(f, s['05'], e.wall5, IO));
  if (f >= e.LS) v = lerp(v, 1, r(f, e.LS, T - 1, IO));
  const col = v > 0.8 ? C.red : v > 0.5 ? C.gold : C.green;
  const H = 500, x = 712, y = 1250;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: 300}}>
      <div style={{fontFamily: 'Archivo', fontWeight: 900, fontSize: 32, color: C.ink, textAlign: 'center', marginBottom: 14, lineHeight: 1.05}}>Plan<br />used</div>
      <div style={{position: 'relative', margin: '0 auto', width: 150, height: H, border: `5px solid ${C.ink}`, borderRadius: 26, background: C.card, boxShadow: `8px 8px 0 ${C.ink}`, overflow: 'hidden'}}>
        <div style={{position: 'absolute', left: 8, right: 8, bottom: 8, height: (H - 26) * v, borderRadius: 16, background: col}} />
        {[0.25, 0.5, 0.75].map((k) => <div key={k} style={{position: 'absolute', left: 0, right: 0, bottom: H * k, height: 3, background: C.line}} />)}
      </div>
      <div style={{position: 'absolute', left: 0, width: 300, top: 116 + H, textAlign: 'center', fontFamily: 'Plex', fontSize: 22, color: C.muted}}>illustration</div>
    </div>
  );
};

export const L5: React.FC<{platform: 'ig' | 'tt'; scan?: boolean; cover?: boolean}> = ({platform, scan = false}) => {
  const f = useCurrentFrame();
  const q = Q[platform];
  const M = (platform === 'ig' ? MIG : MTT) as number[];
  const T = q.TOTAL, e = q.E, s = e.s, LS = e.LS;
  const P = {f, q, platform};
  const scenes: [number, number, React.ReactNode][] = [
    [0, s['02'] - 3, <S01 {...P} />], [s['02'] - 3, s['03'] - 3, <S02 {...P} />], [s['03'] - 3, s['04'] - 3, <S03 {...P} />],
    [s['04'] - 3, s['05'] - 3, <S04 {...P} />], [s['05'] - 3, s['06'] - 3, <S05 {...P} />], [s['06'] - 3, LS, <S06 {...P} />],
  ];
  const kw = platform === 'ig' ? 'Comment LIMIT' : 'DM me LIMIT';
  const hs: [number, string, string][] = [[0, 'Stop paying for', 'thinking'], [s['02'] - 3, 'On by', 'default'], [s['03'] - 3, 'Turn it', 'down'], [s['04'] - 3, 'Tens of', 'thousands'], [s['05'] - 3, 'Same', 'plan'], [s['06'] - 3, 'Full limit', 'guide'], [LS, 'Stop paying for', 'thinking']];
  const chip: [number, string, string][] = [[0, 'Limit reached', C.red], [s['02'] - 3, 'Extended thinking', C.gold], [s['03'] - 3, 'The fix: /effort', C.mint], [s['04'] - 3, "Anthropic's docs", C.gold], [s['05'] - 3, 'Same plan, more work', C.mint], [s['06'] - 3, kw, C.mint], [LS, 'Limit reached', C.red]];
  const sPoses: [number, SPose][] = [[0, 's-finger'], [s['02'] - 3, 's-think'], [s['03'] - 3, 's-point'], [s['04'] - 3, 's-check'], [s['05'] - 3, 'sage'], [s['06'] - 3, 's-finger'], [LS, 's-finger']];
  return (
    <AbsoluteFill style={{background: C.paper, backgroundImage: scan ? undefined : `radial-gradient(${C.rule} 2.2px, transparent 2.6px)`, backgroundSize: '40px 40px', overflow: 'hidden'}}>
      <Fonts />
      {!scan && <Audio src={staticFile(`l5v/final_${platform}.wav`)} />}
      {!scan && <Chip f={f} ev={chip} />}
      {!scan && <Headline f={f} hs={hs} />}
      {scenes.map(([a, b, node], i) => {
        if (f < a - 2 || f >= b + 4) return null;
        const o = (i === 0 ? 1 : r(f, a - 2, a + 4)) * (1 - r(f, b - 2, b + 4));
        return <div key={i} style={{position: 'absolute', inset: 0, opacity: o, transform: `translateY(${(1 - r(f, a - 2, a + 6, IO)) * (i === 0 ? 0 : 14)}px)`}}>{node}</div>;
      })}
      {f >= LS && <div style={{position: 'absolute', inset: 0, opacity: r(f, LS, T - 1, IO)}}><S01 {...P} f={0} /></div>}
      {!scan && <Meter f={f} e={e} T={T} />}
      {!scan && <Sage f={f} poses={sPoses} mouth={M} T={T} />}
      {!scan && <Caption f={f} q={q} />}
    </AbsoluteFill>
  );
};
export const L5Cover: React.FC = () => <L5 platform="ig" cover />;
