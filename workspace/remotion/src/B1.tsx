// B-1 · "Claude just killed the executive assistant" (BRIEF → AI chief of staff kit, free tier of The Exact Lab)
// Direct copy of @aiconstantly "Claude just killed architects" (137k, 67x): kicker + big word, numbered step rail,
// one real-footage card per beat, caption line, "But step 4" re-hook, "X aren't dead" honesty turn, comment CTA.
// Footage = our real 15 Dec run (cos_hq.mp4, already redacted + OCR-clean). Our style: paper, ink cards, Sage.
import React from 'react';
import {AbsoluteFill, Easing, Freeze, Img, interpolate, OffthreadVideo, Sequence, staticFile, useCurrentFrame} from 'remotion';
import TIG from './b1timing_ig.json';
import TTT from './b1timing_tt.json';
import MIG from './b1mouth_ig.json';
import MTT from './b1mouth_tt.json';
import EIG from './b1events_ig.json';
import ETT from './b1events_tt.json';

const C = {paper: '#E9E5DA', card: '#FCFBF7', ink: '#181714', mint: '#6BE0A0', gold: '#F2B632', red: '#D9534A', muted: '#7A7468', dark: '#262624'};
const OUT = Easing.bezier(0.42, 0, 0.18, 1);
const BACK = Easing.out(Easing.back(1.7));
const r = (f: number, a: number, b: number, e = OUT) => interpolate(f, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: e});
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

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
export const B1_TOTAL = {ig: Q.ig.TOTAL, tt: Q.tt.TOTAL};

const Fonts: React.FC = () => (
  <style>{`
@font-face{font-family:Archivo;src:url(${staticFile('archivo-variable.woff2')}) format('woff2');font-weight:100 900;font-stretch:62% 125%}
@font-face{font-family:Newsreader;src:url(${staticFile('newsreader-variable.woff2')}) format('woff2');font-weight:200 800;font-style:normal italic}
@font-face{font-family:Plex;src:url(${staticFile('plex-mono-500.woff2')}) format('woff2');font-weight:500}
`}</style>
);

// ---------- layout ----------
const CARD = {x: 40, y: 560, w: 1000, h: 720};
const CAP = 1318;

// ---------- footage card ----------
type Shot = {clip: string; at: number; from?: number; freeze?: boolean; rx: number; ry: number; rw: number; to?: {rx: number; ry: number; rw: number; a: number; b: number}};
const Footage: React.FC<{f: number; shots: Shot[]; hide: (f: number) => number}> = ({f, shots, hide}) => {
  let i = 0;
  shots.forEach((s, k) => { if (f >= s.at) i = k; });
  const s = shots[i];
  const next = shots[i + 1];
  const d = f - s.at;
  const inP = i === 0 ? 1 : r(f, s.at, s.at + 8, BACK);
  let {rx, ry, rw} = s;
  if (s.to) { const t = r(f, s.to.a, s.to.b); rx = lerp(rx, s.to.rx, t); ry = lerp(ry, s.to.ry, t); rw = lerp(rw, s.to.rw, t); }
  const sc = CARD.w / rw;
  const h = hide(f);
  return (
    <div style={{position: 'absolute', left: CARD.x, top: CARD.y, width: CARD.w, height: CARD.h, borderRadius: 26, overflow: 'hidden', background: C.dark,
      border: `5px solid ${C.ink}`, boxShadow: `12px 12px 0 ${C.ink}`, opacity: 1 - h, transform: `translateY(${h * 60}px) scale(${lerp(0.94, 1, inP)})`}}>
      {s.freeze ? (
        <Freeze frame={0}><OffthreadVideo src={staticFile(`b1/${s.clip}.mp4`)} muted style={{position: 'absolute', width: 2560 * sc, height: 1440 * sc, left: -rx * sc, top: -ry * sc}} /></Freeze>
      ) : (
        <Sequence from={s.at - (s.from ?? 0)} layout="none">
          <OffthreadVideo src={staticFile(`b1/${s.clip}.mp4`)} muted style={{position: 'absolute', width: 2560 * sc, height: 1440 * sc, left: -rx * sc, top: -ry * sc}} />
        </Sequence>
      )}
      {/* swap flash */}
      {i > 0 && d < 6 ? <AbsoluteFill style={{background: C.paper, opacity: 1 - d / 6}} /> : null}
      {next && false ? null : null}
    </div>
  );
};

// ---------- headline area ----------
const Kicker: React.FC<{text: string; o: number}> = ({text, o}) => (
  <div style={{position: 'absolute', left: 0, width: 1080, top: 214, textAlign: 'center', fontFamily: 'Archivo', fontWeight: 800, fontSize: 50, letterSpacing: -1, color: C.ink, opacity: o}}>{text}</div>
);
const Big: React.FC<{children: React.ReactNode; f: number; at: number; top?: number; fs?: number; color?: string}> = ({children, f, at, top = 286, fs = 104, color = C.ink}) => {
  const p = r(f, at, at + 9, BACK);
  return (
    <div style={{position: 'absolute', left: 0, width: 1080, top, textAlign: 'center', fontFamily: 'Archivo', fontWeight: 900, fontSize: fs, letterSpacing: -3.5, lineHeight: 0.98,
      color, opacity: r(f, at, at + 4), transform: `translateY(${lerp(26, 0, p)}px)`}}>{children}</div>
  );
};
const Em: React.FC<{children: React.ReactNode}> = ({children}) => (
  <span style={{fontFamily: 'Newsreader', fontStyle: 'italic', fontWeight: 700, color: C.red, letterSpacing: -2}}>{children}</span>
);

// ---------- step rail ----------
const XS = [210, 420, 630, 840];
const Rail: React.FC<{f: number; steps: number[]; o: number}> = ({f, steps, o}) => {
  let cur = -1;
  steps.forEach((s, k) => { if (f >= s) cur = k; });
  const draw = r(f, steps[0] - 10, steps[0] + 10);
  return (
    <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 200, opacity: o}}>
      <div style={{position: 'absolute', left: XS[0], top: 118, height: 6, width: (XS[3] - XS[0]) * draw, background: C.ink, borderRadius: 3}} />
      {XS.map((x, k) => {
        const on = k === cur, done = k < cur;
        const p = steps[k] && f >= steps[k] ? r(f, steps[k], steps[k] + 8, BACK) : 0;
        const sz = on ? lerp(56, 76, p) : 56;
        return (
          <div key={k} style={{position: 'absolute', left: x - sz / 2, top: 121 - sz / 2, width: sz, height: sz, borderRadius: sz, background: on ? C.red : done ? C.ink : C.paper,
            border: `5px solid ${C.ink}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Archivo', fontWeight: 900, fontSize: on ? 40 : 30,
            color: on || done ? C.card : C.ink, opacity: draw > 0.2 * k ? 1 : 0}}>{k + 1}</div>
        );
      })}
    </div>
  );
};

// ---------- captions ----------
const Caption: React.FC<{f: number; q: QT}> = ({f, q}) => {
  let ci = 0;
  if (f < q.E.LS) q.CH.forEach((c, i) => { if (f >= c.from) ci = i; });
  const c = q.CH[ci];
  const ff = f >= q.E.LS ? -1 : f;
  return (
    <div style={{position: 'absolute', left: 0, width: 1080, top: CAP, height: 80, display: 'flex', justifyContent: 'center', alignItems: 'center', columnGap: 16, whiteSpace: 'nowrap'}}>
      {c.words.map((w, i) => {
        const nx = i < c.words.length - 1 ? c.words[i + 1].s : 1e9;
        const on = ff >= w.s - 1 && ff < nx - 1;
        return (
          <span key={i} style={{position: 'relative', fontFamily: 'Archivo', fontWeight: 900, fontSize: 60, letterSpacing: -1.5, color: C.ink, padding: '0 8px', margin: '0 -8px'}}>
            <span style={{position: 'absolute', inset: 0, borderRadius: 10, background: C.mint, opacity: on ? 1 : 0}} />
            <span style={{position: 'relative'}}>{w.w}</span>
          </span>
        );
      })}
    </div>
  );
};

// ---------- Sage (bottom left, half body) ----------
type SPose = 'sage' | 's-check' | 's-finger' | 's-point' | 's-think';
const SMOUTH: Record<SPose, number> = {sage: 162.5, 's-check': 169.0, 's-finger': 205.5, 's-point': 175, 's-think': 156.5};
const pick = <P,>(f: number, list: [number, P][]) => { let i = 0; list.forEach(([t], k) => { if (f >= t) i = k; }); return {i, t: list[i][0], p: list[i][1]}; };
const Sage: React.FC<{f: number; poses: [number, SPose][]; mouth: number[]; T: number}> = ({f, poses, mouth, T}) => {
  const {i, t, p} = pick(f, poses);
  const d = f - t;
  const pop = i > 0 && d < 6 ? 0.035 * (1 - d / 6) : 0;
  const breathe = Math.sin((2 * Math.PI * f * 4) / T);
  const k = 0.58, H = 1121 * k;
  const lv = f >= T - 3 ? 0 : mouth[f] ?? 0;
  const src = lv === 0 ? `sage/${p}.png` : lv === 1 ? `sage/${p}-mid.png` : `sage/${p}-open.png`;
  return (
    <div style={{position: 'absolute', left: 40, top: 1400 + breathe * 2, width: 360, height: H, transformOrigin: `150px ${H * 0.45}px`, transform: `scale(${1 + pop})`}}>
      <Img src={staticFile(src)} style={{position: 'absolute', left: 0, top: 0, height: H}} />
    </div>
  );
};

// ---------- props ----------
const Pill: React.FC<{x: number; y: number; children: React.ReactNode; s?: number; o?: number; bg?: string; fg?: string; rot?: number; fs?: number}> = ({x, y, children, s = 1, o = 1, bg = C.ink, fg = C.card, rot = 0, fs = 40}) => (
  <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) rotate(${rot}deg) scale(${s})`, opacity: o, background: bg, color: fg, fontFamily: 'Archivo', fontWeight: 900,
    fontSize: fs, padding: '10px 26px', borderRadius: 12, whiteSpace: 'nowrap', border: `4px solid ${C.ink}`, boxShadow: `6px 6px 0 ${C.ink}`}}>{children}</div>
);
const Stamp: React.FC<{x: number; y: number; text: React.ReactNode; at: number; until?: number; f: number; rot?: number; bg?: string; fg?: string; fs?: number}> = ({x, y, text, at, until = 1e9, f, rot = -6, bg = C.gold, fg = C.ink, fs = 42}) => {
  if (f < at || f >= until) return null;
  const p = r(f, at, at + 8, BACK);
  return <Pill x={x} y={y} s={lerp(1.7, 1, p)} o={r(f, at, at + 3)} bg={bg} fg={fg} rot={rot} fs={fs}>{text}</Pill>;
};
const RunTag: React.FC<{o: number}> = ({o}) => (
  <div style={{position: 'absolute', right: 44, top: 1560, opacity: o, textAlign: 'right'}}>
    <div style={{display: 'inline-block', background: C.card, border: `4px solid ${C.ink}`, borderRadius: 14, boxShadow: `6px 6px 0 ${C.ink}`, padding: '12px 22px'}}>
      <div style={{fontFamily: 'Plex', fontSize: 26, color: C.muted, letterSpacing: 1}}>REAL RUN · 15 DEC</div>
      <div style={{fontFamily: 'Archivo', fontWeight: 900, fontSize: 38, color: C.ink, marginTop: 2}}>Claude Opus 5.5</div>
      <div style={{fontFamily: 'Archivo', fontWeight: 700, fontSize: 28, color: C.ink, marginTop: 2}}>demo business: Maple &amp; Ink</div>
    </div>
  </div>
);

// ---------- CTA box ----------
const Cta: React.FC<{f: number; at: number; tt: boolean}> = ({f, at, tt}) => {
  if (f < at - 4) return null;
  const p = r(f, at - 4, at + 6, BACK);
  const word = 'BRIEF';
  const n = Math.max(0, Math.min(word.length, Math.floor((f - at - 6) / 3)));
  return (
    <div style={{position: 'absolute', left: CARD.x, top: CARD.y + 120, width: CARD.w, height: 420, opacity: r(f, at - 4, at + 2), transform: `scale(${lerp(0.9, 1, p)})`}}>
      <div style={{position: 'absolute', inset: 0, background: C.card, border: `5px solid ${C.ink}`, borderRadius: 26, boxShadow: `12px 12px 0 ${C.ink}`}} />
      <div style={{position: 'absolute', left: 50, top: 40, fontFamily: 'Archivo', fontWeight: 800, fontSize: 40, color: C.muted}}>{tt ? 'Send a message…' : 'Add a comment…'}</div>
      <div style={{position: 'absolute', left: 50, top: 110, right: 50, height: 130, borderRadius: 18, border: `4px solid ${C.ink}`, display: 'flex', alignItems: 'center', padding: '0 30px'}}>
        <span style={{fontFamily: 'Archivo', fontWeight: 900, fontSize: 84, color: C.ink, letterSpacing: 2}}>{word.slice(0, n)}</span>
        <span style={{width: 6, height: 80, background: C.red, marginLeft: 6, opacity: Math.floor(f / 8) % 2 ? 1 : 0.2}} />
      </div>
      <div style={{position: 'absolute', left: 50, top: 290, fontFamily: 'Archivo', fontWeight: 900, fontSize: 46, color: C.ink}}>→ the full setup, <span style={{background: C.mint, padding: '0 10px', borderRadius: 8}}>free</span></div>
    </div>
  );
};

// ---------- scene ----------
export const B1: React.FC<{platform: 'ig' | 'tt'}> = ({platform}) => {
  const f = useCurrentFrame();
  const q = Q[platform];
  const E = q.E as any;
  const s = E.s, T = q.TOTAL, LS = E.LS;
  const mouth = (platform === 'ig' ? MIG : MTT) as number[];
  const loop = f >= LS; // last frames = frame 0 layout
  const g = loop ? 0 : f;
  const butA = s['11'], butB = s['12'];
  const inBut = g >= butA - 2 && g < butB;
  const ctaOn = g >= s['18'] - 4 && !loop;

  const shots: Shot[] = [
    {clip: 'brief', at: 0, rx: 200, ry: 54, rw: 2150},
    {clip: 'drafts', at: E.drafts3 - 4, from: 100, rx: 220, ry: 120, rw: 2000},
    {clip: 'notes', at: s['05'], rx: 250, ry: 90, rw: 1850, to: {rx: 330, ry: 300, rw: 1700, a: E.typos5, b: E.typos5 + 40}},
    {clip: 'invoice', at: s['06'], rx: 220, ry: 60, rw: 2150},
    {clip: 'style', at: s['08'], rx: 120, ry: 40, rw: 2050},
    {clip: 'plugins', at: s['10'], rx: 100, ry: 100, rw: 1950},
    {clip: 'cal', at: E.cal10 + 4, rx: 80, ry: 60, rw: 2000},
    {clip: 'skills', at: s['12'] + 4, rx: 100, ry: 80, rw: 2100},
    {clip: 'sched', at: E.sent13, rx: 150, ry: 391, rw: 1500},
    {clip: 'sched', at: s['14'], from: 100, rx: 110, ry: 260, rw: 1300},
    {clip: 'brief', at: s['15'], rx: 200, ry: 54, rw: 2150},
    {clip: 'notes', at: s['16'], from: 30, rx: 250, ry: 90, rw: 1850},
    {clip: 'plugins', at: s['16'] + 26, from: 40, rx: 100, ry: 100, rw: 1950},
    {clip: 'skills', at: s['16'] + 52, from: 90, rx: 100, ry: 80, rw: 2100},
    {clip: 'brief', at: s['16'] + 78, from: 20, rx: 200, ry: 54, rw: 2150},
    {clip: 'drafts', at: s['17'], from: 100, rx: 220, ry: 120, rw: 2000},
  ];
  const loopShots: Shot[] = [{clip: 'brief', at: 0, rx: 200, ry: 54, rw: 2150, freeze: true}];
  const hideCard = (x: number) => (loop ? 0 : Math.max(x >= butA - 2 && x < butB ? r(x, butA - 2, butA + 6) * (1 - r(x, butB - 6, butB)) : 0, ctaOn ? r(x, s['18'] - 4, s['18'] + 4) : 0));

  // title per beat
  const title = (() => {
    if (g < s['04']) return null;
    if (g < s['07']) return <Big f={g} at={s['04']}>Give it the <Em>business.</Em></Big>;
    if (g < s['09']) return <Big f={g} at={s['07']}>Teach it how <Em>you write.</Em></Big>;
    if (g < s['11']) return <Big f={g} at={s['09']}>Give it your <Em>inbox.</Em></Big>;
    if (g < s['12']) return null;
    if (g < s['15']) return <Big f={g} at={s['12']}>Turn it into <Em>skills.</Em></Big>;
    if (g < s['16']) return <Big f={g} at={s['15']}>Your morning, <Em>at 7:49.</Em></Big>;
    if (g < s['17']) return <Big f={g} at={s['16']}>Real run. <Em>Not a mockup.</Em></Big>;
    if (g < s['18']) return <Big f={g} at={s['17']}>Assistants <Em>aren't dead.</Em></Big>;
    return <Big f={g} at={s['18']}>{platform === 'tt' ? 'DM me' : 'Comment'} <Em>BRIEF.</Em></Big>;
  })();
  const hookO = g < s['04'] ? 1 - r(g, s['04'] - 6, s['04']) : 0;
  const railO = g >= s['04'] - 6 && g < s['15'] && !inBut ? r(g, s['04'] - 6, s['04']) : 0;
  const steps = [s['04'], s['07'], s['09'], s['12']];

  return (
    <AbsoluteFill style={{background: C.paper}}>
      <Fonts />
      <AbsoluteFill style={{backgroundImage: 'radial-gradient(#cfc8b8 1.8px, transparent 1.9px)', backgroundSize: '30px 30px', opacity: 0.65}} />
      

      {/* hook */}
      {hookO > 0 || loop ? (
        <div style={{opacity: loop ? 1 : hookO}}>
          <Kicker text="Claude just killed" o={1} />
          <div style={{position: 'absolute', left: 0, width: 1080, top: 280, textAlign: 'center', fontFamily: 'Newsreader', fontStyle: 'italic', fontWeight: 700, fontSize: 118, color: C.red, letterSpacing: -3, lineHeight: 0.95}}>
            the executive<br />assistant.
          </div>
        </div>
      ) : null}
      <Rail f={g} steps={steps} o={railO} />
      {title}

      {/* "But step 4" */}
      {inBut ? (
        <AbsoluteFill>
          <div style={{position: 'absolute', left: 0, width: 1080, top: 640, textAlign: 'center', fontFamily: 'Archivo', fontWeight: 800, fontSize: 70, color: C.ink, opacity: r(g, butA, butA + 4)}}>But</div>
          <div style={{position: 'absolute', left: 0, width: 1080, top: 730, textAlign: 'center', fontFamily: 'Archivo', fontWeight: 900, fontSize: 250, letterSpacing: -10, color: C.red,
            opacity: r(g, E.but11 + 12, E.but11 + 16), transform: `scale(${lerp(1.3, 1, r(g, E.but11 + 12, E.but11 + 22, BACK))})`}}>step 4</div>
          <div style={{position: 'absolute', left: 0, width: 1080, top: 1040, textAlign: 'center', fontFamily: 'Archivo', fontWeight: 800, fontSize: 52, color: C.ink, opacity: r(g, E.work11 - 10, E.work11)}}>
            makes it <span style={{background: C.mint, padding: '0 12px', borderRadius: 10}}>actually work</span>
          </div>
        </AbsoluteFill>
      ) : null}

      <Footage f={g} shots={loop ? loopShots : shots} hide={hideCard} />

      {/* stamps (outside or on the card edge, never on moving text) */}
      <Stamp f={g} at={E['749a']} until={s['04']} x={820} y={CARD.y - 12} text="7:49 every weekday" rot={4} />
      <Stamp f={g} at={E.three2} until={E.drafts3 - 4} x={790} y={CARD.y + CARD.h + 4} text="top 3 for today" bg={C.ink} fg={C.card} rot={-3} fs={40} />
      <Stamp f={g} at={E.drafts3} until={s['04']} x={300} y={CARD.y + CARD.h + 4} text="drafts, not sent" bg={C.mint} rot={-4} fs={40} />
      <Stamp f={g} at={E.typos5} until={s['06']} x={800} y={CARD.y - 10} text="typos and all" rot={5} />
      <Stamp f={g} at={E.inv6} until={s['07']} x={540} y={CARD.y + CARD.h + 2} text="13 days overdue: caught it" bg={C.red} fg={C.card} rot={-3} />
      <Stamp f={g} at={E.every8} until={s['09']} x={780} y={CARD.y - 10} text="your voice" bg={C.mint} rot={4} />
      <Stamp f={g} at={E.min10} until={s['11']} x={790} y={CARD.y - 10} text="1 minute" rot={5} />
      <Stamp f={g} at={E.brief13} until={s['14']} x={250} y={CARD.y - 10} text="daily brief" rot={-5} fs={36} />
      <Stamp f={g} at={E.drafts13} until={s['14']} x={540} y={CARD.y - 22} text="draft replies" rot={2} fs={36} />
      <Stamp f={g} at={E.weekly13} until={s['14']} x={840} y={CARD.y - 6} text="weekly review" rot={-3} fs={36} />
      <Stamp f={g} at={E['749b']} until={s['15']} x={760} y={CARD.y + CARD.h + 2} text="asked 8:00 · it chose 7:49" rot={-3} fs={38} />
      <Stamp f={g} at={E.logos15} until={s['16']} x={220} y={CARD.y + CARD.h + 4} text="1 logos" bg={C.ink} fg={C.card} rot={-4} fs={38} />
      <Stamp f={g} at={E.sam15} until={s['16']} x={530} y={CARD.y + CARD.h + 4} text="2 Sam" bg={C.ink} fg={C.card} rot={3} fs={38} />
      <Stamp f={g} at={E.refund15} until={s['16']} x={830} y={CARD.y + CARD.h + 4} text="3 refund" bg={C.ink} fg={C.card} rot={-3} fs={38} />
      <Stamp f={g} at={E.drafts17} until={s['18'] - 4} x={760} y={CARD.y - 10} text="0 sent" bg={C.mint} rot={5} fs={46} />
      <Stamp f={g} at={E.send17} until={s['18'] - 4} x={300} y={CARD.y + CARD.h + 4} text="you hit send" bg={C.gold} rot={-4} />

      <Cta f={g} at={s['18']} tt={platform === 'tt'} />
      <Caption f={f} q={q} />
      <Sage f={f} T={T} mouth={mouth} poses={[[0, 's-point'], [s['04'], 'sage'], [s['11'], 's-finger'], [s['15'], 's-check'], [s['17'], 'sage'], [s['18'], 's-point']]} />
      <RunTag o={1} />
    </AbsoluteFill>
  );
};

export const B1Cover: React.FC = () => <B1 platform="ig" />;
