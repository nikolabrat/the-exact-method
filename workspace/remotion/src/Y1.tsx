// Y-1 · "Why does Claude keep telling you 'You're absolutely right'?" (PLAIN → Plain Voice, section 06 p.7)
// Direct copy of @ash.ai.builds "Why does ChatGPT agree with everything?" (17.6 s, 26-27x on a 118-follower account):
// title "Sycophancy / why always yes?" + the question card on frame 0, a map with three pins (your idea, HONEST, AGREE),
// a two-round table, then a glowing path takes the shortcut to AGREE. Added (user OK): source line, the fix, a CTA.
// Facts: Anthropic, "Towards Understanding Sycophancy in Language Models" (23 Oct 2023). Our style: paper, ink, Sage corner.
import React from 'react';
import {AbsoluteFill, Audio, Easing, Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import TIG from './y1timing_ig.json';
import TTT from './y1timing_tt.json';
import MIG from './y1mouth_ig.json';
import MTT from './y1mouth_tt.json';
import EIG from './y1events_ig.json';
import {TrimBurst} from './components/remocn/trim-burst';
import {ScribbleCircle} from './components/remocn/scribble-circle';
import {InkArrow} from './components/remocn/ink-arrow';
import ETT from './y1events_tt.json';

const C = {paper: '#E9E5DA', rule: '#D7D1C3', card: '#FCFBF7', ink: '#181714', mint: '#6BE0A0', gold: '#F2B632', red: '#D9534A', muted: '#7A7468', green: '#2F7A52', line: '#DCD7CB', soft: '#F1EEE4', term: '#1C1B19', orange: '#D97757', blue: '#3B6FD8', river: '#B9CBD9'};
const OUT = Easing.bezier(0.42, 0, 0.18, 1);
const IO = Easing.bezier(0.65, 0, 0.35, 1);
const BACK = Easing.out(Easing.back(1.7));
const r = (f: number, a: number, b: number, e = OUT) => interpolate(f, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: e});
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const BAND = {top: 1016};

type W = {w: string; s: number; e: number};
type Line = {id: string; start: number; end: number; words: W[]};
type T = {lines: Line[]; end: number; total: number};
const prep = (t: T, E: any) => {
  const CH: {words: W[]; from: number}[] = [];
  t.lines.forEach((l) => {
    const segs: W[][] = [[]];
    l.words.forEach((w, i) => { segs[segs.length - 1].push(w); if (/[.,:?]"?$/.test(w.w) && i < l.words.length - 1) segs.push([]); });
    // merge a 1-word segment into its neighbour when that stays <= 3 words
    for (let i = 0; i < segs.length; i++) if (segs[i].length === 1 && segs.length > 1) {
      const j = i > 0 && segs[i - 1].length < 3 ? i - 1 : i + 1 < segs.length && segs[i + 1].length < 3 ? i + 1 : -1;
      if (j >= 0) { segs[j] = j < i ? [...segs[j], ...segs[i]] : [...segs[i], ...segs[j]]; segs.splice(i, 1); i--; }
    }
    segs.forEach((sg) => {
      const n = Math.ceil(sg.length / 3), base = Math.floor(sg.length / n), extra = sg.length % n;
      let k = 0;
      for (let c = 0; c < n; c++) { const len = base + (c < extra ? 1 : 0); const ws = sg.slice(k, k + len); k += len; CH.push({words: ws, from: ws[0].s - 1}); }
    });
  });
  CH[0].from = 0;
  return {TOTAL: t.total, CH, E};
};
const Q = {ig: prep(TIG as T, EIG), tt: prep(TTT as T, ETT)};
type QT = ReturnType<typeof prep>;
export const Y1_TOTAL = {ig: Q.ig.TOTAL, tt: Q.tt.TOTAL};

const Fonts: React.FC = () => (
  <style>{`
@font-face{font-family:Archivo;src:url(${staticFile('archivo-variable.woff2')}) format('woff2');font-weight:100 900;font-stretch:62% 125%}
@font-face{font-family:Newsreader;src:url(${staticFile('newsreader-variable.woff2')}) format('woff2');font-weight:200 800;font-style:normal italic}
@font-face{font-family:Plex;src:url(${staticFile('plex-mono-500.woff2')}) format('woff2');font-weight:500}
`}</style>
);
const Caption: React.FC<{f: number; q: QT}> = ({f, q}) => {
  let ci = 0;
  if (f < q.E.LS) q.CH.forEach((c, i) => { if (f >= c.from) ci = i; });
  const c = q.CH[ci];
  return (
    <div style={{position: 'absolute', left: 0, width: 1080, top: BAND.top + 20, height: 76, display: 'flex', justifyContent: 'center', alignItems: 'center', columnGap: 16, whiteSpace: 'nowrap'}}>
      {c.words.map((w, i) => {
        const nx = i < c.words.length - 1 ? c.words[i + 1].s : 1e9;
        const on = f < q.E.LS && f >= w.s - 1 && f < nx - 1;
        return (
          <span key={i} style={{position: 'relative', fontFamily: 'Archivo', fontWeight: 900, fontSize: 60, lineHeight: 1.12, letterSpacing: -1.5, color: C.ink, padding: '0 8px', margin: '0 -8px'}}>
            <span style={{position: 'absolute', inset: 0, borderRadius: 10, background: C.mint, opacity: on ? 1 : 0}} />
            <span style={{position: 'relative'}}>{w.w}</span>
          </span>
        );
      })}
    </div>
  );
};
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
const Pill: React.FC<{x: number; y: number; children: React.ReactNode; s?: number; o?: number; bg?: string; fg?: string; rot?: number; fs?: number}> = ({x, y, children, s = 1, o = 1, bg = C.ink, fg = C.card, rot = 0, fs = 40}) => (
  <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) rotate(${rot}deg) scale(${s})`, opacity: o, background: bg, color: fg, fontFamily: 'Archivo', fontWeight: 900, fontSize: fs, padding: '10px 26px', borderRadius: 12, whiteSpace: 'nowrap', border: `3px solid ${C.ink}`, textAlign: 'center', lineHeight: 1.1}}>{children}</div>
);
const Stamp: React.FC<{x: number; y: number; text: React.ReactNode; at: number; f: number; rot?: number; bg?: string; fg?: string; fs?: number}> = ({x, y, text, at, f, rot = -8, bg = C.green, fg = C.card, fs = 40}) => {
  if (f < at) return null;
  const p = r(f, at, at + 8, BACK);
  return <Pill x={x} y={y} s={lerp(1.8, 1, p)} o={r(f, at, at + 3)} bg={bg} fg={fg} rot={rot} fs={fs}>{text}</Pill>;
};

// ---------- the map (dotted land, river, three pins, the shortcut path) ----------
const MAP = {x: 60, y: 470, w: 960, h: 470};
const PINS = {idea: [470, 410], honest: [150, 120], agree: [820, 90]} as const;
const LAND = 'M40 70 C 160 10 330 40 470 20 C 640 0 820 10 930 60 C 960 160 940 300 900 400 C 760 460 560 450 400 460 C 240 470 90 440 40 380 C 10 260 20 160 40 70 Z';
const SHORT = 'M470 410 C 560 360 600 300 650 250 C 700 200 760 160 820 90';
const Map: React.FC<{f: number; e: any}> = ({f, e}) => {
  const draw = r(f, e.shortcut - 4, e.score + 4, IO);
  const glow = 0.5 + 0.5 * Math.sin(f / 4);
  const pulse = (t: number) => (f >= t ? Math.sin(r(f, t, t + 12) * Math.PI) : 0);
  const agreePulse = Math.max(pulse(e.score), pulse(e.agreed), pulse(e.higher));
  const pin = (k: keyof typeof PINS, label: string, col: string, s = 1) => {
    const [x, y0] = PINS[k];
    const y = y0 + Math.sin(f / 9 + x / 97) * 4;
    return (
      <g key={k} transform={`translate(${x} ${y}) scale(${s})`}>
        <circle r={16} fill={col} stroke={C.ink} strokeWidth={4} />
        <g transform="translate(0 -46)">
          <rect x={-label.length * 11 - 18} y={-24} width={label.length * 22 + 36} height={46} rx={12} fill={C.card} stroke={C.ink} strokeWidth={3} />
          <text x={0} y={9} textAnchor="middle" fontFamily="Archivo" fontWeight={900} fontSize={28} fill={C.ink}>{label}</text>
        </g>
      </g>
    );
  };
  return (
    <svg width={MAP.w} height={MAP.h} style={{position: 'absolute', left: MAP.x, top: MAP.y, overflow: 'visible'}}>
      <defs>
        <pattern id="dots" width={14} height={14} patternUnits="userSpaceOnUse"><circle cx={7} cy={7} r={2.4} fill="#BDB5A3" /></pattern>
        <clipPath id="land"><path d={LAND} /></clipPath>
      </defs>
      <path d={LAND} fill={C.soft} stroke={C.ink} strokeWidth={4} />
      <rect width={MAP.w} height={MAP.h} fill="url(#dots)" clipPath="url(#land)" />
      <path d="M20 260 C 200 300 340 220 520 250 C 700 280 820 230 960 250" fill="none" stroke={C.river} strokeWidth={26} strokeLinecap="round" clipPath="url(#land)" />
      {[[190, 340, 60], [700, 380, 46], [320, 150, 40]].map(([x, y, rr], i) => <circle key={i} cx={x} cy={y} r={rr} fill="#CFD9C4" opacity={0.8} clipPath="url(#land)" />)}
      {draw > 0 && (
        <>
          <path d={SHORT} fill="none" stroke={C.gold} strokeWidth={22} strokeLinecap="round" opacity={0.35 * glow} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - draw} />
          <path d={SHORT} fill="none" stroke={C.orange} strokeWidth={10} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - draw} />
        </>
      )}
      {pin('honest', 'HONEST', C.mint)}
      {pin('agree', 'AGREE', C.gold, 1 + agreePulse * 0.25)}
      {pin('idea', 'your idea', C.card)}
      {f >= e.score && <text x={PINS.agree[0] - 10} y={PINS.agree[1] + 70 - r(f, e.score, e.score + 20) * 30} textAnchor="middle" fontFamily="Archivo" fontWeight={900} fontSize={40} fill={C.green} opacity={1 - r(f, e.score + 14, e.score + 24)}>+1 rating</text>}
    </svg>
  );
};

// round table (in the question card's slot)
const Rounds: React.FC<{f: number; e: any}> = ({f, e}) => (
  <div style={{position: 'absolute', left: 70, width: 940, top: 300, background: C.card, border: `4px solid ${C.ink}`, borderRadius: 16, boxShadow: `10px 10px 0 ${C.ink}`, padding: '16px 26px', fontFamily: 'Archivo', fontWeight: 900, color: C.ink, transform: `scale(${r(f, e.learned - 3, e.learned + 6, BACK)})`}}>
    {[[e.learned, 'Round 1', 'plain model', '✓', '→ honest', C.green], [e.higher, 'Round 2', 'after people rated it', '✕', '→ agree', C.red]].map(([at, a, b, ic, c, col]: any, i) => (
      <div key={i} style={{display: 'flex', alignItems: 'center', gap: 18, fontSize: 32, marginTop: i ? 10 : 0, opacity: r(f, at, at + 4), transform: `translateX(${(1 - r(f, at, at + 8, BACK)) * 30}px)`}}>
        <span style={{width: 160, whiteSpace: 'nowrap'}}>{a}</span><span style={{flex: 1, color: C.muted, fontWeight: 700}}>{b}</span>
        <span style={{color: col}}>{ic}</span><span style={{width: 170, color: col}}>{c}</span>
      </div>
    ))}
  </div>
);

// the fix: settings box + before/after reply
const LINE = 'Do not open by agreeing with me or praising the question.';
const Fix: React.FC<{f: number; e: any}> = ({f, e}) => {
  const a = e.oneline - 2, b = e.every - 4;
  const n = Math.max(0, Math.min(LINE.length, Math.round(r(f, a, b, (x) => x) * LINE.length)));
  const after = r(f, e.every, e.every + 10, IO);
  return (
    <>
      <div style={{position: 'absolute', left: 70, width: 940, top: 330, background: C.card, border: `4px solid ${C.ink}`, borderRadius: 16, boxShadow: `10px 10px 0 ${C.ink}`, padding: '20px 28px', fontFamily: 'Archivo', color: C.ink, transform: `scale(${r(f, e.s['05'] - 3, e.s['05'] + 6, BACK)})`}}>
        <div style={{fontSize: 26, fontWeight: 800, color: C.muted}}>SETTINGS · INSTRUCTIONS FOR CLAUDE</div>
        <div style={{marginTop: 12, minHeight: 104, borderRadius: 12, border: `3px solid ${n === LINE.length ? C.green : C.line}`, background: C.soft, padding: '12px 16px', fontFamily: 'Plex', fontSize: 31, lineHeight: 1.35}}>
          {LINE.slice(0, n)}{n < LINE.length && f >= a && <span style={{opacity: Math.floor(f / 8) % 2}}>█</span>}
        </div>
      </div>
      {f >= e.retrain - 2 && (
        <div style={{position: 'absolute', left: 70, width: 940, top: 620, fontFamily: 'Archivo', fontWeight: 800, color: C.ink, opacity: r(f, e.retrain - 2, e.retrain + 4), transform: `translateY(${(1 - r(f, e.retrain - 2, e.retrain + 8, BACK)) * 30}px)`}}>
          <div style={{position: 'relative', height: 220}}>
            <div style={{position: 'absolute', left: 0, right: 220, top: 0, borderRadius: 18, border: `3px solid ${C.ink}`, background: C.soft, padding: '16px 22px', fontSize: 40, opacity: 1 - after * 0.6}}>
              <span style={{color: C.red, textDecoration: after > 0.3 ? 'line-through' : 'none'}}>You're absolutely right!</span> Here's…
            </div>
            <div style={{position: 'absolute', left: 120, right: 0, top: 120, borderRadius: 18, border: `3px solid ${C.ink}`, background: C.card, padding: '16px 22px', fontSize: 40, transform: `translateY(${(1 - after) * 40}px)`, opacity: after}}>
              The answer first. No opener.
            </div>
          </div>
        </div>
      )}
      <Stamp x={860} y={340} text="every chat" at={e.every + 8} f={f} rot={7} fs={36} />
    </>
  );
};

const Cta: React.FC<{f: number; e: any; platform: 'ig' | 'tt'}> = ({f, e, platform}) => {
  const big = r(f, e.cmt - 2, e.cmt + 9, BACK);
  const n = Math.max(0, Math.min(5, Math.floor((f - e.kw) / 2) + 1));
  return (
    <div style={{position: 'absolute', left: 0, width: 1080, top: 400, textAlign: 'center', transform: `scale(${big})`}}>
      <div style={{fontFamily: 'Archivo', fontWeight: 900, fontStyle: 'italic', fontSize: 150, letterSpacing: -5, color: C.ink, lineHeight: 1}}>{platform === 'ig' ? 'comment' : 'DM me'}</div>
      <div style={{display: 'inline-block', marginTop: 16, background: C.mint, border: `4px solid ${C.ink}`, borderRadius: 16, padding: '6px 34px', fontFamily: 'Archivo', fontWeight: 900, fontSize: 88, color: C.ink, minWidth: 300}}>{f >= e.kw ? 'PLAIN'.slice(0, n) : ' '}</div>
      <div style={{marginTop: 22, fontFamily: 'Archivo', fontWeight: 800, fontSize: 34, color: C.muted}}>the line + the full instructions · free</div>
    </div>
  );
};

const Title: React.FC<{f: number; e: any}> = ({f, e}) => {
  const hit = f >= e.syc ? Math.sin(r(f, e.syc, e.syc + 12) * Math.PI) : 0;
  return (
    <div style={{position: 'absolute', left: 0, width: 1080, top: 70, textAlign: 'center'}}>
      <div style={{fontFamily: 'Archivo', fontWeight: 800, fontSize: 28, letterSpacing: 4, color: C.muted}}>● AI BASICS</div>
      <div style={{fontFamily: 'Newsreader', fontStyle: 'italic', fontWeight: 800, fontSize: 118, letterSpacing: -3, color: C.ink, lineHeight: 1.02, transform: `scale(${1 + hit * 0.1})`}}>Sycophancy</div>
      <div style={{fontFamily: 'Archivo', fontWeight: 900, fontSize: 38, letterSpacing: 3, color: C.red}}>WHY ALWAYS “YES”?</div>
    </div>
  );
};
const Question: React.FC<{f: number; e: any}> = ({f, e}) => (
  <div style={{position: 'absolute', left: 70, width: 940, top: 300, background: C.card, border: `4px solid ${C.ink}`, borderRadius: 16, boxShadow: `10px 10px 0 ${C.ink}`, padding: '16px 22px', textAlign: 'center', fontFamily: 'Archivo', fontWeight: 900, fontSize: 52, lineHeight: 1.15, color: C.ink}}>
    Why does Claude keep saying<br /><span style={{color: C.red, background: f >= e.absol ? 'rgba(217,83,74,0.12)' : 'transparent', borderRadius: 8, padding: '0 8px'}}>“You're absolutely right”?</span>
  </div>
);

// Claude keeps saying it: three "You're absolutely right!" bubbles pop over the map on "keep / telling / absolutely"
const BUBS: [number, number, number, string][] = [[340, 700, -6, 'why'], [740, 650, 5, 'claude'], [720, 820, 4, 'telling'], [380, 905, -3, 'absol']];
const Bubbles: React.FC<{f: number; e: any}> = ({f, e}) => {
  const out = r(f, e.learned - 5, e.learned + 3, IO);
  if (out >= 1) return null;
  return (
    <>
      {BUBS.map(([x, y, rot, k], i) => {
        const at = e[k] - 1;
        if (f < at) return null;
        const p = r(f, at, at + 9, BACK);
        const dx = (i % 2 ? 1 : -1) * out * 700;
        return (
          <div key={i} style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) translate(${dx}px, ${-out * 60}px) rotate(${rot + out * (i % 2 ? 14 : -14)}deg) scale(${lerp(0.3, 1, p)})`, opacity: r(f, at, at + 3) * (1 - out), display: 'flex', alignItems: 'center', gap: 12, background: C.card, border: `4px solid ${C.ink}`, borderRadius: 22, boxShadow: `6px 6px 0 ${C.ink}`, padding: '12px 22px 12px 14px', whiteSpace: 'nowrap'}}>
            <div style={{width: 42, height: 42, borderRadius: 21, background: C.orange, border: `3px solid ${C.ink}`, color: C.card, fontFamily: 'Archivo', fontWeight: 900, fontSize: 26, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>✳</div>
            <span style={{fontFamily: 'Archivo', fontWeight: 900, fontSize: 34, color: C.ink}}>You're absolutely right!</span>
          </div>
        );
      })}
    </>
  );
};
const Burst: React.FC<{at: number; x: number; y: number; color?: string; reach?: number}> = ({at, x, y, color = C.ink, reach = 120}) => (
  <TrimBurst x={x / 1080} y={y / 1920} delay={at} count={10} innerRadius={reach * 0.7} reach={reach * 0.6} strokeLength={reach * 0.3} weight={7} color={color} jitter={0.4} seed={Math.round(x + y)} />
);

export const Y1: React.FC<{platform: 'ig' | 'tt'; scan?: boolean; cover?: boolean}> = ({platform, scan = false}) => {
  const f = useCurrentFrame();
  const q = Q[platform];
  const M = (platform === 'ig' ? MIG : MTT) as number[];
  const T = q.TOTAL, e = q.E, s = e.s, LS = e.LS;
  const out = (a: number, b: number) => (f >= a - 1 && f < b + 4 ? 1 - r(f, b - 1, b + 4) : 0);
  const fix = s['05'] - 3, cta = s['06'] - 3;
  const poses: [number, Pose][] = [[0, 's-think'], [s['02'] - 2, 's-check'], [s['04'] - 2, 's-finger'], [s['05'] - 2, 'sage'], [s['06'] - 2, 's-finger'], [LS, 's-think']];
  const mapO = out(0, fix), qO = out(0, e.learned - 3), rO = f >= e.learned - 3 ? out(e.learned - 3, fix) : 0;
  // camera: slow push inside each scene, punch on each scene change, short shake on hits (scene 0 starts at 1 so frame 0 = last frame)
  const cuts = [e.learned - 3, fix, cta];
  let cam = 1 + 0.07 * r(f, 0, e.learned - 3, OUT);
  cuts.forEach((c, i) => { if (f >= c) { const nx = i < cuts.length - 1 ? cuts[i + 1] : LS; cam = lerp(1.07, 1, r(f, c, c + 10)) + 0.03 * r(f, c + 10, nx, (x) => x); } });
  if (f >= LS) cam = lerp(cam, 1, r(f, LS, T - 1, IO));
  const shake = [e.score, e.five, e.cmt].reduce((a, t) => (f >= t && f < t + 9 ? a + (1 - (f - t) / 9) * 9 : a), 0);
  const sx = shake * Math.sin(f * 2.3), sy = shake * Math.cos(f * 3.1);
  return (
    <AbsoluteFill style={{background: C.paper, backgroundImage: scan ? undefined : `radial-gradient(${C.rule} 2.2px, transparent 2.6px)`, backgroundSize: '40px 40px', overflow: 'hidden'}}>
      <Fonts />
      {!scan && <Audio src={staticFile(`y1v/mix_${platform}.wav`)} />}
      <Title f={f} e={e} />
      <AbsoluteFill style={{transformOrigin: '540px 640px', transform: `translate(${sx}px, ${sy}px) scale(${cam})`}}>
        {qO > 0 && <div style={{opacity: qO}}><Question f={f} e={e} /></div>}
        {f >= e.absol - 2 && f < e.learned + 2 && <div style={{position: 'absolute', left: 160, top: 360, opacity: 1 - r(f, e.learned - 5, e.learned)}}><ScribbleCircle width={760} height={86} color={C.red} strokeWidth={9} delay={e.absol - 2} durationSteps={5} seed="yes" /></div>}
        {rO > 0 && <div style={{opacity: rO}}><Rounds f={f} e={e} /></div>}
        {mapO > 0 && <div style={{opacity: mapO, transform: `translateY(${(1 - mapO) * 20}px)`}}><Map f={f} e={e} /></div>}
        <Bubbles f={f} e={e} />
        {f >= e.rated && f < e.shortcut + 2 && <div style={{opacity: 1 - r(f, e.shortcut - 3, e.shortcut + 2)}}><Stamp x={540} y={640} text={<>★★★★★<br /><span style={{fontSize: 26}}>people rate the answers</span></>} at={e.rated} f={f} rot={-4} bg={C.gold} fg={C.ink} fs={44} /></div>}
        {f >= e.agreed && f < e.shortcut + 2 && <div style={{position: 'absolute', left: 0, top: 0, opacity: 1 - r(f, e.shortcut - 3, e.shortcut + 2)}}><InkArrow from={{x: 700, y: 640}} to={{x: 858, y: 585}} curvature={0.4} color={C.ink} strokeWidth={9} delay={e.agreed} drawDur={8} headSize={26} seed="agree" /></div>}
        {f >= e.anth && f < fix + 4 && <div style={{opacity: 1 - r(f, fix - 1, fix + 4)}}>
          <Stamp x={250} y={760} text={<>Anthropic research<br /><span style={{fontSize: 24}}>23 Oct 2023</span></>} at={e.anth} f={f} rot={-5} bg={C.card} fg={C.ink} fs={32} />
          <Stamp x={790} y={720} text="5 AI assistants" at={e.five} f={f} rot={6} bg={C.red} fs={40} />
        </div>}
        {f >= fix - 1 && f < cta + 4 && <div style={{opacity: 1 - r(f, cta - 1, cta + 4)}}><Fix f={f} e={e} /></div>}
        {f >= cta && f < LS + 2 && <div style={{opacity: 1 - r(f, LS - 2, LS + 2)}}><Cta f={f} e={e} platform={platform} /></div>}
        {f < e.learned && <><Burst at={e.why - 1} x={340} y={700} reach={70} /><Burst at={e.claude - 1} x={740} y={650} reach={70} /><Burst at={e.telling - 1} x={720} y={820} reach={70} /><Burst at={e.absol - 1} x={380} y={905} color={C.red} reach={70} /></>}
        {f < fix && <><Burst at={e.score} x={880} y={560} color={C.gold} reach={90} /><Burst at={e.five} x={790} y={720} color={C.red} reach={100} /></>}
        {f >= e.retrain + 4 && f < e.every + 2 && <div style={{position: 'absolute', left: 50, top: 606, opacity: 1 - r(f, e.every - 4, e.every + 2)}}><ScribbleCircle width={760} height={104} color={C.red} strokeWidth={8} delay={e.retrain + 4} durationSteps={5} seed="opener" /></div>}
        {f >= fix && f < cta && <Burst at={e.every} x={600} y={790} color={C.green} reach={150} />}
        {f >= cta && <Burst at={e.kw + 8} x={540} y={612} color={C.ink} reach={230} />}
      </AbsoluteFill>
      {f >= LS && <div style={{position: 'absolute', inset: 0, opacity: r(f, LS, T - 1, IO)}}><Question f={0} e={e} /><Map f={0} e={e} /></div>}
      {!scan && <Sage f={f} poses={poses} mouth={M} T={T} />}
      {!scan && <Caption f={f} q={q} />}
    </AbsoluteFill>
  );
};
export const Y1Cover: React.FC = () => <Y1 platform="ig" cover />;
