// I-1 · "Do not open Claude again until you install these 4 things" (INSTALL → The 4 Installs)
// Direct copy of @aiconstantly "Install these four MCPs" (74 s, 3 outliers in a row): headline + terminal bar on frame 0,
// then ONE centred white card with a hard shadow per beat (real GitHub/product screenshots, small UI demos), a small
// badge perched on the card, caption at the bottom, the terminal bar comes back for the CTA, "comment" in heavy italic.
// Our style: paper, ink, mint/red, Archivo + Newsreader, Sage in the corner. Facts: workspace/reels/i1/facts.md (10 Dec).
import React from 'react';
import {AbsoluteFill, Audio, Easing, Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import TIG from './i1timing_ig.json';
import TTT from './i1timing_tt.json';
import MIG from './i1mouth_ig.json';
import MTT from './i1mouth_tt.json';
import EIG from './i1events_ig.json';
import ETT from './i1events_tt.json';

const C = {paper: '#E9E5DA', rule: '#D7D1C3', card: '#FCFBF7', ink: '#181714', mint: '#6BE0A0', gold: '#F2B632', red: '#D9534A', muted: '#7A7468', green: '#2F7A52', line: '#DCD7CB', soft: '#F1EEE4', term: '#1C1B19', orange: '#D97757', blue: '#3B6FD8'};
const OUT = Easing.bezier(0.42, 0, 0.18, 1);
const IO = Easing.bezier(0.65, 0, 0.35, 1);
const BACK = Easing.out(Easing.back(1.7));
const r = (f: number, a: number, b: number, e = OUT) => interpolate(f, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: e});
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const BAND = {top: 1016, bottom: 1126};

type W = {w: string; s: number; e: number};
type Line = {id: string; start: number; end: number; words: W[]};
type T = {lines: Line[]; end: number; total: number};
const prep = (t: T, E: any) => {
  const CH: {words: W[]; from: number}[] = [];
  t.lines.forEach((l) => {
    let cur: W[] = [];
    l.words.forEach((w, i) => {
      cur.push(w);
      if (cur.length === 3 || /[.,:?]$/.test(w.w) || i === l.words.length - 1) { CH.push({words: cur, from: cur[0].s - 1}); cur = []; }
    });
  });
  CH[0].from = 0;
  return {TOTAL: t.total, CH, E, lines: t.lines};
};
const Q = {ig: prep(TIG as T, EIG), tt: prep(TTT as T, ETT)};
type QT = ReturnType<typeof prep>;
export const I1_TOTAL = {ig: Q.ig.TOTAL, tt: Q.tt.TOTAL};

const Fonts: React.FC = () => (
  <style>{`
@font-face{font-family:Archivo;src:url(${staticFile('archivo-variable.woff2')}) format('woff2');font-weight:100 900;font-stretch:62% 125%}
@font-face{font-family:Newsreader;src:url(${staticFile('newsreader-variable.woff2')}) format('woff2');font-weight:200 800;font-style:normal italic}
@font-face{font-family:Plex;src:url(${staticFile('plex-mono-500.woff2')}) format('woff2');font-weight:500}
`}</style>
);

// ---------- captions ----------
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
          <span key={i} style={{position: 'relative', fontFamily: 'Archivo', fontWeight: 900, fontSize: 62, lineHeight: 1.12, letterSpacing: -1.5, color: C.ink, padding: '0 8px', margin: '0 -8px'}}>
            <span style={{position: 'absolute', inset: 0, borderRadius: 10, background: C.mint, opacity: on ? 1 : 0}} />
            <span style={{position: 'relative'}}>{w.w}</span>
          </span>
        );
      })}
    </div>
  );
};

// ---------- chip ----------
const Chip: React.FC<{f: number; ev: [number, string, string][]}> = ({f, ev}) => {
  let i = 0;
  ev.forEach(([t], k) => { if (f >= t) i = k; });
  const [t, label, col] = ev[i];
  const p = i === 0 ? 1 : r(f, t, t + 7, IO);
  const prev = i > 0 ? ev[i - 1] : ev[0];
  const pop = i > 0 ? Math.sin(r(f, t, t + 10) * Math.PI) : 0;
  const txt: React.CSSProperties = {gridArea: '1 / 1', fontFamily: 'Archivo', fontWeight: 900, fontSize: 32, letterSpacing: 1.2, color: C.card, whiteSpace: 'nowrap', lineHeight: '56px'};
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

// ---------- Sage in the corner (L-2 system) ----------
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

// ---------- small props ----------
const Pill: React.FC<{x: number; y: number; children: React.ReactNode; s?: number; o?: number; bg?: string; fg?: string; rot?: number; fs?: number}> = ({x, y, children, s = 1, o = 1, bg = C.ink, fg = C.card, rot = 0, fs = 40}) => (
  <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) rotate(${rot}deg) scale(${s})`, opacity: o, background: bg, color: fg, fontFamily: 'Archivo', fontWeight: 900, fontSize: fs, padding: '10px 26px', borderRadius: 12, whiteSpace: 'nowrap', border: `3px solid ${C.ink}`, textAlign: 'center', lineHeight: 1.1}}>{children}</div>
);
const Stamp: React.FC<{x: number; y: number; text: React.ReactNode; at: number; f: number; rot?: number; bg?: string; fg?: string; fs?: number}> = ({x, y, text, at, f, rot = -8, bg = C.green, fg = C.card, fs = 40}) => {
  if (f < at) return null;
  const p = r(f, at, at + 8, BACK);
  return <Pill x={x} y={y} s={lerp(1.8, 1, p)} o={r(f, at, at + 3)} bg={bg} fg={fg} rot={rot} fs={fs}>{text}</Pill>;
};
const Badge: React.FC<{x: number; y: number; d: number; s?: number; spin?: number}> = ({x, y, d, s = 1, spin = 0}) => (
  <div style={{position: 'absolute', left: x - d / 2, top: y - d / 2, width: d, height: d, borderRadius: 99, background: C.orange, border: `4px solid ${C.ink}`, transform: `scale(${s})`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
    <span style={{fontSize: d * 0.62, color: C.card, lineHeight: 1, transform: `rotate(${spin}deg)`, fontFamily: 'Archivo'}}>{'✻'}</span>
  </div>
);

// The white card with a hard shadow: pops in at `at`, a badge perches on its top edge
const CardIn: React.FC<{f: number; at: number; w: number; h: number; y?: number; x?: number; children: React.ReactNode; badge?: boolean; pad?: number}> = ({f, at, w, h, y = 430, x = 540, children, badge = true, pad = 0}) => {
  const p = r(f, at - 1, at + 9, BACK);
  const bob = Math.sin((f - at) / 6) * 3;
  return (
    <>
      <div style={{position: 'absolute', left: x - w / 2, top: y, width: w, height: h, background: C.card, border: `4px solid ${C.ink}`, borderRadius: 14, boxShadow: `12px 12px 0 ${C.ink}`, overflow: 'hidden', transform: `scale(${lerp(0.86, 1, p)})`, opacity: r(f, at - 1, at + 3), padding: pad, boxSizing: 'border-box'}}>{children}</div>
      {badge && <Badge x={x + w / 2 - 70} y={y - 6 + bob} d={64} s={r(f, at + 3, at + 11, BACK)} spin={(f - at) * 1.5} />}
    </>
  );
};
const Repo: React.FC<{owner: string; name: string; img: string; imgH: number}> = ({owner, name, img, imgH}) => (
  <div style={{padding: '22px 30px'}}>
    <div style={{display: 'flex', alignItems: 'center', gap: 10, fontFamily: 'Archivo', fontSize: 30, color: C.ink, whiteSpace: 'nowrap'}}>
      <svg width={36} height={36} viewBox="0 0 16 16"><path fill={C.ink} d="M2 2.5A2.5 2.5 0 0 1 4.5 0h8.75a.75.75 0 0 1 .75.75v12.5a.75.75 0 0 1-.75.75h-2.5a.75.75 0 0 1 0-1.5h1.75v-2h-8a1 1 0 0 0-.71 1.71.75.75 0 0 1-1.06 1.06A2.5 2.5 0 0 1 2 11.5Zm10.5-1h-8a1 1 0 0 0-1 1v6.71A2.5 2.5 0 0 1 4.5 9h8Z" /></svg>
      <span style={{fontWeight: 500, color: '#0969DA'}}>{owner} /</span><span style={{fontWeight: 900, color: '#0969DA'}}>{name}</span>
      <span style={{fontSize: 22, border: `2px solid ${C.line}`, borderRadius: 99, padding: '2px 12px', color: C.muted, fontWeight: 600}}>Public</span>
    </div>
    <Img src={staticFile(img)} style={{display: 'block', marginTop: 14, width: 570}} />
  </div>
);

// ---------- scenes ----------
type SP = {f: number; q: QT; platform: 'ig' | 'tt'};

// terminal bar with blinking cursor (frame 0 and the CTA)
const Terminal: React.FC<{f: number; y: number; text?: string}> = ({f, y, text = ''}) => (
  <div style={{position: 'absolute', left: 80, width: 920, top: y, height: 150, background: C.term, border: `4px solid ${C.ink}`, borderRadius: 14, boxShadow: `12px 12px 0 rgba(24,23,20,0.25)`, display: 'flex', alignItems: 'center', padding: '0 34px', fontFamily: 'Plex', fontSize: 44, color: C.card}}>
    <span style={{color: C.mint, marginRight: 18}}>{'>'}</span>{text}
    <span style={{display: 'inline-block', width: 22, height: 52, background: C.card, marginLeft: 6, opacity: Math.floor(f / 9) % 2 ? 1 : 0.15}} />
  </div>
);
const Hook: React.FC<{f: number; e?: any}> = ({f, e}) => {
  // "Do not open Claude": the cursor starts typing `claude`, gets stopped; "these four things": 4 empty slots
  const tk = e ? Math.max(0, Math.min(6, Math.floor((f - e.claude01 + 4) / 2))) : 0;
  const stop = e && f >= e.claude01 + 14;
  return (
  <>
    <div style={{position: 'absolute', left: 0, top: 220, width: 1080, textAlign: 'center', color: C.ink}}>
      <div style={{fontFamily: 'Archivo', fontWeight: 900, fontSize: 84, letterSpacing: -2.6, lineHeight: 1.02}}>Don't open Claude</div>
      <div style={{fontFamily: 'Archivo', fontWeight: 900, fontSize: 84, letterSpacing: -2.6, lineHeight: 1.02}}>until you install</div>
      <div style={{fontFamily: 'Newsreader', fontStyle: 'italic', fontWeight: 700, fontSize: 132, letterSpacing: -2, lineHeight: 1.02, color: C.red}}>these 4</div>
    </div>
    <Terminal f={f} y={660} text={'claude'.slice(0, tk)} />
    {stop && <Stamp x={760} y={735} text="STOP" at={e.claude01 + 14} f={f} rot={-9} bg={C.red} fs={56} />}
    <Badge x={890} y={650 + Math.sin(f / 6) * 3} d={70} spin={f * 1.2} />
    {e && [0, 1, 2, 3].map((i) => {
      const at = e.four01 - 2 + i * 3;
      return f >= at && <div key={i} style={{position: 'absolute', left: 80 + i * 236, top: 860, width: 212, height: 120, border: `4px dashed ${C.ink}`, borderRadius: 14, background: 'rgba(252,251,247,0.6)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Newsreader', fontStyle: 'italic', fontWeight: 800, fontSize: 64, color: C.ink, transform: `scale(${r(f, at, at + 8, BACK)})`}}>{i + 1}</div>;
    })}
  </>
  );
};
const S01b: React.FC<SP> = ({f, q}) => {
  const e = q.E;
  const fill = r(f, e.fraction - 2, e.fraction + 14, IO);
  return (
    <CardIn f={f} at={e.without} w={760} h={480}>
      <div style={{padding: '30px 38px', fontFamily: 'Archivo', fontWeight: 900, color: C.ink}}>
        <div style={{fontSize: 40}}>Claude, out of the box</div>
        <div style={{fontSize: 28, color: C.muted, marginTop: 8, fontWeight: 600}}>what it can reach</div>
        {['Your apps', 'Your browser', 'New skills', 'Shorter answers'].map((t, i) => (
          <div key={t} style={{marginTop: 22, display: 'flex', alignItems: 'center', gap: 18, fontSize: 34, opacity: r(f, e.without + 4 + i * 3, e.without + 8 + i * 3)}}>
            <span style={{width: 44, height: 44, borderRadius: 99, border: `4px solid ${C.ink}`, background: C.soft, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 26, color: C.red}}>{'✕'}</span>{t}
          </div>
        ))}
      </div>
      {f >= e.fraction && <div style={{position: 'absolute', right: 34, top: 34, width: 120, height: 120, borderRadius: 99, background: `conic-gradient(${C.red} ${fill * 72}deg, ${C.line} 0)`, border: `4px solid ${C.ink}`}} />}
    </CardIn>
  );
};
const Apps = ['Gmail', 'Instagram', 'Gumroad', 'Slack', 'Notion', 'GitHub', 'Sheets', 'Drive', 'Calendar', 'Stripe', 'Linear', 'HubSpot'];
const S03: React.FC<SP> = ({f, q}) => {
  const e = q.E;
  const hi = [e.gmail, e.insta, e.gum];
  const mag = r(f, e.gmail - 3, e.gum + 6, IO);
  const mx = lerp(220, 640, mag), my = lerp(520, 620, Math.sin(mag * Math.PI));
  return (
    <>
      <CardIn f={f} at={e.thousand - 2} w={860} h={520}>
        <div style={{display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 18, padding: 30}}>
          {Apps.map((a, i) => {
            const on = i < 3 && f >= hi[i];
            return (
              <div key={a} style={{height: 92, borderRadius: 12, border: `3px solid ${C.ink}`, background: on ? C.mint : C.soft, display: 'flex', alignItems: 'center', gap: 12, padding: '0 18px', fontFamily: 'Archivo', fontWeight: 900, fontSize: 32, color: C.ink, transform: `scale(${r(f, e.thousand + i, e.thousand + i + 6, BACK) + (on ? Math.sin(r(f, hi[i], hi[i] + 8) * Math.PI) * 0.08 : 0)})`}}>
                <span style={{width: 18, height: 18, borderRadius: 4, background: [C.red, C.orange, C.gold, C.blue, C.ink, C.green][i % 6]}} />{a}
              </div>
            );
          })}
        </div>
        <div style={{position: 'absolute', left: 0, right: 0, bottom: 16, textAlign: 'center', fontFamily: 'Archivo', fontWeight: 900, fontSize: 30, color: C.muted, opacity: r(f, e.thousand + 12, e.thousand + 16)}}>+ over 1,000 more</div>
      </CardIn>
      {f >= e.gmail - 3 && <div style={{position: 'absolute', left: mx, top: my, width: 110, height: 110, borderRadius: 99, border: `8px solid ${C.ink}`, background: 'rgba(255,255,255,0.25)'}}><div style={{position: 'absolute', left: 92, top: 92, width: 60, height: 16, background: C.ink, borderRadius: 8, transform: 'rotate(45deg)', transformOrigin: '0 50%'}} /></div>}
      <Stamp x={800} y={940} text="free plan" at={e.free3} f={f} rot={-7} fs={40} />
    </>
  );
};
const S04: React.FC<SP> = ({f, q}) => {
  const e = q.E;
  return (
    <CardIn f={f} at={e.s['04'] - 1} w={820} h={500}>
      <div style={{padding: '28px 34px', fontFamily: 'Archivo', fontWeight: 900, color: C.ink}}>
        <div style={{fontSize: 28, color: C.muted, fontWeight: 700}}>Claude, via Composio</div>
        <div style={{marginTop: 20, borderRadius: 12, border: `3px solid ${C.ink}`, padding: '16px 20px', opacity: r(f, e.emails - 2, e.emails + 3), transform: `translateY(${(1 - r(f, e.emails - 2, e.emails + 8, BACK)) * 30}px)`}}>
          <div style={{fontSize: 24, color: C.muted, fontWeight: 700}}>GMAIL · SEND</div>
          <div style={{fontSize: 34, marginTop: 6, display: 'flex', justifyContent: 'space-between'}}>After The Limit Fix…<span style={{color: C.green}}>{f >= e.emails + 8 ? 'Sent ✓' : '…'}</span></div>
        </div>
        <div style={{marginTop: 18, borderRadius: 12, border: `3px solid ${C.ink}`, padding: '16px 20px', opacity: r(f, e.stats - 2, e.stats + 3), transform: `translateY(${(1 - r(f, e.stats - 2, e.stats + 8, BACK)) * 30}px)`}}>
          <div style={{fontSize: 24, color: C.muted, fontWeight: 700}}>INSTAGRAM · REEL INSIGHTS</div>
          <div style={{fontSize: 34, marginTop: 6, display: 'flex', gap: 30}}><span>2,442 views</span><span>49 saves</span><span>41.5% skip</span></div>
        </div>
      </div>
      <Stamp x={560} y={460} text="0 apps opened" at={e.single} f={f} rot={-5} bg={C.ink} fs={34} />
    </CardIn>
  );
};
const S06: React.FC<SP> = ({f, q}) => {
  const e = q.E;
  const typed = 'Nikola'.slice(0, Math.max(0, Math.min(6, Math.floor((f - e.types) / 2) + 1)));
  const filled = f >= e.forms;
  const cx = lerp(620, 520, r(f, e.clicks - 6, e.clicks, IO)), cy = lerp(700, 640, r(f, e.clicks - 6, e.clicks, IO));
  return (
    <CardIn f={f} at={e.s['06'] - 1} w={820} h={520}>
      <div style={{height: 52, background: C.soft, borderBottom: `3px solid ${C.ink}`, display: 'flex', alignItems: 'center', gap: 10, padding: '0 16px'}}>
        {[C.red, C.gold, C.mint].map((c) => <span key={c} style={{width: 16, height: 16, borderRadius: 99, background: c}} />)}
        <span style={{marginLeft: 14, flex: 1, height: 30, borderRadius: 99, background: C.card, border: `2px solid ${C.line}`, fontFamily: 'Plex', fontSize: 20, display: 'flex', alignItems: 'center', padding: '0 14px', color: C.muted}}>signup-form.com</span>
        <span style={{fontFamily: 'Archivo', fontWeight: 900, fontSize: 20, background: C.orange, color: C.card, borderRadius: 8, padding: '3px 10px', opacity: r(f, e.reads, e.reads + 4)}}>Claude reading…</span>
      </div>
      <div style={{padding: '24px 40px', fontFamily: 'Archivo', fontWeight: 800, color: C.ink}}>
        {[['Name', typed], ['Email', filled ? 'hello@site.com' : ''], ['Plan', filled ? 'Monthly' : '']].map(([k, v], i) => (
          <div key={k} style={{marginTop: i ? 16 : 0}}>
            <div style={{fontSize: 24, color: C.muted}}>{k}</div>
            <div style={{height: 60, borderRadius: 10, border: `3px solid ${(i === 0 && f >= e.types) || (i > 0 && filled) ? C.green : C.line}`, background: C.soft, display: 'flex', alignItems: 'center', padding: '0 16px', fontSize: 32}}>{v}</div>
          </div>
        ))}
      </div>
      {f >= e.clicks - 6 && (
        <svg width={60} height={70} style={{position: 'absolute', left: cx - 190, top: cy - 430, transform: `scale(${f >= e.clicks && f < e.clicks + 4 ? 0.85 : 1})`}}><path d="M4 4 L4 56 L18 44 L28 66 L38 61 L28 40 L46 40 Z" fill={C.card} stroke={C.ink} strokeWidth={4} strokeLinejoin="round" /></svg>
      )}
    </CardIn>
  );
};
const S07: React.FC<SP> = ({f, q}) => {
  const e = q.E;
  const dlg = r(f, e.asks - 2, e.asks + 8, BACK);
  const allow = f >= e.sensitive + 6;
  return (
    <>
      <CardIn f={f} at={e.s['07'] - 1} w={820} h={420} y={470}>
        <div style={{position: 'absolute', inset: 0, background: `repeating-linear-gradient(0deg, ${C.soft} 0 40px, ${C.card} 40px 80px)`, opacity: 0.6}} />
      </CardIn>
      <Stamp x={300} y={470} text="paid plans" at={e.paid} f={f} rot={-6} bg={C.gold} fg={C.ink} fs={36} />
      {f >= e.asks - 2 && (
        <div style={{position: 'absolute', left: 540 - 300, top: 560, width: 600, transform: `scale(${dlg})`, background: C.card, border: `4px solid ${C.ink}`, borderRadius: 18, boxShadow: `10px 10px 0 ${C.ink}`, padding: '26px 30px', fontFamily: 'Archivo', fontWeight: 900, color: C.ink}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 14, fontSize: 30}}><Badge x={22} y={22} d={44} /><span style={{marginLeft: 50}}>Claude wants to</span></div>
          <div style={{fontSize: 40, marginTop: 12}}>Submit this form?</div>
          <div style={{display: 'flex', gap: 16, marginTop: 22}}>
            <div style={{flex: 1, height: 64, borderRadius: 12, border: `3px solid ${C.ink}`, background: allow ? C.mint : C.card, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 32, transform: `scale(${allow ? 1 + Math.sin(r(f, e.sensitive + 6, e.sensitive + 14) * Math.PI) * 0.08 : 1})`}}>Allow</div>
            <div style={{flex: 1, height: 64, borderRadius: 12, border: `3px solid ${C.ink}`, background: C.soft, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 32}}>Deny</div>
          </div>
        </div>
      )}
    </>
  );
};
const S08: React.FC<SP> = ({f, q}) => {
  const e = q.E, t = e.s['08'];
  return (
    <>
      <CardIn f={f} at={t - 1} w={620} h={460} y={450}>
        <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Newsreader', fontStyle: 'italic', fontWeight: 800, fontSize: 300, color: C.ink, transform: `scale(${r(f, t + 2, t + 12, BACK)})`}}>3</div>
      </CardIn>
      <Stamp x={540} y={900} text={<>finds you more</>} at={e.more} f={f} rot={-4} bg={C.orange} fs={42} />
    </>
  );
};
const CMD = 'npx skills find "make reels"';
// real output of `npx skills find "make reels"`, 10 Dec 2026
const RES = ['short-form-video · 10K installs', 'ad-creative-video · 3.6K installs', 'insta-audit · 3K installs'];
const S09b: React.FC<SP> = ({f, q}) => {
  const e = q.E;
  const n = Math.max(0, Math.min(CMD.length, Math.round(r(f, e.tell, e.tell + 26, (x) => x) * CMD.length)));
  return (
    <CardIn f={f} at={e.tell - 2} w={860} h={500} badge={false}>
      <div style={{position: 'absolute', inset: 0, background: C.term, padding: '28px 32px', fontFamily: 'Plex', fontSize: 30, color: C.card, lineHeight: 1.5}}>
        <div><span style={{color: C.mint}}>{'> '}</span>{CMD.slice(0, n)}{n < CMD.length && <span style={{opacity: Math.floor(f / 8) % 2}}>█</span>}</div>
        {RES.map((s, i) => f >= e.already + i * 3 && <div key={s} style={{color: '#CFC9BC', opacity: r(f, e.already + i * 3, e.already + i * 3 + 4)}}>  {i === 0 ? '★' : '·'} {s}</div>)}
        {f >= e.installs && <div style={{marginTop: 12}}>Install short-form-video? <span style={{color: C.gold}}>{f >= e.yes ? 'y' : ''}</span></div>}
        {f >= e.yes + 4 && <div style={{color: C.mint, opacity: r(f, e.yes + 4, e.yes + 8)}}>✓ installed</div>}
      </div>
    </CardIn>
  );
};
const NINE = ['replica', 'skool-money-model-strategist', 'find-first-customers', 'trend-discovery', 'trend-radar', 'daily-ai-news', 'how-to-guide', 'github-trending', 'hackernews'];
const S10: React.FC<SP> = ({f, q}) => {
  const e = q.E, t = e.s['10'];
  const start = e.nine - 2, span = Math.max(18, e.afternoon - start);
  return (
    <>
      <CardIn f={f} at={t - 1} w={820} h={540} y={420}>
        <div style={{padding: '24px 34px', fontFamily: 'Archivo', fontWeight: 900, color: C.ink}}>
          <div style={{fontSize: 28, color: C.muted, fontWeight: 700}}>installed with find-skills</div>
          {NINE.map((s, i) => {
            const at = start + Math.round((span * i) / 9);
            return <div key={s} style={{marginTop: 6, fontFamily: 'Plex', fontSize: 29, display: 'flex', gap: 14, opacity: r(f, at, at + 3), transform: `translateX(${(1 - r(f, at, at + 6, BACK)) * 30}px)`}}><span style={{color: C.green}}>✓</span>{s}</div>;
          })}
        </div>
      </CardIn>
      <Stamp x={800} y={900} text="1 afternoon" at={e.afternoon} f={f} rot={-8} fs={40} />
    </>
  );
};
const LONG = "Great question! There are several things worth considering here. First, it's important to note that the test may have failed for a number of reasons, so let's carefully walk through each of them step by step…";
const S12: React.FC<SP> = ({f, q}) => {
  const e = q.E, t = e.s['12'];
  const sq = r(f, e.short - 2, e.short + 10, IO);
  const tr = r(f, e.trimmed - 2, e.trimmed + 10, IO);
  return (
    <>
      <CardIn f={f} at={t - 1} w={860} h={540} y={420}>
        <div style={{padding: '24px 30px', fontFamily: 'Archivo', color: C.ink}}>
          <div style={{fontSize: 26, color: C.muted, fontWeight: 800}}>CLAUDE</div>
          <div style={{marginTop: 8, borderRadius: 14, border: `3px solid ${C.ink}`, background: C.soft, padding: '14px 18px', fontSize: 28, fontWeight: 700, lineHeight: 1.3, height: lerp(196, 66, sq), overflow: 'hidden'}}>
            {sq < 0.5 ? LONG : <span style={{fontWeight: 900, fontSize: 32}}>Test fail. Wrong path. Fixed.</span>}
          </div>
          <div style={{marginTop: 18, fontSize: 26, color: C.muted, fontWeight: 800}}>TOOL OUTPUT</div>
          <div style={{marginTop: 8, borderRadius: 14, background: C.term, padding: '12px 18px', fontFamily: 'Plex', fontSize: 22, color: '#CFC9BC', height: lerp(170, 60, tr), overflow: 'hidden', lineHeight: 1.35}}>
            {tr < 0.5 ? Array.from({length: 7}, (_, i) => <div key={i}>[{String(i + 1).padStart(3, '0')}] PASS src/test_{i}.js · 12ms · ok</div>) : <div style={{color: C.mint}}>7 passed · 0 failed</div>}
          </div>
        </div>
      </CardIn>
      <Stamp x={820} y={930} text="less filler" at={e.filler} f={f} rot={-7} fs={42} />
    </>
  );
};
const S13: React.FC<SP> = ({f, q, platform}) => {
  const e = q.E;
  const kw = 'INSTALL';
  const n = Math.max(0, Math.min(kw.length, Math.floor((f - e.kw13) / 2) + 1));
  const big = r(f, e.cmt13 - 2, e.cmt13 + 9, BACK);
  return (
    <>
      <Terminal f={f} y={430} text={f >= e.kw13 ? kw.slice(0, n) : ''} />
      {f >= e.cmt13 - 2 && (
        <div style={{position: 'absolute', left: 0, width: 1080, top: 660, textAlign: 'center', transform: `scale(${big})`}}>
          <div style={{fontFamily: 'Archivo', fontWeight: 900, fontStyle: 'italic', fontSize: 150, letterSpacing: -5, color: C.ink, lineHeight: 1}}>{platform === 'ig' ? 'comment' : 'DM me'}</div>
          <div style={{display: 'inline-block', marginTop: 14, background: C.mint, border: `4px solid ${C.ink}`, borderRadius: 16, padding: '6px 30px', fontFamily: 'Archivo', fontWeight: 900, fontSize: 84, color: C.ink}}>INSTALL</div>
        </div>
      )}
      {f < e.cmt13 - 2 && ['Composio', 'Claude in Chrome', 'find-skills', 'Caveman'].map((t, i) => {
        const at = e.four13 - 4 + i * 3;
        return f >= at && <Pill key={t} x={[300, 780, 300, 780][i]} y={[690, 690, 800, 800][i]} s={r(f, at, at + 8, BACK)} bg={C.card} fg={C.ink} fs={40} rot={[-3, 2, 2, -2][i]}>{t}</Pill>;
      })}
      <Badge x={890} y={420 + Math.sin(f / 6) * 3} d={70} spin={f * 1.2} />
    </>
  );
};

export const I1: React.FC<{platform: 'ig' | 'tt'; scan?: boolean; cover?: boolean}> = ({platform, scan = false}) => {
  const f = useCurrentFrame();
  const q = Q[platform];
  const M = (platform === 'ig' ? MIG : MTT) as number[];
  const T = q.TOTAL, e = q.E, s = e.s, LS = e.LS;
  const P = {f, q, platform};
  const scenes: [number, number, React.ReactNode][] = [
    [0, e.without - 1, <Hook f={f} e={e} />],
    [e.without - 1, s['02'] - 2, <S01b {...P} />],
    [s['02'] - 2, e.thousand - 3, <CardIn f={f} at={s['02']} w={640} h={640} y={350}><Repo owner="ComposioHQ" name="composio" img="i1v/shots/c_composio.png" imgH={520} /></CardIn>],
    [e.thousand - 3, s['04'] - 2, <S03 {...P} />],
    [s['04'] - 2, s['05'] - 2, <S04 {...P} />],
    [s['05'] - 2, s['06'] - 2, <CardIn f={f} at={s['05']} w={900} h={470} y={430}><Img src={staticFile('i1v/shots/c_chrome_hero.png')} style={{width: 900, display: 'block', marginTop: 10}} /></CardIn>],
    [s['06'] - 2, s['07'] - 2, <S06 {...P} />],
    [s['07'] - 2, s['08'] - 2, <S07 {...P} />],
    [s['08'] - 2, s['09'] - 2, <S08 {...P} />],
    [s['09'] - 2, e.tell - 3, <CardIn f={f} at={s['09']} w={640} h={600} y={370}><Repo owner="vercel-labs" name="skills" img="i1v/shots/c_findskills.png" imgH={480} /></CardIn>],
    [e.tell - 3, s['10'] - 2, <S09b {...P} />],
    [s['10'] - 2, s['11'] - 2, <S10 {...P} />],
    [s['11'] - 2, s['12'] - 2, <CardIn f={f} at={s['11']} w={640} h={600} y={370}><Repo owner="JuliusBrussee" name="caveman" img="i1v/shots/c_caveman.png" imgH={480} /></CardIn>],
    [s['12'] - 2, s['13'] - 2, <S12 {...P} />],
    [s['13'] - 2, LS, <S13 {...P} />],
  ];
  const chip: [number, string, string][] = [
    [0, 'Before you open Claude', C.red], [s['02'] - 2, '1 / 4 · Composio', C.mint], [s['05'] - 2, '2 / 4 · Claude in Chrome', C.mint],
    [s['08'] - 2, '3 / 4 · ?', C.orange], [s['09'] - 2, '3 / 4 · find-skills', C.mint], [s['11'] - 2, '4 / 4 · Caveman', C.mint],
    [s['13'] - 2, platform === 'ig' ? 'Comment INSTALL' : 'DM me INSTALL', C.mint], [LS, 'Before you open Claude', C.red],
  ];
  const poses: [number, Pose][] = [[0, 's-finger'], [s['02'] - 2, 's-check'], [s['05'] - 2, 'sage'], [s['08'] - 2, 's-think'], [s['09'] - 2, 's-check'], [s['11'] - 2, 'sage'], [s['13'] - 2, 's-finger'], [LS, 's-finger']];
  return (
    <AbsoluteFill style={{background: C.paper, backgroundImage: scan ? undefined : `radial-gradient(${C.rule} 2.2px, transparent 2.6px)`, backgroundSize: '40px 40px', overflow: 'hidden'}}>
      <Fonts />
      {!scan && <Audio src={staticFile(`i1v/mix_${platform}.wav`)} />}
      {!scan && <Chip f={f} ev={chip} />}
      {scenes.map(([a, b, node], i) => {
        if (f < a - 1 || f >= b + 3) return null;
        const o = 1 - r(f, b - 1, b + 3);
        return <div key={i} style={{position: 'absolute', inset: 0, opacity: o, transform: `scale(${lerp(1, 0.96, r(f, b - 1, b + 3))})`}}>{node}</div>;
      })}
      {f >= LS && <div style={{position: 'absolute', inset: 0, opacity: r(f, LS, T - 1, IO)}}><Hook f={0} /></div>}
      {!scan && <Sage f={f} poses={poses} mouth={M} T={T} />}
      {!scan && <Caption f={f} q={q} />}
    </AbsoluteFill>
  );
};
export const I1Cover: React.FC = () => <I1 platform="ig" cover />;
