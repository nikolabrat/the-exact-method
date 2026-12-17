// L-4 · "If you keep hitting your Claude Code limit, you might be paying for the same conversation over and over" (LIMIT → Lab, Free: The Limit Playbook)
// Direct copy of george-limits (video/mining-r4/george-limits.mp4): hook tile with a full usage bar, the cause, the stack that gets
// re-sent, the bar racing, a re-hook screen, the fix screen, set-up steps, CTA. Our style: paper, ink cards, Sage, F-1 layout.
// Facts: code.claude.com/docs/en/costs (read 17 Dec). Docs example row shown verbatim and labelled. No invented numbers.
import React from 'react';
import {AbsoluteFill, Audio, Easing, Img, interpolate, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {ScribbleCircle} from './components/remocn/scribble-circle';
import {TrimBurst} from './components/remocn/trim-burst';
import TIG from './l4timing_ig.json';
import TTT from './l4timing_tt.json';
import MIG from './l4mouth_ig.json';
import MTT from './l4mouth_tt.json';
import EIG from './l4events_ig.json';
import ETT from './l4events_tt.json';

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
export const L4_TOTAL = {ig: Q.ig.TOTAL, tt: Q.tt.TOTAL};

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

// ---------- headline: the full hook, always on (frame-0 test) ----------
const Headline: React.FC<{f: number; at: number}> = ({f, at}) => {
  const pop = Math.sin(r(f, at, at + 10) * Math.PI) * 0.05;
  return (
    <div style={{position: 'absolute', left: 0, top: 188, width: 1080, textAlign: 'center', color: C.ink}}>
      <div style={{fontFamily: 'Archivo', fontWeight: 900, fontSize: 64, letterSpacing: -2, lineHeight: 1.05, whiteSpace: 'nowrap'}}>Keep hitting your Claude limit?</div>
      <div style={{fontFamily: 'Newsreader', fontStyle: 'italic', fontWeight: 700, fontSize: 68, letterSpacing: -1.5, lineHeight: 1.1, whiteSpace: 'nowrap', color: C.red, transform: `scale(${1 + pop})`}}>You pay for the same chat again</div>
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
const QS = ['rename this file', "what's this error?", 'fix the typo', 'one more thing…', 'is this right?', 'make it shorter'];

// 01-02 · hook: Claude Code tile, usage bar full, the same chat sent again and again
const S01: React.FC<SP> = ({f, q}) => {
  const e = q.E;
  const C1 = [-10, e.card1, e.over1a];
  const copies = C1.filter((t) => f >= t).length;
  return (
    <div style={{position: 'absolute', inset: 0, transform: `translateX(${shakeAt(f, [e.limit1])}px)`}}>
      <Claude x={270} y={560} d={150} s={1 + Math.sin(r(f, e.limit1, e.limit1 + 9) * Math.PI) * 0.08} />
      <div style={{position: 'absolute', left: 120, top: 650, width: 300, textAlign: 'center', fontFamily: 'Archivo', fontWeight: 900, fontSize: 34, color: C.ink}}>Claude Code</div>
      <UBar x={270} y={720} w={300} v={1} />
      <Pill x={270} y={900} bg={C.red} fs={34} rot={-2}>{'⚠'} Limit reached</Pill>
      {[0, 1, 2].map((i) => {
        const at = C1[i];
        if (f < at - 2) return null;
        const p = at < 0 ? 1 : r(f, at - 2, at + 7, BACK);
        return (
          <div key={i} style={{position: 'absolute', left: 520 + i * 26, top: 470 + i * 70, width: 470, transform: `translateY(${(1 - p) * 60}px) scale(${lerp(0.7, 1, p)}) rotate(${[-3, 2, -1][i]}deg)`, opacity: at < 0 ? 1 : r(f, at - 2, at + 3)}}>
            <Card x={235} y={0} w={470} h={250}>
              <div style={{padding: '14px 18px 6px', fontSize: 26, display: 'flex', justifyContent: 'space-between'}}><span>Same conversation</span><span style={{color: C.red}}>{i ? `sent again ×${i + 1}` : 'sent'}</span></div>
              {[78, 58, 88, 46].map((w, j) => <div key={j} style={{margin: '10px 18px', height: 20, width: `${w}%`, borderRadius: 8, background: j % 2 ? C.line : C.soft, border: `2px solid ${C.line}`}} />)}
            </Card>
          </div>
        );
      })}
      {f >= e.over1b && <Burst at={e.over1b} x={800} y={760} color={C.red} reach={90} />}
      <Stamp x={540} y={960} text="here's the fix" at={e.fix2} f={f} rot={-3} bg={C.mint} fg={C.ink} fs={42} />
    </div>
  );
};

// 03 · one session open all day, one-line questions pile up
const S03: React.FC<SP> = ({f, q}) => {
  const e = q.E;
  const hr = Math.min(18, 9 + Math.floor(r(f, e.day3 - 6, e.e['03'] + 6, IO) * 9));
  const nq = QS.filter((_, i) => f >= e.q3 + i * 5).length;
  return (
    <>
      <Card x={310} y={450} w={500} h={110} s={r(f, e.s['03'] - 3, e.s['03'] + 6, BACK)}>
        <div style={{display: 'flex', alignItems: 'center', gap: 16, padding: '14px 22px'}}>
          <span style={{width: 22, height: 22, borderRadius: 99, background: C.mint, border: `3px solid ${C.ink}`}} />
          <span style={{fontSize: 38}}>1 session</span>
          <span style={{marginLeft: 'auto', fontFamily: 'Plex', fontSize: 36, background: C.ink, color: C.gold, borderRadius: 10, padding: '4px 12px'}}>{`${hr}:00`}</span>
        </div>
      </Card>
      {f >= e.day3 && <Pill x={800} y={505} s={r(f, e.day3, e.day3 + 8, BACK)} bg={C.gold} fg={C.ink} fs={36} rot={3}>open all day</Pill>}
      {QS.slice(0, nq).map((t, i) => {
        const at = e.q3 + i * 5;
        return <Msg key={t} x={i % 2 ? 680 : 400} y={600 + i * 62} w={i % 2 ? 420 : 440} txt={t} s={r(f, at, at + 7, BACK)} rot={i % 2 ? 1.5 : -1.5} />;
      })}
      {f >= e.real3 && <Pill x={540} y={985} s={r(f, e.real3, e.real3 + 8, BACK)} bg={C.ink} fs={36} rot={-2}>without even noticing</Pill>}
    </>
  );
};

// 04 · the whole conversation goes out with every message (the stack slides into Claude, 3 sends, it grows)
const S04: React.FC<SP> = ({f, q}) => {
  const e = q.E;
  const sends = [e.sends4, e.whole4 + 10, e.every4];
  const k = sends.filter((t) => f >= t).length;
  const rows = 5 + k * 3;
  const fly = (t: number) => (f >= t && f < t + 14 ? r(f, t, t + 12, IO) : 0);
  const fl = sends.reduce((a, t) => Math.max(a, fly(t)), 0);
  return (
    <>
      <div style={{position: 'absolute', left: 90, top: 440, width: 470}}>
        <div style={{fontFamily: 'Archivo', fontWeight: 900, fontSize: 32, color: C.ink, marginBottom: 10}}>The whole conversation</div>
        <div style={{position: 'relative', height: 500, border: `4px solid ${C.ink}`, borderRadius: 18, background: C.card, boxShadow: `8px 8px 0 ${C.ink}`, overflow: 'hidden'}}>
          {Array.from({length: rows}, (_, j) => <div key={j} style={{position: 'absolute', left: 16, right: 16, bottom: 14 + j * 30 * Math.min(1, 16 / rows), height: 18 * Math.min(1, 16 / rows) + 4, borderRadius: 7, background: j % 3 === 0 ? C.blue : j % 3 === 1 ? C.soft : C.line, opacity: j >= rows - 3 && k > 0 ? r(f, sends[k - 1], sends[k - 1] + 8) : 1}} />)}
        </div>
      </div>
      {/* ghost copy flying into Claude */}
      {fl > 0 && <div style={{position: 'absolute', left: lerp(110, 700, fl), top: lerp(520, 620, fl), width: 220, height: 280, border: `4px dashed ${C.ink}`, borderRadius: 14, background: 'rgba(143,184,232,0.35)', transform: `scale(${lerp(1, 0.4, fl)})`, opacity: 1 - fl * 0.6}} />}
      <Claude x={850} y={690} d={180} s={1 + (fl > 0.9 ? 0.06 : 0)} />
      <svg width={300} height={60} style={{position: 'absolute', left: 570, top: 660}}><path d="M10 30 L230 30" stroke={C.ink} strokeWidth={8} strokeLinecap="round" strokeDasharray="18 14" strokeDashoffset={-f * 2} /><path d="M218 10 L246 30 L218 50" fill="none" stroke={C.ink} strokeWidth={8} strokeLinecap="round" /></svg>
      <div style={{position: 'absolute', left: 740, top: 820, width: 220, textAlign: 'center', fontFamily: 'Archivo', fontWeight: 900, fontSize: 34, color: C.ink}}>{k ? `message ${k}` : ''}</div>
      {f >= e.every4 && <Pill x={850} y={920} s={r(f, e.every4, e.every4 + 8, BACK)} bg={C.red} fs={34} rot={2}>every message</Pill>}
    </>
  );
};

// 05 · the bar races to full
const S05: React.FC<SP> = ({f, q}) => {
  const e = q.E;
  const v = lerp(0.35, 1, r(f, e.burn5, e.faster5 + 8, Easing.in(Easing.quad)));
  return (
    <div style={{position: 'absolute', inset: 0, transform: `translateX(${shakeAt(f, [e.faster5 + 8], 9)}px)`}}>
      <Claude x={540} y={560} d={150} />
      <UBar x={540} y={680} w={760} v={v} />
      <Stamp x={540} y={930} text="way faster" at={e.faster5} f={f} rot={-4} bg={C.red} fs={60} />
      {f >= e.faster5 + 8 && <Burst at={e.faster5 + 8} x={910} y={702} color={C.red} reach={90} />}
    </div>
  );
};

// 06 · re-hook: spotlight on the screen that shows where it goes
const S06: React.FC<SP> = ({f, q}) => {
  const e = q.E, t = e.s['06'];
  return (
    <>
      <Rays f={f} a={e.screen6 - 2} />
      <Term x={540} y={lerp(620, 470, r(f, e.screen6 - 3, e.screen6 + 8, IO))} w={760} s={r(f, e.screen6 - 3, e.screen6 + 6, BACK)}>
        <span style={{color: C.mint}}>{'>'} </span><span style={{color: C.muted}}>where does my usage go?</span><Cursor f={f} />
      </Term>
      {f >= e.exactly6 && <div style={{position: 'absolute', left: 300, top: 690}}><Sequence from={e.exactly6} layout="none"><ScribbleCircle width={480} height={110} color={C.mint} strokeWidth={10} durationSteps={6} seed="where" /></Sequence></div>}
      <Stamp x={540} y={930} text="here's how it works" at={e.how6} f={f} rot={-2} bg={C.gold} fg={C.ink} fs={44} />
      {t < 0 && null}
    </>
  );
};

// 07 · /usage: splits usage by skills, subagents, MCP servers (bar lengths are an illustration, no numbers)
const SRC: [string, number, string][] = [['Skills', 0.62, 'skills7'], ['Subagents', 0.44, 'sub7'], ['MCP servers', 0.3, 'mcp7']];
const S07: React.FC<SP> = ({f, q}) => {
  const e = q.E;
  const cmd = typed(f, e.usage7 - 4, '/usage', 2);
  const up = r(f, e.skills7 - 10, e.skills7 - 2, IO);
  return (
    <>
      <Term x={540} y={lerp(560, 440, up)} w={760} s={r(f, e.s['07'] - 3, e.s['07'] + 6, BACK)}>
        <span style={{color: C.mint}}>{'>'} </span>{cmd}{f < e.skills7 && <Cursor f={f} />}
      </Term>
      {f >= e.skills7 - 6 && (
        <Card x={540} y={600} w={760} h={330} s={r(f, e.skills7 - 6, e.skills7 + 4, BACK)}>
          <div style={{display: 'flex', justifyContent: 'space-between', padding: '16px 26px 4px', fontSize: 32}}><span>Usage by source</span><span style={{fontFamily: 'Plex', fontSize: 20, color: C.muted, alignSelf: 'center'}}>illustration</span></div>
          {SRC.map(([name, p, ev]) => {
            const at = e[ev as keyof typeof e] as number;
            const g = r(f, at, at + 12, IO);
            return (
              <div key={name} style={{display: 'flex', alignItems: 'center', gap: 16, padding: '14px 26px', opacity: f >= at - 1 ? 1 : 0.2}}>
                <span style={{width: 220, fontSize: 32}}>{name}</span>
                <div style={{flex: 1, height: 40, borderRadius: 10, background: C.soft, border: `3px solid ${C.ink}`, overflow: 'hidden'}}><div style={{width: `${p * 100 * g}%`, height: '100%', background: C.orange}} /></div>
              </div>
            );
          })}
        </Card>
      )}
    </>
  );
};

// 08-10 · the fixes list: one row verbatim from Anthropic's docs, other rows left blank, press F
const S08: React.FC<SP> = ({f, q}) => {
  const e = q.E;
  const card = r(f, e.s['08'] - 3, e.s['08'] + 6, BACK);
  const real = r(f, e.fixes8 - 2, e.fixes8 + 8, BACK);
  const key = f >= e.f10 && f < e.f10 + 8;
  const ok = f >= e.applies10;
  return (
    <>
      <Card x={540} y={440} w={900} h={420} s={card}>
        <div style={{display: 'flex', justifyContent: 'space-between', padding: '16px 26px 8px', fontSize: 34}}>
          <span>Fixes</span>
          <span style={{fontSize: 26, color: f >= e.share8 ? C.ink : C.muted, background: f >= e.share8 ? C.gold : 'transparent', borderRadius: 8, padding: '2px 10px', transform: `scale(${1 + Math.sin(r(f, e.share8, e.share8 + 10) * Math.PI) * 0.12})`}}>% of your usage</span>
        </div>
        <div style={{margin: '8px 20px', padding: '16px 18px', borderRadius: 12, border: `3px solid ${ok ? C.green : C.ink}`, background: ok ? '#E3F5EA' : C.card, transform: `scale(${lerp(0.9, 1, real)})`, opacity: f >= e.fixes8 - 2 ? 1 : 0.12, fontFamily: 'Plex', fontSize: 31, color: C.ink, whiteSpace: 'nowrap'}}>
          <span style={{color: C.red}}>25%</span>{'  '}Trim ~/code/api/CLAUDE.md
          <div style={{fontSize: 27, color: C.muted, marginTop: 6}}>{'·'} 49k tokens per request{ok ? <span style={{color: C.green, marginLeft: 18}}>{'✓'} fixed</span> : null}</div>
        </div>
        {[0, 1].map((i) => {
          const at = e.fixes8 + 4 + i * 5;
          return (
            <div key={i} style={{display: 'flex', alignItems: 'center', gap: 16, margin: '14px 20px', padding: '0 18px', opacity: r(f, at, at + 6)}}>
              <span style={{width: 70, height: 26, borderRadius: 8, background: C.line}} />
              <span style={{flex: 1, height: 26, borderRadius: 8, background: C.soft, border: `2px solid ${C.line}`}} />
            </div>
          );
        })}
      </Card>
      {f >= e.md9 && <div style={{position: 'absolute', left: 250, top: 518}}><Sequence from={e.md9} layout="none"><ScribbleCircle width={420} height={76} color={C.red} strokeWidth={8} durationSteps={6} seed="md" /></Sequence></div>}
      <Stamp x={300} y={935} text="example from Anthropic's docs" at={e.docs9} f={f} rot={3} bg={C.gold} fg={C.ink} fs={30} />
      {f >= e.k9 && <Burst at={e.k9} x={420} y={600} color={C.red} reach={70} />}
      {f >= e.press10 - 4 && (
        <div style={{position: 'absolute', left: 800 - 75, top: 875, width: 150, height: 130, transform: `scale(${r(f, e.press10 - 4, e.press10 + 4, BACK)}) translateY(${key ? 10 : 0}px)`, background: C.card, border: `5px solid ${C.ink}`, borderRadius: 22, boxShadow: key ? `2px 2px 0 ${C.ink}` : `10px 10px 0 ${C.ink}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Archivo', fontWeight: 900, fontSize: 84, color: C.ink}}>F</div>
      )}
      {f >= e.f10 && <Burst at={e.f10} x={800} y={940} color={C.mint} reach={120} />}
    </>
  );
};

// 11 · instead of paying for the whole day: the stack collapses to one task, same plan goes further
const S11: React.FC<SP> = ({f, q}) => {
  const e = q.E;
  const c = r(f, e.same11 - 4, e.same11 + 12, IO);
  const rows = Math.round(lerp(14, 3, c));
  return (
    <>
      <div style={{position: 'absolute', left: 110, top: 440, width: 520, fontFamily: 'Archivo', fontWeight: 900, fontSize: 32, whiteSpace: 'nowrap', color: C.ink}}>Sent with every message</div>
      <div style={{position: 'absolute', left: 110, top: lerp(490, 790, c), width: 420, height: lerp(500, 200, c), border: `4px solid ${C.ink}`, borderRadius: 18, background: C.card, boxShadow: `8px 8px 0 ${C.ink}`, overflow: 'hidden'}}>
        {Array.from({length: rows}, (_, j) => <div key={j} style={{position: 'absolute', left: 16, right: 16, bottom: 14 + j * 34, height: 20, borderRadius: 7, background: j % 3 === 0 ? C.blue : C.soft}} />)}
        <div style={{position: 'absolute', right: 14, top: 10, fontFamily: 'Plex', fontSize: 24, color: c > 0.5 ? C.green : C.red}}>{c > 0.5 ? 'this task' : 'the whole day'}</div>
      </div>
      <div style={{position: 'absolute', left: 640, top: 520, width: 330}}>
        <UBar x={165} y={0} w={330} v={lerp(0.92, 0.4, c)} label={false} />
        <div style={{position: 'absolute', top: 70, width: 330, textAlign: 'center', fontFamily: 'Archivo', fontWeight: 900, fontSize: 30, color: C.ink}}>plan used per message</div>
      </div>
      <Stamp x={800} y={760} text="same plan" at={e.same11} f={f} rot={-4} bg={C.ink} fs={44} />
      <Stamp x={800} y={870} text={'goes further ⟶'} at={e.further11} f={f} rot={2} bg={C.green} fs={44} />
    </>
  );
};

// 12-13 · set it up: three steps in the terminal
const S12: React.FC<SP> = ({f, q}) => {
  const e = q.E;
  const step = (at: number, n: string, body: React.ReactNode) => f >= at - 2 && (
    <div style={{display: 'flex', alignItems: 'baseline', gap: 18, margin: '10px 0', opacity: r(f, at - 2, at + 4), transform: `translateX(${(1 - r(f, at - 2, at + 6, BACK)) * -30}px)`}}>
      <span style={{color: C.gold, fontSize: 34}}>{n}</span>{body}
    </div>
  );
  const top = f >= e.top12;
  return (
    <>
      <Term x={540} y={450} w={900} fs={40} s={r(f, e.s['12'] - 3, e.s['12'] + 6, BACK)}>
        {step(e.open12, '1', <span>open Claude Code</span>)}
        {step(e.usage12, '2', <span><span style={{color: C.mint}}>{'>'} </span>{typed(f, e.usage12, '/usage', 2)}{top && <span style={{color: C.gold, fontSize: 32}}>{'  ← read the top row'}</span>}</span>)}
        {step(e.clear13 - 4, '3', <span><span style={{color: C.mint}}>{'>'} </span>{typed(f, e.clear13 - 4, '/clear', 2)}{f >= e.clear13 + 10 && f < e.switch13 && <Cursor f={f} h={40} />}</span>)}
      </Term>
      {f >= e.clear13 + 4 && <Burst at={e.clear13 + 4} x={420} y={700} color={C.mint} reach={90} />}
      <Stamp x={540} y={880} text="every time you switch tasks" at={e.switch13} f={f} rot={-2} bg={C.mint} fg={C.ink} fs={44} />
    </>
  );
};

// 14 · CTA: comment the keyword, the playbook arrives in the DMs
const S14: React.FC<SP> = ({f, q, platform}) => {
  const e = q.E, t = e.s['14'];
  const n = e.keys14.filter((k: number) => f >= k).length;
  const sent = f >= e.send14;
  const dm = r(f, e.play14 - 2, e.play14 + 8, BACK);
  return (
    <div style={{position: 'absolute', left: 540 - 300, top: 430, width: 600, height: 560, transform: `scale(${r(f, t - 3, t + 8, BACK)})`, background: C.ink, borderRadius: 54, padding: 14, boxShadow: `10px 10px 0 rgba(24,23,20,0.25)`}}>
      <div style={{position: 'relative', width: '100%', height: '100%', background: C.card, borderRadius: 42, overflow: 'hidden'}}>
        {f >= e.play14 - 2 && (
          <div style={{position: 'absolute', left: 22, right: 22, top: 22, background: C.card, border: `3px solid ${C.ink}`, borderRadius: 20, padding: 12, transform: `translateY(${(1 - dm) * 50}px) scale(${lerp(0.85, 1, dm)})`, opacity: r(f, e.play14 - 2, e.play14 + 3), fontFamily: 'Archivo', fontWeight: 800, fontSize: 28, color: C.ink}}>
            <div style={{fontSize: 20, color: C.muted, marginBottom: 6}}>DM {'·'} The Exact Method</div>
            <Img src={staticFile('l4/cover.jpg')} style={{width: '100%', borderRadius: 10, border: `2px solid ${C.ink}`}} />
            <div style={{marginTop: 8}}>The Limit Playbook {'·'} free in The Exact Lab</div>
          </div>
        )}
        <div style={{position: 'absolute', left: 22, right: 22, bottom: 22, height: 84, borderRadius: 99, border: `4px solid ${sent ? C.green : C.ink}`, background: C.card, display: 'flex', alignItems: 'center', padding: '0 12px 0 28px', fontFamily: 'Archivo', fontWeight: 900, fontSize: n ? 44 : 32, whiteSpace: 'nowrap', color: n ? C.ink : C.muted}}>
          {n ? 'LIMIT'.slice(0, n) : platform === 'ig' ? 'Add a comment…' : 'Message…'}
          {!sent && n > 0 && <span style={{width: 4, height: 46, background: C.ink, marginLeft: 4, opacity: Math.floor(f / 8) % 2}} />}
          <div style={{marginLeft: 'auto', width: 62, height: 62, borderRadius: 99, background: sent ? C.green : C.line, display: 'flex', alignItems: 'center', justifyContent: 'center', color: C.card, fontSize: 30, transform: `scale(${sent ? 1 + Math.sin(r(f, e.send14, e.send14 + 8) * Math.PI) * 0.2 : 1})`}}>{'➤'}</div>
        </div>
      </div>
    </div>
  );
};

// plan-used meter (illustration): a fresh day fills in steps that get bigger as the chat grows; after the fix the steps are small
const Meter: React.FC<{f: number; e: any; T: number}> = ({f, e, T}) => {
  const s = e.s;
  let v: number;
  if (f < s['03'] - 3) v = 1;
  else if (f < s['05']) {
    const qs = [0, 1, 2, 3, 4, 5].map((i) => e.q3 + i * 5), sd = [e.sends4, e.whole4 + 10, e.every4];
    v = 0.08 + qs.filter((t) => f >= t).length * 0.02 + sd.reduce((a: number, t: number, i: number) => a + (f >= t ? [0.06, 0.09, 0.12][i] * r(f, t, t + 8) : 0), 0);
  } else if (f < s['11'] - 3) v = lerp(0.47, 1, r(f, e.burn5, e.faster5 + 8, Easing.in(Easing.quad)));
  else v = lerp(0.2, 0.3, r(f, e.further11, e.s['14'], IO));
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

export const L4: React.FC<{platform: 'ig' | 'tt'; scan?: boolean; cover?: boolean}> = ({platform, scan = false}) => {
  const f = useCurrentFrame();
  const q = Q[platform];
  const M = (platform === 'ig' ? MIG : MTT) as number[];
  const T = q.TOTAL, e = q.E, s = e.s, LS = e.LS;
  const P = {f, q, platform};
  const scenes: [number, number, React.ReactNode][] = [
    [0, s['03'] - 3, <S01 {...P} />], [s['03'] - 3, s['04'] - 3, <S03 {...P} />], [s['04'] - 3, s['05'] - 3, <S04 {...P} />],
    [s['05'] - 3, s['06'] - 3, <S05 {...P} />], [s['06'] - 3, s['07'] - 3, <S06 {...P} />], [s['07'] - 3, s['08'] - 3, <S07 {...P} />],
    [s['08'] - 3, s['11'] - 3, <S08 {...P} />], [s['11'] - 3, s['12'] - 3, <S11 {...P} />], [s['12'] - 3, s['14'] - 3, <S12 {...P} />], [s['14'] - 3, LS, <S14 {...P} />],
  ];
  const kw = platform === 'ig' ? 'Comment LIMIT' : 'DM me LIMIT';
  const chip: [number, string, string][] = [
    [0, 'Limit reached', C.red], [s['03'] - 3, 'One session, all day', C.gold], [s['04'] - 3, 'Whole chat, every message', C.red], [s['06'] - 3, 'The fix: /usage', C.mint],
    [s['08'] - 3, 'Fixes, ranked', C.mint], [s['09'] - 3, "Anthropic's docs", C.gold], [s['10'] - 3, 'Press F', C.mint], [s['11'] - 3, 'Same plan, further', C.mint],
    [s['12'] - 3, 'Set it up', C.mint], [s['14'] - 3, kw, C.mint], [LS, 'Limit reached', C.red],
  ];
  const sPoses: [number, SPose][] = [[0, 's-finger'], [s['02'] - 2, 's-check'], [s['03'] - 3, 'sage'], [s['04'] - 3, 's-think'], [s['05'] - 3, 's-sigh'], [s['06'] - 3, 's-finger'], [s['07'] - 3, 's-point'], [s['09'] - 3, 'sage'], [s['10'] - 3, 's-check'], [s['11'] - 3, 'sage'], [s['12'] - 3, 's-point'], [s['14'] - 3, 's-check'], [LS, 's-finger']];
  return (
    <AbsoluteFill style={{background: C.paper, backgroundImage: scan ? undefined : `radial-gradient(${C.rule} 2.2px, transparent 2.6px)`, backgroundSize: '40px 40px', overflow: 'hidden'}}>
      <Fonts />
      {!scan && <Audio src={staticFile(`l4v/final_${platform}.wav`)} />}
      {!scan && <Chip f={f} ev={chip} />}
      {!scan && <Headline f={f} at={e.limit1} />}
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
export const L4Cover: React.FC = () => <L4 platform="ig" cover />;
