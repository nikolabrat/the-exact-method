// WV · The Exact Lab welcome video for the Skool About page (1920x1080, Sage, no music).
// One continuous desk, the camera glides panel to panel (whip on each line). Version 'a' = founding price end card,
// version 'b' = after Dec 20 ($12/month). Only line 06 differs. Plan: chat 11 Dec, "creator's desk in motion".
import React from 'react';
import {AbsoluteFill, Audio, Easing, Img, interpolate, staticFile, useCurrentFrame, Sequence} from 'remotion';
import TA from './wvtiming_a.json';
import TB from './wvtiming_b.json';
import MA from './wvmouth_a.json';
import MB from './wvmouth_b.json';
import EA from './wvevents_a.json';
import EB from './wvevents_b.json';
import {TrimBurst} from './components/remocn/trim-burst';
import {ScribbleCircle} from './components/remocn/scribble-circle';
import {InkArrow} from './components/remocn/ink-arrow';
import {CrumpleToss} from './components/remocn/crumple-toss';

const C = {paper: '#F1EEE4', grid: '#E2DDD0', card: '#FCFBF7', ink: '#1F1D1A', mint: '#6BE0A0', gold: '#F2B632', red: '#D9534A', muted: '#7A7468', soft: '#ECE8DD', code: '#1C1B19'};
const OUT = Easing.bezier(0.16, 1, 0.3, 1);
const IO = Easing.bezier(0.7, 0, 0.3, 1);
const BACK = Easing.out(Easing.back(1.6));
const r = (f: number, a: number, b: number, e = OUT) => interpolate(f, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: e});
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

type W = {w: string; s: number; e: number};
type Line = {id: string; start: number; end: number; words: W[]};
type T = {lines: Line[]; end: number; total: number};
const chunks = (t: T) => {
  const CH: {words: W[]; from: number}[] = [];
  t.lines.forEach((l) => {
    const segs: W[][] = [[]];
    l.words.forEach((w, i) => { segs[segs.length - 1].push(w); if (/[.,:?]"?$/.test(w.w) && i < l.words.length - 1) segs.push([]); });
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
  return CH;
};
const Q = {a: {T: TA as T, M: MA as number[], E: EA as any, CH: chunks(TA as T)}, b: {T: TB as T, M: MB as number[], E: EB as any, CH: chunks(TB as T)}};
export const WV_TOTAL = {a: (TA as T).total, b: (TB as T).total};

const Fonts: React.FC = () => (
  <style>{`
@font-face{font-family:Archivo;src:url(${staticFile('archivo-variable.woff2')}) format('woff2');font-weight:100 900}
@font-face{font-family:Newsreader;src:url(${staticFile('newsreader-variable.woff2')}) format('woff2');font-weight:200 800;font-style:normal italic}
@font-face{font-family:Plex;src:url(${staticFile('plex-mono-500.woff2')}) format('woff2');font-weight:500}
`}</style>
);

// ---------- Sage (bottom-right, landscape scale) ----------
type Pose = 'sage' | 's-check' | 's-finger' | 's-sigh' | 's-think';
const MOUTH: Record<Pose, number> = {sage: 162.5, 's-check': 169.0, 's-finger': 205.5, 's-sigh': 195.0, 's-think': 156.5};
const Sage: React.FC<{f: number; poses: [number, Pose][]; mouth: number[]; T: number}> = ({f, poses, mouth, T}) => {
  let idx = 0;
  poses.forEach(([t], i) => { if (f >= t) idx = i; });
  const [t0, p] = poses[idx];
  const d = f - t0;
  const pop = idx > 0 && d < 6 ? 0.035 * (1 - d / 6) : 0;
  const breathe = Math.sin((2 * Math.PI * f * 4) / T);
  const k = 0.62, H = 1121 * k, ax = 1735, top = 455;
  const lv = f >= T - 3 ? 0 : mouth[f] ?? 0;
  const src = lv === 0 ? `sage/${p}.png` : lv === 1 ? `sage/${p}-mid.png` : `sage/${p}-open.png`;
  return (
    <div style={{position: 'absolute', left: ax - MOUTH[p] * k, top: top + breathe * 2, width: 500, height: H, transformOrigin: `${MOUTH[p] * k}px ${H * 0.45}px`, transform: `scale(${1 + pop + breathe * 0.003})`}}>
      <Img src={staticFile(src)} style={{position: 'absolute', left: 0, top: 0, height: H}} />
    </div>
  );
};

const Caption: React.FC<{f: number; CH: {words: W[]; from: number}[]; end: number}> = ({f, CH, end}) => {
  if (f >= end + 6) return null;
  let ci = 0;
  CH.forEach((c, i) => { if (f >= c.from) ci = i; });
  const c = CH[ci];
  return (
    <div style={{position: 'absolute', left: 90, top: 968, height: 70, display: 'flex', alignItems: 'center', columnGap: 14, whiteSpace: 'nowrap', background: C.card, border: `3px solid ${C.ink}`, borderRadius: 14, padding: '0 22px', boxShadow: `5px 5px 0 ${C.ink}`}}>
      {c.words.map((w, i) => {
        const nx = i < c.words.length - 1 ? c.words[i + 1].s : 1e9;
        const on = f >= w.s - 1 && f < nx - 1;
        return (
          <span key={i} style={{position: 'relative', fontFamily: 'Archivo', fontWeight: 900, fontSize: 42, color: C.ink, padding: '0 7px', margin: '0 -7px'}}>
            <span style={{position: 'absolute', inset: 0, borderRadius: 8, background: C.mint, opacity: on ? 1 : 0}} />
            <span style={{position: 'relative'}}>{w.w}</span>
          </span>
        );
      })}
    </div>
  );
};

// ---------- shared pieces ----------
const Card: React.FC<{x: number; y: number; w: number; h?: number; rot?: number; s?: number; o?: number; tape?: boolean; children: React.ReactNode; style?: React.CSSProperties}> = ({x, y, w, h, rot = 0, s = 1, o = 1, tape = true, children, style}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, background: C.card, border: `3px solid ${C.ink}`, borderRadius: 18, boxShadow: `9px 9px 0 ${C.ink}`, padding: '22px 26px', transform: `rotate(${rot}deg) scale(${s})`, opacity: o, transformOrigin: '50% 50%', ...style}}>
    {tape && <div style={{position: 'absolute', top: -16, left: '50%', marginLeft: -50, width: 100, height: 30, background: C.gold, opacity: 0.9, transform: 'rotate(-4deg)'}} />}
    {children}
  </div>
);
const Pop = (f: number, at: number) => ({s: lerp(0.4, 1, r(f, at, at + 10, BACK)), o: r(f, at, at + 4)});
const Stamp: React.FC<{f: number; at: number; x: number; y: number; text: React.ReactNode; rot?: number; fs?: number}> = ({f, at, x, y, text, rot = 8, fs = 40}) => {
  if (f < at) return null;
  const p = r(f, at, at + 7, BACK);
  return <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) rotate(${rot}deg) scale(${lerp(2, 1, p)})`, opacity: r(f, at, at + 3), fontFamily: 'Plex', fontSize: fs, color: C.red, border: `5px solid ${C.red}`, borderRadius: 12, padding: '8px 18px', letterSpacing: 3, background: '#F1EEE4dd', whiteSpace: 'nowrap', textAlign: 'center', lineHeight: 1.2}}>{text}</div>;
};
const Burst: React.FC<{at: number; x: number; y: number; color?: string; reach?: number}> = ({at, x, y, color = C.ink, reach = 90}) => (
  <TrimBurst x={x / 1920} y={y / 1080} delay={at} count={10} innerRadius={reach * 0.7} reach={reach * 0.6} strokeLength={reach * 0.3} weight={7} color={color} jitter={0.4} seed={Math.round(x * 3 + y)} />
);
const Tick: React.FC<{on: number}> = ({on}) => (
  <span style={{display: 'inline-flex', width: 44, height: 44, borderRadius: 10, border: `3px solid ${C.ink}`, background: on > 0 ? C.mint : C.card, alignItems: 'center', justifyContent: 'center', fontSize: 30, fontWeight: 900, transform: `scale(${on > 0 ? lerp(1.4, 1, on) : 1})`}}>{on > 0 ? '✓' : ''}</span>
);

// ---------- panels (each 1920x1080 in desk space) ----------
const CODE = ['<Scene>', '  <Headline>', '    This video was made', '    with Claude.', '  </Headline>', '</Scene>'];
const Hook: React.FC<{f: number; e: any}> = ({f, e}) => {
  const typed = Math.floor(lerp(0, CODE.join('\n').length, r(f, 2, e.claude + 6, (x) => x)));
  let left = typed;
  const struck = (at: number) => r(f, at, at + 8);
  return (
    <>
      <div style={{position: 'absolute', left: 110, top: 290, width: 740, height: 500, opacity: r(f, e.claude - 2, e.claude + 8), background: C.code, borderRadius: 18, border: `3px solid ${C.ink}`, boxShadow: `10px 10px 0 ${C.ink}`, overflow: 'hidden'}}>
        <div style={{height: 50, background: '#2B2925', display: 'flex', alignItems: 'center', gap: 10, padding: '0 20px'}}>
          {[C.red, C.gold, C.mint].map((c, i) => <div key={i} style={{width: 16, height: 16, borderRadius: 8, background: c}} />)}
          <span style={{marginLeft: 16, fontFamily: 'Plex', fontSize: 20, color: '#A9A398'}}>Scene.tsx · written by Claude</span>
        </div>
        <div style={{padding: '26px 30px', fontFamily: 'Plex', fontSize: 30, lineHeight: 1.55, color: '#EDE8DC', whiteSpace: 'pre'}}>
          {CODE.map((ln, i) => {
            const show = ln.slice(0, Math.max(0, left)); left -= ln.length + 1;
            const tag = /^\s*</.test(ln);
            return <div key={i} style={{color: tag ? C.mint : '#EDE8DC'}}>{show}{left < 0 && left > -ln.length - 2 && Math.floor(f / 8) % 2 === 0 ? <span style={{color: C.gold}}>▍</span> : null}</div>;
          })}
        </div>
      </div>
      <div style={{position: 'absolute', left: 920, top: 270, width: 620}}>
        <div style={{fontFamily: 'Plex', fontSize: 20, color: C.muted, letterSpacing: 2}}>OUTPUT ▸</div>
        <div style={{fontFamily: 'Newsreader', fontWeight: 700, fontSize: 92, lineHeight: 1.0, letterSpacing: -2.5, color: C.ink, marginTop: 12}}>
          This video was made with <span style={{background: `linear-gradient(transparent 60%, ${C.mint} 60%, ${C.mint} 92%, transparent 92%)`, padding: '0 6px', margin: '0 -6px'}}>Claude.</span>
        </div>
        <div style={{display: 'flex', gap: 18, marginTop: 34}}>
          {[['camera', e.camera], ['video editor', e.editor]].map(([t, at]: any, i) => (
            <div key={i} style={{position: 'relative', fontFamily: 'Archivo', fontWeight: 800, fontSize: 30, border: `3px solid ${C.ink}`, borderRadius: 999, padding: '8px 22px', background: C.card, opacity: r(f, at - 3, at + 2), transform: `translateY(${(1 - r(f, at - 3, at + 8, BACK)) * 20}px)`}}>
              {t}
              <div style={{position: 'absolute', left: 10, right: 10, top: '50%', height: 5, background: C.red, transformOrigin: 'left', transform: `scaleX(${struck(at + 4)}) rotate(-4deg)`}} />
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

const COVERS = ['a1','i1','l1','l2','m1','n10','n2','n7','n8','n9','p1','p5','p6','p7','v1','v2','v3','v4','v5','v6','w5','w6','w7','w8','y1'];
const Wall: React.FC<{f: number; e: any}> = ({f, e}) => {
  const a = e.last - 4, b = e.reels + 4;
  const dim = r(f, e.every - 2, e.every + 10);
  const card = Pop(f, e.every + 2);
  return (
    <>
      <div style={{position: 'absolute', left: 110, top: 150, transform: `scale(${1 - dim * 0.06})`, transformOrigin: '40% 40%', opacity: 1 - dim * 0.65}}>
        {COVERS.map((c, i) => {
          const at = lerp(a, b, i / 24), col = i % 9, row = Math.floor(i / 9);
          const p = r(f, at, at + 9, BACK);
          return (
            <div key={c} style={{position: 'absolute', left: col * 132, top: row * 236 + (1 - p) * -60, width: 120, height: 213, borderRadius: 10, border: `3px solid ${C.ink}`, overflow: 'hidden', opacity: r(f, at, at + 3), transform: `rotate(${((i * 37) % 7) - 3}deg) scale(${lerp(0.6, 1, p)})`, boxShadow: `4px 4px 0 ${C.ink}`}}>
              <Img src={staticFile(`wvv/covers/${c}-cover.jpg`)} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
            </div>
          );
        })}
      </div>
      <div style={{position: 'absolute', left: 1340, top: 190, opacity: r(f, a, a + 6) * (1 - dim * 0.7), textAlign: 'left'}}>
        <div style={{fontFamily: 'Archivo', fontWeight: 900, fontSize: 210, lineHeight: 0.9, color: C.ink, fontVariantNumeric: 'tabular-nums'}}>{Math.round(lerp(0, 25, r(f, a, b, IO)))}</div>
        <div style={{fontFamily: 'Plex', fontSize: 22, color: C.muted, letterSpacing: 2, marginTop: 10}}>REELS · MADE WITH<br />CLAUDE · NO EDITOR</div>
      </div>
      {f >= e.every && (
        <Card x={520} y={320} w={780} h={370} s={card.s} o={card.o} rot={-2}>
          <div style={{fontFamily: 'Plex', fontSize: 22, color: C.muted, letterSpacing: 2}}>THIS WEEK'S DROP</div>
          <div style={{fontFamily: 'Newsreader', fontWeight: 700, fontSize: 72, lineHeight: 1.02, marginTop: 14}}>One setup,<br />ready to copy.</div>
          <div style={{display: 'flex', gap: 12, marginTop: 24}}>{['how it works', 'prompts', 'steps'].map((t) => <span key={t} style={{fontFamily: 'Plex', fontSize: 20, border: `2px solid ${C.ink}`, borderRadius: 999, padding: '6px 14px'}}>{t}</span>)}</div>
        </Card>
      )}
      <Stamp f={f} at={e.tested} x={1210} y={340} text="TESTED" rot={10} fs={46} />
    </>
  );
};

const Tutorial: React.FC<{f: number; e: any}> = ({f, e}) => {
  const steps = [['Step 1 · Install it', e.tutorials + 4], ['Step 2 · Paste the prompt', e.possible], ['Step 3 · Run it', e.break - 4]] as const;
  const broke = r(f, e.break, e.break + 6);
  const shake = f >= e.break && f < e.break + 10 ? Math.sin(f * 3) * 8 * (1 - (f - e.break) / 10) : 0;
  return (
    <div style={{position: 'absolute', left: 260, top: 150, transformOrigin: '0 0', transform: `translateX(${shake}px) scale(1.2)`}}>
      <Sequence from={0} layout="none">
        <CrumpleToss width={860} height={560} at={e.yourself - 2} crumpleSteps={4} tossSteps={6} direction={-25} distance={1400} seed="tut">
          <div style={{width: 860, height: 560, background: C.card, border: `3px solid ${C.ink}`, borderRadius: 18, boxShadow: `9px 9px 0 ${C.ink}`, overflow: 'hidden'}}>
            <div style={{height: 200, background: '#2B2925', position: 'relative'}}>
              <div style={{position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%,-50%)', width: 90, height: 90, borderRadius: 45, background: '#ffffff22', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 40}}>▶</div>
              <div style={{position: 'absolute', left: 24, bottom: 18, fontFamily: 'Archivo', fontWeight: 800, fontSize: 26, color: '#fff'}}>"Build this with AI in 10 minutes"</div>
              <div style={{position: 'absolute', left: 0, bottom: 0, height: 8, width: `${lerp(10, 70, r(f, e.s['03'], e.break, (x) => x))}%`, background: C.red}} />
            </div>
            <div style={{padding: '26px 34px', display: 'flex', flexDirection: 'column', gap: 22}}>
              {steps.map(([t, at], i) => {
                const fail = i === 2;
                const on = r(f, at, at + 8, BACK);
                return (
                  <div key={i} style={{display: 'flex', alignItems: 'center', gap: 20, fontFamily: 'Archivo', fontWeight: 800, fontSize: 34, color: fail && broke > 0 ? C.red : C.ink, opacity: r(f, at - 6, at)}}>
                    {fail ? <span style={{display: 'inline-flex', width: 44, height: 44, borderRadius: 10, border: `3px solid ${C.red}`, background: broke > 0 ? C.red : C.card, color: '#fff', alignItems: 'center', justifyContent: 'center', fontSize: 30, transform: `scale(${lerp(1.5, 1, broke)})`}}>{broke > 0 ? '✕' : ''}</span> : <Tick on={on} />}
                    {t}
                    {fail && broke > 0 && <span style={{fontFamily: 'Plex', fontSize: 22, background: C.red, color: '#fff', borderRadius: 8, padding: '4px 10px', opacity: broke}}>Error: it doesn't work</span>}
                  </div>
                );
              })}
            </div>
          </div>
        </CrumpleToss>
      </Sequence>
    </div>
  );
};

const Drops: React.FC<{f: number; e: any}> = ({f, e}) => {
  const head = r(f, e.s['04'] - 2, e.s['04'] + 8);
  const tiles = [
    {at: e.bot, x: 120, rot: -3, k: 'BOT', title: 'Answers our Instagram comments', art: 'bot'},
    {at: e.setup4, x: 600, rot: 2, k: 'LIMITS', title: 'Stretches our Claude limit', art: 'lim'},
    {at: e.skills, x: 1080, rot: -2, k: 'SKILLS', title: 'Hours of work, one prompt', art: 'sk'},
  ];
  return (
    <>
      <div style={{position: 'absolute', left: 130, top: 140, fontFamily: 'Newsreader', fontWeight: 700, fontSize: 78, letterSpacing: -2, opacity: head, transform: `translateY(${(1 - head) * 20}px)`}}>
        Every drop is something we <span style={{position: 'relative'}}>run ourselves.
          {f >= e.ourselves - 2 && <div style={{position: 'absolute', left: -24, top: -14}}><ScribbleCircle width={560} height={120} color={C.red} strokeWidth={8} delay={e.ourselves - 2} durationSteps={5} seed="run" /></div>}
        </span>
      </div>
      {tiles.map((t, i) => {
        if (f < t.at - 2) return null;
        const p = Pop(f, t.at - 2);
        const a = t.at + 6;
        return (
          <Card key={i} x={t.x} y={320} w={440} h={500} rot={t.rot} s={p.s} o={p.o}>
            <div style={{fontFamily: 'Plex', fontSize: 20, color: C.muted, letterSpacing: 2}}>{t.k}</div>
            <div style={{position: 'relative', height: 210, marginTop: 14}}>
              {t.art === 'bot' && <>
                <div style={{position: 'absolute', left: 0, top: 10, fontFamily: 'Archivo', fontWeight: 800, fontSize: 26, border: `3px solid ${C.ink}`, borderRadius: 16, padding: '8px 16px', background: '#fff'}}>"GUIDE" 🙏</div>
                <div style={{position: 'absolute', left: 0, top: 0}}><InkArrow from={{x: 90, y: 70}} to={{x: 200, y: 150}} curvature={0.5} color={C.red} strokeWidth={6} delay={a} drawDur={7} headSize={18} seed={'b' + i} /></div>
                <div style={{position: 'absolute', left: 150, top: 140, fontFamily: 'Archivo', fontWeight: 800, fontSize: 26, borderRadius: 16, padding: '8px 16px', background: C.ink, color: '#fff', opacity: r(f, a + 7, a + 10), transform: `scale(${lerp(0.6, 1, r(f, a + 7, a + 15, BACK))})`}}>DM sent ✓</div>
              </>}
              {t.art === 'lim' && [['same work, before', 0.94, C.red, 0], ['same work, after', lerp(0.94, 0.4, r(f, a, a + 16, IO)), C.mint, 1]].map(([l, w, c, j]: any) => (
                <div key={l} style={{position: 'absolute', left: 0, top: 10 + j * 100, width: '100%'}}>
                  <div style={{fontFamily: 'Plex', fontSize: 18, color: C.muted}}>{l}</div>
                  <div style={{marginTop: 8, height: 38, border: `3px solid ${C.ink}`, borderRadius: 9, background: '#fff', overflow: 'hidden'}}><div style={{height: '100%', width: `${w * 100}%`, background: c}} /></div>
                </div>
              ))}
              {t.art === 'sk' && <>
                <div style={{position: 'absolute', left: 0, top: 10, width: 120, height: 150, border: `3px solid ${C.ink}`, borderRadius: 10, background: '#fff', fontFamily: 'Plex', fontSize: 18, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>skill.md</div>
                <div style={{position: 'absolute', left: 150, top: 40, fontSize: 60, opacity: r(f, a, a + 4), transform: `scale(${lerp(0.3, 1, r(f, a, a + 10, BACK))})`}}>⚡</div>
                <div style={{position: 'absolute', left: 150, top: 130, fontFamily: 'Archivo', fontWeight: 800, fontSize: 26, border: `3px solid ${C.ink}`, borderRadius: 16, padding: '8px 16px', background: C.mint, opacity: r(f, a + 6, a + 9)}}>1 prompt</div>
              </>}
            </div>
            <div style={{fontFamily: 'Archivo', fontWeight: 900, fontSize: 36, lineHeight: 1.15, marginTop: 30}}>{t.title}</div>
          </Card>
        );
      })}
      {tiles.map((t, i) => (f >= t.at - 2 && f < t.at + 30 ? <Burst key={i} at={t.at - 2} x={t.x + 220} y={320} color={C.gold} reach={110} /> : null))}
    </>
  );
};

const Files: React.FC<{f: number; e: any}> = ({f, e}) => {
  const files = [['how-it-works.pdf', e.how], ['prompts.md', e.prompts], ['steps.md', e.setup5]] as const;
  const poll = r(f, e.vote - 4, e.vote + 6);
  const ideas = [['Idea A', 0.45], ['Idea B', 0.78], ['Idea C', 0.3]] as const;
  return (
    <>
      <div style={{position: 'absolute', left: 130, top: 140, fontFamily: 'Newsreader', fontWeight: 700, fontSize: 78, letterSpacing: -2}}>Inside every drop</div>
      {files.map(([n, at], i) => {
        const p = Pop(f, at - 2), tk = r(f, at + 4, at + 12, BACK);
        return (
          <Card key={n} x={130 + i * 330} y={320} w={300} h={360} rot={[-3, 1.5, -1][i]} s={p.s} o={f >= at - 2 ? p.o : 0} tape={false}>
            <div style={{width: 120, height: 150, border: `3px solid ${C.ink}`, borderRadius: 10, background: [C.gold, C.mint, C.soft][i], margin: '6px auto 0'}} />
            <div style={{fontFamily: 'Plex', fontSize: 25, textAlign: 'center', marginTop: 28}}>{n}</div>
            <div style={{position: 'absolute', right: 16, top: 16}}><Tick on={f >= at + 4 ? tk : 0} /></div>
          </Card>
        );
      })}
      {f >= e.vote - 4 && (
        <Card x={1140} y={320} w={400} h={360} rot={2} s={lerp(0.5, 1, r(f, e.vote - 4, e.vote + 6, BACK))} o={poll}>
          <div style={{fontFamily: 'Plex', fontSize: 20, color: C.muted, letterSpacing: 2}}>VOTE · NEXT DROP</div>
          {ideas.map(([n, w], i) => {
            const fill = r(f, e.vote + 2 + i * 3, e.vote + 22, IO) * w;
            const win = i === 1 && f >= e.vote + 24;
            return (
              <div key={n} style={{marginTop: 22, display: 'flex', alignItems: 'center', gap: 12}}>
                <span style={{fontFamily: 'Archivo', fontWeight: 800, fontSize: 24, width: 90}}>{n}</span>
                <div style={{flex: 1, height: 32, border: `3px solid ${C.ink}`, borderRadius: 8, overflow: 'hidden', background: '#fff'}}><div style={{height: '100%', width: `${fill * 100}%`, background: i === 1 ? C.mint : C.grid}} /></div>
                <span style={{width: 34, fontSize: 28, fontWeight: 900, opacity: win ? 1 : 0}}>✓</span>
              </div>
            );
          })}
        </Card>
      )}
    </>
  );
};

const End: React.FC<{f: number; e: any; v: 'a' | 'b'}> = ({f, e, v}) => {
  const s = e.s['06'];
  const title = 'The Exact Lab';
  const n = Math.floor(lerp(0, title.length, r(f, s + 2, s + 20, (x) => x)));
  const tape = Pop(f, e.dollars - 2);
  const btn = r(f, e.join - 2, e.join + 8, BACK);
  const pulse = f > e.drop ? 1 + 0.05 * Math.sin(Math.min(1, (f - e.drop) / 14) * Math.PI) : 1;
  return (
    <div style={{position: 'absolute', left: 0, top: 0, width: 1560, height: 940, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
      <div style={{fontFamily: 'Plex', fontSize: 24, color: C.muted, letterSpacing: 4}}>SKOOL COMMUNITY</div>
      <div style={{fontFamily: 'Newsreader', fontWeight: 700, fontSize: 190, letterSpacing: -5, lineHeight: 1.05, marginTop: 8, minHeight: 200}}>
        {title.slice(0, n)}<span style={{opacity: n < title.length ? 1 : 0, color: C.red}}>|</span>
      </div>
      <div style={{marginTop: 26, opacity: tape.o, transform: `rotate(-2deg) scale(${tape.s})`, background: C.gold, border: `3px solid ${C.ink}`, borderRadius: 12, boxShadow: `6px 6px 0 ${C.ink}`, padding: '16px 34px', fontFamily: 'Archivo', fontWeight: 900, fontSize: 52}}>
        {v === 'a' ? <>$7/month · until Dec 20 · <span style={{fontWeight: 700}}>locked in</span></> : <>$12/month</>}
      </div>
      <div style={{marginTop: 40, opacity: r(f, e.join - 2, e.join + 3), transform: `scale(${lerp(0.6, 1, btn) * pulse})`, background: C.mint, border: `3px solid ${C.ink}`, borderRadius: 999, boxShadow: `6px 6px 0 ${C.ink}`, padding: '20px 50px', fontFamily: 'Archivo', fontWeight: 900, fontSize: 54}}>Join → start with drop 1</div>
    </div>
  );
};

// ---------- the desk + camera ----------
const PANELS = [[0, 0], [1920, 0], [3840, 0], [3840, 1080], [1920, 1080], [0, 1080]] as const; // hook, wall, tutorial, drops, files, end (a loop around the desk)
export const WV: React.FC<{v: 'a' | 'b'}> = ({v}) => {
  const f = useCurrentFrame();
  const q = Q[v], e = q.E, s = e.s, Tt = q.T.total;
  const cuts = [s['02'] - 4, s['03'] - 5, s['04'] - 5, s['05'] - 5, s['06'] - 5];
  let cx = PANELS[0][0], cy = PANELS[0][1], blur = 0, zoom = 1;
  cuts.forEach((c, i) => {
    const p = r(f, c, c + 12, IO);
    if (f >= c) { cx = lerp(PANELS[i][0], PANELS[i + 1][0], p); cy = lerp(PANELS[i][1], PANELS[i + 1][1], p); blur = Math.sin(p * Math.PI) * 10; zoom = 1 - Math.sin(p * Math.PI) * 0.08; }
  });
  // hook: start pushed in on the headline, pull back to reveal the code that made it
  const pull = r(f, e.claude - 6, e.claude + 14, IO);
  const hookZoom = f < cuts[0] ? lerp(1.32, 1, pull) : 1;
  const hookShift = f < cuts[0] ? lerp(-330, 0, pull) : 0;
  // slow drift inside each panel
  const drift = Math.sin(f / 90) * 6;
  const panels = [<Hook f={f} e={e} />, <Wall f={f} e={e} />, <Tutorial f={f} e={e} />, <Drops f={f} e={e} />, <Files f={f} e={e} />, <End f={f} e={e} v={v} />];
  const poses: [number, Pose][] = [[0, 's-think'], [s['02'] - 2, 's-finger'], [s['03'] - 2, 's-sigh'], [s['04'] - 2, 's-finger'], [s['05'] - 2, 's-check'], [s['06'] - 2, 'sage']];
  return (
    <AbsoluteFill style={{background: C.paper, overflow: 'hidden'}}>
      <Fonts />
      <Audio src={staticFile(`wvv/mix_${v}.wav`)} />
      <div style={{position: 'absolute', inset: -200, backgroundImage: `linear-gradient(${C.grid} 2px, transparent 2px), linear-gradient(90deg, ${C.grid} 2px, transparent 2px)`, backgroundSize: '72px 72px', transform: `translate(${-(cx * 0.5) % 72}px, ${-(cy * 0.5) % 72}px)`}} />
      <div style={{position: 'absolute', inset: 0, transformOrigin: '50% 45%', transform: `scale(${zoom * hookZoom}) translate(${hookShift}px, ${drift}px)`, filter: blur > 0.5 ? `blur(${blur}px)` : undefined}}>
        <div style={{position: 'absolute', left: 0, top: 0, transform: `translate(${-cx}px, ${-cy}px)`}}>
          {panels.map((p, i) => {
            const [px, py] = PANELS[i];
            const near = Math.abs(px - cx) < 1920 && Math.abs(py - cy) < 1080;
            return <div key={i} style={{position: 'absolute', left: px, top: py + (i === 5 ? 0 : 60), width: 1920, height: 1080}}>{near ? p : null}</div>;
          })}
        </div>
      </div>
      <Sage f={f} poses={poses} mouth={q.M} T={Tt} />
      <Caption f={f} CH={q.CH} end={q.T.end} />
    </AbsoluteFill>
  );
};
