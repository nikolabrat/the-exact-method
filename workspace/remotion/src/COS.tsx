// "I gave my business an AI chief of staff": 16:9 renderer. All timing/shots live in cos_plan.ts.
import React from 'react';
import {AbsoluteFill, Audio, Easing, Img, interpolate, OffthreadVideo, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {ScribbleCircle} from './components/remocn/scribble-circle';
import {SHOT_T, ShotT, beatT, CHAPTERS, BEATS, TOTAL, END_CARD, FPS, planSegs, srcAt, anchor, resolve, Box, Cam, Ov, LINE} from './cos_plan';
import MOUTH from './cos_mouth.json';
import BLUR from './cos_blur.json';

export const COS_TOTAL = TOTAL;
const C = {paper: '#E9E5DA', rule: '#D7D1C3', card: '#FCFBF7', ink: '#181714', mint: '#6BE0A0', gold: '#F2B632', red: '#D9534A', muted: '#7A7468', green: '#2F7A52', line: '#DCD7CB', soft: '#F1EEE4', orange: '#D97757', blue: '#8FB8E8'};
const OUT = Easing.bezier(0.42, 0, 0.18, 1);
const IO = Easing.bezier(0.65, 0, 0.35, 1);
const BACK = Easing.out(Easing.back(1.7));
const r = (f: number, a: number, b: number, e = OUT) => interpolate(f, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: e});
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
type R4 = {x: number; y: number; w: number; h: number};

const Fonts: React.FC = () => (
  <style>{`
@font-face{font-family:Archivo;src:url(${staticFile('archivo-variable.woff2')}) format('woff2');font-weight:100 900;font-stretch:62% 125%}
@font-face{font-family:Newsreader;src:url(${staticFile('newsreader-variable.woff2')}) format('woff2');font-weight:200 800;font-style:normal italic}
@font-face{font-family:Plex;src:url(${staticFile('plex-mono-500.woff2')}) format('woff2');font-weight:500}
`}</style>
);

// ---------- layouts (frame px)
const CARD: R4 = {x: 72, y: 60, w: 1776, h: 999};
const PRES: R4 = {x: 740, y: 190, w: 1120, h: 630};
const SPL: R4 = {x: 80, y: 250, w: 860, h: 484};
const SPR: R4 = {x: 980, y: 250, w: 860, h: 484};
const BASE: R4 = {x: 64, y: 34, w: 1856, h: 1044}; // crop out the Ubuntu bar + dock

// ---------- camera: focus box (source px) -> 16:9 view rect
const viewOf = (b: Box | 'full' | string, t?: number): R4 => {
  if (b === 'full') return BASE;
  const raw = typeof b === 'string' ? anchor(b, undefined, t) : b;
  // a text anchor is one heading/word: frame it with the lines under it
  const box: Box = typeof b === 'string' ? [raw[0] - 40, raw[1] - 40, Math.max(raw[2], 980), raw[3] + 300] : raw;
  const [x, y, w, h] = box;
  let vw = Math.max(w * 1.25, h * 1.25 * (16 / 9), BASE.w / 1.8);
  vw = Math.min(vw, BASE.w);
  const vh = vw * (9 / 16);
  const cx = x + w / 2, cy = y + h / 2;
  const vx = Math.min(Math.max(cx - vw / 2, BASE.x), BASE.x + BASE.w - vw);
  const vy = Math.min(Math.max(cy - vh / 2, BASE.y), BASE.y + BASE.h - vh);
  return {x: vx, y: vy, w: vw, h: vh};
};
const camAt = (f: number, s: ShotT, cams: Cam[] | undefined, segs?: any[]): R4 => {
  if (!cams || !cams.length) return BASE;
  const plan = segs ? planSegs(segs, s.b - s.a) : null;
  const keys = cams.map((c) => { const t = resolve(s.beat, c.at, s.a); const st = plan ? srcAt(plan, Math.max(0, t - s.a + 8)).t : undefined; return {t, v: viewOf(c.box, st)}; }).sort((a, b) => a.t - b.t);
  let v = keys[0].v;
  for (let i = 1; i < keys.length; i++) {
    const k = keys[i];
    if (f < k.t) break;
    const p = r(f, k.t, k.t + 18, IO);
    const prev = v;
    v = {x: lerp(prev.x, k.v.x, p), y: lerp(prev.y, k.v.y, p), w: lerp(prev.w, k.v.w, p), h: lerp(prev.h, k.v.h, p)};
  }
  return v;
};
const toFrame = (card: R4, v: R4, sx: number, sy: number) => ({x: card.x + ((sx - v.x) * card.w) / v.w, y: card.y + ((sy - v.y) * card.h) / v.h, k: card.w / v.w});

// ---------- blur (source px, by clip + source time)
type BR = {clip: string; t_start: number; t_end: number; box: Box; c?: string};
const BL = (BLUR as unknown as BR[]);
const CLAUDE_CLIPS = new Set(['b02a', 'b03', 'b04', 'b05', 'calq', 'skills', 'brief', 'drafts', 'sched', 'weekly', 'after', 'b01']);
const blursFor = (clip: string, t: number, extraMenus: boolean): BR[] => {
  const out: BR[] = BL.filter((b) => b.clip === clip && t >= b.t_start && t <= b.t_end);
  return out;
};

// ---------- footage card
const Footage: React.FC<{s: ShotT; f: number; card: R4; segs: any[]; cams?: Cam[]; blurMenus?: boolean; tilt?: number; side?: 'L' | 'R'}> = ({s, f, card, segs, cams, blurMenus, tilt = 0, side = 'L'}) => {
  const len = s.b - s.a;
  const plan = planSegs(segs, len);
  const v = camAt(f, s, cams, segs);
  const fi = f - s.a;
  const cur = srcAt(plan, Math.max(0, fi));
  const k = card.w / v.w;
  const blurs = blursFor(cur.clip, cur.t, !!blurMenus);
  return (
    <div style={{position: 'absolute', left: card.x, top: card.y, width: card.w, height: card.h, borderRadius: 22, border: `5px solid ${C.ink}`, boxShadow: `10px 10px 0 ${C.ink}`, overflow: 'hidden', background: '#111', transform: `rotate(${tilt}deg)`}}>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transformOrigin: '0 0', transform: `scale(${k}) translate(${-v.x}px, ${-v.y}px)`}}>
        {plan.map((g, i) => (
          <Sequence key={i} from={s.a + g.from} durationInFrames={g.dur} layout="none">
            <OffthreadVideo src={staticFile(`cos/hq/${s.id}_${side}_${i}.mp4`)} muted style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080}} />
          </Sequence>
        ))}
        {blurs.map((b, i) => <div key={i} style={{position: 'absolute', left: b.box[0], top: b.box[1], width: b.box[2], height: b.box[3], background: b.c ?? '#1f1e1c'}} />)}
      </div>
      {cur.sp > 1.6 && (
        <div style={{position: 'absolute', right: 26, top: 22, background: C.card, border: `3px solid ${C.ink}`, borderRadius: 99, padding: '4px 16px', fontFamily: 'Plex', fontSize: 26, color: C.ink}}>{'⏩'} {Math.round(cur.sp)}×</div>
      )}
    </div>
  );
};

// ---------- overlays
const Label: React.FC<{x: number; y: number; text: React.ReactNode; color?: string; s?: number; o?: number; fs?: number; rot?: number}> = ({x, y, text, color = C.card, s = 1, o = 1, fs = 34, rot = 0}) => (
  <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) rotate(${rot}deg) scale(${s})`, opacity: o, background: color, color: color === C.ink || color === C.green || color === C.red ? C.card : C.ink, border: `4px solid ${C.ink}`, borderRadius: 14, boxShadow: `6px 6px 0 ${C.ink}`, padding: '10px 24px', fontFamily: 'Archivo', fontWeight: 900, fontSize: fs, whiteSpace: 'nowrap'}}>{text}</div>
);
const Overlays: React.FC<{s: ShotT; f: number; card: R4; cams?: Cam[]; segs?: any[]}> = ({s, f, card, cams, segs}) => {
  const v = camAt(f, s, cams, segs);
  const st = segs ? srcAt(planSegs(segs, s.b - s.a), Math.max(0, f - s.a)).t : undefined;
  const at = (a: any) => resolve(s.beat, a, s.a);
  const live = (o: Ov) => f >= at(o.at) && (o.until === undefined || f < at(o.until) + 6);
  const fade = (o: Ov) => (o.until === undefined ? 1 : 1 - r(f, at(o.until), at(o.until) + 6));
  const free = (s.ov ?? []).filter(live).filter((o) => o.k === 'label' || o.k === 'stamp');
  return (
    <>
      <div style={{position: 'absolute', left: card.x, top: card.y, width: card.w, height: card.h, overflow: 'hidden', borderRadius: 22}}><div style={{position: 'absolute', left: -card.x, top: -card.y, width: 1920, height: 1080}}>
      {(s.ov ?? []).filter(live).map((o, i) => {
        const t0 = at(o.at), p = r(f, t0, t0 + 8, BACK), op = fade(o);
        if (o.k === 'label' || o.k === 'stamp') return null;
        const box = typeof (o as any).box === 'string' ? anchor((o as any).box, undefined, st) : (o as any).box ?? (typeof (o as any).p === 'string' ? anchor((o as any).p, undefined, st) : (o as any).p);
        const tl = toFrame(card, v, box[0], box[1]);
        const br = toFrame(card, v, box[0] + box[2], box[1] + box[3]);
        const w = br.x - tl.x, h = br.y - tl.y;
        if (o.k === 'hl') return <div key={i} style={{position: 'absolute', left: tl.x - 10, top: tl.y - 8, width: w + 20, height: h + 16, border: `5px solid ${o.color ?? C.ink}`, borderRadius: 12, opacity: r(f, t0, t0 + 8) * op, boxShadow: o.dim === false ? 'none' : '0 0 0 4000px rgba(24,23,20,0.28)'}} />;
        if (o.k === 'scr') return <div key={i} style={{position: 'absolute', left: tl.x - 30, top: tl.y - 24, opacity: op}}><Sequence from={t0} layout="none"><ScribbleCircle width={w + 60} height={h + 48} color={o.color ?? C.red} strokeWidth={8} durationSteps={6} seed={`s${i}${s.id}`} /></Sequence></div>;
        if (o.k === 'pin') return (
          <div key={i} style={{position: 'absolute', left: tl.x - 64, top: tl.y + h / 2 - 27, display: 'flex', alignItems: 'center', gap: 12, transform: `scale(${p})`, transformOrigin: '27px 27px', opacity: op}}>
            <div style={{width: 54, height: 54, borderRadius: 99, background: C.ink, color: C.card, fontFamily: 'Archivo', fontWeight: 900, fontSize: 30, display: 'flex', alignItems: 'center', justifyContent: 'center', border: `3px solid ${C.card}`}}>{o.n}</div>
          </div>
        );
        if (o.k === 'tick') return <div key={i} style={{position: 'absolute', left: tl.x - 70, top: tl.y + h / 2 - 26, width: 52, height: 52, borderRadius: 99, background: C.mint, border: `4px solid ${C.ink}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 30, fontWeight: 900, transform: `scale(${p})`}}>{'✓'}</div>;
        if (o.k === 'tag') return (
          <React.Fragment key={i}>
            <div style={{position: 'absolute', left: tl.x - 8, top: tl.y - 4, width: Math.max(w, 1200 * card.w / v.w) + 16, height: h + 8, background: 'rgba(233,229,218,0.6)', opacity: r(f, t0, t0 + 8)}} />
            <Label x={tl.x + w + 120} y={tl.y + h / 2} text={o.text} color={C.line} s={p} fs={26} />
          </React.Fragment>
        );
        return null;
      })}
      </div></div>
      {free.map((o: any, i) => { const t0 = at(o.at), op = fade(o);
        return o.k === 'label' ? <Label key={'f' + i} x={o.xy[0]} y={o.xy[1]} text={o.text} color={o.color} s={r(f, t0, t0 + 8, BACK)} o={op} fs={o.fs} />
          : o.p ? (() => { const b = typeof o.p === 'string' ? anchor(o.p, undefined, st) : o.p; const pt = toFrame(card, v, b[0] + b[2] / 2, b[1] + b[3] / 2); return <Label key={'f' + i} x={pt.x} y={pt.y} text={o.text} color={o.color ?? C.green} s={lerp(1.7, 1, r(f, t0, t0 + 7, BACK))} o={r(f, t0, t0 + 3) * op} fs={o.fs ?? 40} rot={o.rot ?? -4} />; })()
          : <Label key={'f' + i} x={o.xy[0]} y={o.xy[1]} text={o.text} color={o.color ?? C.green} s={lerp(1.7, 1, r(f, t0, t0 + 7, BACK))} o={r(f, t0, t0 + 3) * op} fs={o.fs ?? (o.big ? 54 : 44)} rot={o.rot ?? -4} />; })}
      {(s.ov ?? []).filter((o) => o.k === 'pin' && (o as any).label && live(o)).map((o: any, i) => {
        const box = typeof o.p === 'string' ? anchor(o.p, undefined, st) : o.p;
        const tl = toFrame(card, v, box[0] + box[2], box[1] + box[3] / 2);
        const t0 = at(o.at);
        return <Label key={'pl' + i} x={card.x + card.w - 150} y={tl.y} text={o.label} color={C.gold} s={r(f, t0 + 4, t0 + 12, BACK)} o={fade(o)} fs={28} />;
      })}
    </>
  );
};

// ---------- Sage (lip-synced from cos_mouth.json: {lineId: [0|1|2 per frame]})
const MO = MOUTH as unknown as Record<string, number[]>;
const mouthAt = (f: number) => {
  for (const id of BEATS) { const b = beatT[id]; const m = MO[id]; if (m && f >= b.vo && f < b.vo + m.length) return m[f - b.vo]; }
  return 0;
};
const SageImg: React.FC<{f: number; pose: string; H: number}> = ({f, pose, H}) => {
  const lv = mouthAt(f);
  const src = lv === 0 ? `sage/${pose}.png` : lv === 1 ? `sage/${pose}-mid.png` : `sage/${pose}-open.png`;
  return <Img src={staticFile(src)} style={{height: H, display: 'block'}} />;
};
const POSES = ['sage', 's-finger', 's-check', 's-think', 's-sigh'];
const poseFor = (s: ShotT) => POSES[(+s.beat) % POSES.length];
const SagePresenter: React.FC<{f: number; s: ShotT; inAt: number; outAt: number}> = ({f, s, inAt, outAt}) => {
  const p = r(f, inAt, inAt + 18, BACK) * (1 - r(f, outAt - 10, outAt, IO));
  const breathe = Math.sin(f / 22) * 3;
  return (
    <div style={{position: 'absolute', left: lerp(-520, 150, p), top: 150 + breathe, width: 420}}>
      <SageImg f={f} pose={poseFor(s)} H={1240} />
    </div>
  );
};
const SageCorner: React.FC<{f: number; s: ShotT; on: number}> = ({f, s, on}) => {
  const sc = on;
  if (sc <= 0.01) return null;
  return (
    <div style={{position: 'absolute', left: 1580, top: 780, width: 250, height: 250, borderRadius: 999, background: C.card, border: `5px solid ${C.ink}`, boxShadow: `8px 8px 0 ${C.ink}`, overflow: 'hidden', transform: `scale(${sc})`}}>
      <div style={{position: 'absolute', left: 32, top: 14}}><SageImg f={f} pose={poseFor(s)} H={560} /></div>
    </div>
  );
};

// ---------- chapter chip
const Chip: React.FC<{f: number}> = ({f}) => {
  let ch = CHAPTERS[0], chAt = 0;
  for (const c of CHAPTERS) { const t = beatT[c.from].start; if (f >= t) { ch = c; chAt = t; } }
  const sq = f - chAt < 6 ? 1 - Math.sin((f - chAt) / 6 * Math.PI) * 0.15 : 1;
  return (
    <div style={{position: 'absolute', left: 150, top: 36, display: 'flex', alignItems: 'center', gap: 12, background: C.ink, color: C.card, borderRadius: 99, padding: '8px 22px', fontFamily: 'Plex', fontSize: 26, transform: `scaleY(${sq})`, zIndex: 5}}>
      <span style={{width: 16, height: 16, borderRadius: 99, background: ch.color}} />{ch.title}
    </div>
  );
};

// ---------- system map (used in S05, recalls, outro)
type Piece = 'folder' | 'files' | 'rules' | 'plugs' | 'skills' | 'clock';
const MapView: React.FC<{f: number; x: number; y: number; sc?: number; at: Record<Piece, number>; lit?: Piece[] | 'all'}> = ({f, x, y, sc = 1, at, lit = 'all'}) => {
  const on = (p: Piece) => (lit === 'all' || lit.includes(p) ? 1 : 0.32);
  const pop = (p: Piece, d = 0) => r(f, at[p] + d, at[p] + d + 9, BACK);
  const card = (key: string, cx: number, cy: number, w: number, label: string, col: string, p: Piece, d = 0, mono = false) => (
    <div key={key} style={{position: 'absolute', left: cx - w / 2, top: cy - 34, width: w, height: 68, background: col, border: `4px solid ${C.ink}`, borderRadius: 14, boxShadow: `6px 6px 0 ${C.ink}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: mono ? 'Plex' : 'Archivo', fontWeight: 900, fontSize: mono ? 24 : 26, color: C.ink, opacity: on(p), transform: `scale(${pop(p, d)})`}}>{label}</div>
  );
  return (
    <div style={{position: 'absolute', left: x, top: y, width: 900, height: 620, transform: `scale(${sc})`, transformOrigin: '0 0'}}>
      {card('fo', 450, 330, 300, '📁 MapleInk', C.card, 'folder')}
      {card('f1', 210, 200, 330, 'business-instructions', C.card, 'files', 0, true)}
      {card('f2', 450, 120, 250, 'writing-style', C.card, 'files', 10, true)}
      {card('f3', 690, 200, 210, 'STATUS.md', C.card, 'files', 20, true)}
      {card('ru', 450, 420, 300, 'CLAUDE.md · rules', C.gold, 'rules')}
      {card('g', 90, 360, 160, 'Gmail', C.red, 'plugs')}
      {card('c', 90, 450, 160, 'Calendar', C.blue, 'plugs', 8)}
      {card('s1', 800, 330, 220, '/daily-brief', C.mint, 'skills', 0, true)}
      {card('s2', 800, 420, 220, '/draft-replies', C.mint, 'skills', 8, true)}
      {card('s3', 800, 510, 220, '/weekly-review', C.mint, 'skills', 16, true)}
      {card('ck', 450, 30, 300, '⏰ weekdays 7:49', C.card, 'clock')}
    </div>
  );
};
const PIECES_AT = (t: number): Record<Piece, number> => ({folder: t, files: t, rules: t, plugs: t, skills: t, clock: t});

// ---------- special scenes
const Title: React.FC<{f: number; s: ShotT}> = ({f, s}) => {
  const a = s.a, w = (x: string, n = 1) => resolve(s.beat, `w:${x}${n > 1 ? '#' + n : ''}`, a);
  const chip = (t: number, txt: string, i: number) => <Label key={i} x={1300 + (i - 1) * 360} y={720} text={txt} color={C.card} s={r(f, t, t + 9, BACK)} fs={30} />;
  return (
    <>
      <div style={{position: 'absolute', left: 820, top: 250, width: 1000, fontFamily: 'Archivo', fontWeight: 900, fontSize: 92, lineHeight: 1.02, color: C.ink, opacity: r(f, a + 6, a + 16), transform: `translateY(${(1 - r(f, a + 6, a + 18)) * 30}px)`}}>
        Build your AI<br /><span style={{fontFamily: 'Newsreader', fontStyle: 'italic', color: C.red, fontSize: 112}}>chief of staff</span>
      </div>
      {chip(w('paid'), 'Claude Pro', 0)}{chip(w('desktop'), 'Desktop app', 1)}{chip(w('Gmail'), 'Gmail + Calendar', 2)}
      <Label x={1320} y={860} text="No code · a few minutes" color={C.mint} s={r(f, w('code'), w('code') + 9, BACK)} fs={34} />
      <Label x={1320} y={960} text="Files: The Exact Lab" color={C.gold} s={r(f, w('Lab'), w('Lab') + 9, BACK)} fs={30} />
    </>
  );
};
const MapScene: React.FC<{f: number; s: ShotT}> = ({f, s}) => {
  const w = (x: string) => resolve(s.beat, `w:${x}`, s.a);
  const at: Record<Piece, number> = {folder: w('folder'), files: w('Three'), rules: w('rules'), plugs: w('Gmail'), skills: w('skills'), clock: w("That's")};
  const pulse = 1 + Math.sin(r(f, at.clock + 6, at.clock + 16) * Math.PI) * 0.04;
  const dimLate = f > s.b - 24 ? (['files'] as Piece[]) : 'all';
  return <MapView f={f} x={820} y={200} sc={1.15 * pulse} at={at} lit={dimLate} />;
};
const Recall: React.FC<{f: number; s: ShotT}> = ({f, s}) => {
  const n = s.recall ?? 0;
  if (f >= s.a + n) return null;
  const lit: Piece[] = s.beat === '12' ? ['plugs'] : s.beat === '17' ? ['skills'] : ['folder', 'files', 'rules', 'plugs', 'skills', 'clock'];
  const o = 1 - r(f, s.a + n - 6, s.a + n);
  return (
    <AbsoluteFill style={{background: C.paper, opacity: o, zIndex: 4}}>
      <MapView f={f} x={510} y={230} sc={1} at={PIECES_AT(-100)} lit={s.beat === '20' ? 'all' : lit} />
    </AbsoluteFill>
  );
};

const Split: React.FC<{f: number; s: ShotT}> = ({f, s}) => {
  const p = r(f, s.a, s.a + 12, BACK);
  const lab = (x: number, t: string, col: string) => <Label x={x} y={190} text={t} color={col} s={p} fs={36} />;
  const right = {...s, segs: s.segsR, cam: s.camR} as ShotT;
  return (
    <>
      <div style={{position: 'absolute', inset: 0, transform: `translateX(${(1 - p) * -900}px)`}}>
        <Footage s={s} f={f} card={SPL} segs={s.segs!} cams={s.cam} tilt={(1 - p) * -6} />
        <Overlays s={s} f={f} card={SPL} cams={s.cam} segs={s.segs} />
      </div>
      <div style={{position: 'absolute', inset: 0, transform: `translateX(${(1 - p) * 900}px)`}}>
        <Footage s={right} f={f} card={SPR} segs={s.segsR!} cams={s.camR} tilt={(1 - p) * 6} side="R" />
      </div>
      {lab(510, s.extra!.L, C.line)}{lab(1410, s.extra!.R, C.mint)}
      <Label x={960} y={880} text={<span>Same question: <span style={{fontFamily: 'Newsreader', fontStyle: 'italic'}}>“What should I focus on today?”</span></span>} color={C.card} s={r(f, s.a + 14, s.a + 24, BACK)} fs={40} />
      {s.id === 'S27' && f > s.b - 60 && <div style={{position: 'absolute', left: SPR.x - 14, top: SPR.y - 14, width: SPR.w + 28, height: SPR.h + 28, border: `7px solid ${C.mint}`, borderRadius: 30, opacity: r(f, s.b - 60, s.b - 50)}} />}
    </>
  );
};

const Rehook: React.FC<{f: number; s: ShotT}> = ({f, s}) => {
  const t = resolve(s.beat, 'w:inbox', s.a);
  const shake = f >= t ? Math.sin((f - t) * 1.4) * 5 * (1 - r(f, t, t + 16)) : 0;
  return (
    <>
      <div style={{position: 'absolute', left: 900, top: 330, fontFamily: 'Archivo', fontWeight: 900, fontSize: 110, color: C.ink, lineHeight: 1, opacity: r(f, s.a + 4, s.a + 12)}}>
        Now: your<br /><span style={{fontFamily: 'Newsreader', fontStyle: 'italic', color: C.red, fontSize: 140}}>inbox.</span>
      </div>
      <div style={{position: 'absolute', left: 1500, top: 600, fontSize: 170, transform: `rotate(${shake}deg) scale(${r(f, t - 4, t + 6, BACK)})`}}>{'✉️'}</div>
    </>
  );
};
const Demo: React.FC<{f: number; s: ShotT}> = ({f, s}) => (
  <>
    <div style={{position: 'absolute', inset: 0, filter: `blur(${lerp(12, 0, r(f, s.b - 14, s.b))}px)`, opacity: 0.55}}>
      <Footage s={s} f={f} card={CARD} segs={s.segs!} />
    </div>
    <Label x={960} y={480} text={<span>Demo business: <span style={{fontFamily: 'Newsreader', fontStyle: 'italic', color: C.red}}>Maple &amp; Ink</span></span>} color={C.card} s={r(f, s.a + 4, s.a + 14, BACK)} fs={64} />
    <Label x={960} y={600} text="Alex · printable planners + design work" color={C.soft} s={r(f, s.a + 12, s.a + 22, BACK)} fs={32} />
    {(() => { const t1 = resolve(s.beat, 'w:purpose', s.a), t2 = resolve(s.beat, 'w:proof', s.a);
      return <>
        <Label x={960} y={760} text="Set to never send email (on purpose)" color={C.orange} s={r(f, t1, t1 + 9, BACK)} fs={38} rot={-2} />
        <Label x={960} y={880} text={'"0 sent" = proof it follows your rules'} color={C.mint} s={r(f, t2, t2 + 9, BACK)} fs={34} rot={1} />
      </>; })()}
  </>
);
const Catches: React.FC<{f: number; s: ShotT}> = ({f, s}) => {
  const w = (x: string) => resolve(s.beat, `w:${x}`, s.a);
  return (
    <>
      <div style={{position: 'absolute', inset: 0, filter: 'blur(10px)', opacity: 0.35}}><Footage s={s} f={f} card={PRES} segs={s.segs!} /></div>
      <Label x={1320} y={420} text="⚠ Laptop awake + Claude app open at 7:49" color={C.gold} s={r(f, w('laptop'), w('laptop') + 9, BACK)} fs={34} />
      <Label x={1320} y={600} text="⚠ Open the task once: allow the folder" color={C.gold} s={r(f, w('open'), w('open') + 9, BACK)} fs={34} />
    </>
  );
};
const Outro: React.FC<{f: number; s: ShotT}> = ({f, s}) => {
  const w = (x: string) => resolve(s.beat, `w:${x}`, s.a);
  return (
    <>
      <MapView f={f} x={900} y={140} sc={0.85} at={PIECES_AT(s.a - 30)} lit="all" />
      <Label x={1290} y={760} text="Everything I typed + 3 skills + ready-made files" color={C.card} s={r(f, w('Everything'), w('Everything') + 9, BACK)} fs={30} />
      <Label x={1290} y={860} text="→ The Exact Lab · link in the description" color={C.gold} s={r(f, w('Lab'), w('Lab') + 9, BACK)} fs={34} />
    </>
  );
};

// ---------- main
export const COS: React.FC = () => {
  const f = useCurrentFrame();
  const s = SHOT_T.find((x) => f >= x.a && f < x.b) ?? SHOT_T[SHOT_T.length - 1];
  const endCard = f >= SHOT_T[SHOT_T.length - 1].b;
  // sage mode
  const fullShots = SHOT_T.filter((x) => x.sage === 'full');
  const fullNow = !endCard && s.sage === 'full';
  let cornerOn = 0;
  if (!endCard && (s.sage === 'corner' || s.sage === 'corner-then-hidden')) {
    let on = s.sage === 'corner';
    if (s.sage === 'corner-then-hidden') { const plan = planSegs(s.segs!, s.b - s.a); const cur = srcAt(plan, f - s.a); const fitDone = plan.findIndex((g) => g.sp > 1.6); on = fitDone >= 0 && f - s.a < plan[fitDone].from + plan[fitDone].dur; }
    cornerOn = on ? r(f, s.a, s.a + 10, BACK) : 0;
  }
  return (
    <AbsoluteFill style={{background: C.paper, backgroundImage: `radial-gradient(${C.rule} 2.2px, transparent 2.6px)`, backgroundSize: '48px 48px', overflow: 'hidden'}}>
      <Fonts />
      {BEATS.map((id) => <Sequence key={id} from={beatT[id].vo} layout="none"><Audio src={staticFile(LINE[id].file)} /></Sequence>)}
      <Sequence from={0} layout="none"><Audio src={staticFile('cosv/cos_sfx.wav')} /></Sequence>
      {!endCard && s.layout === 'card' && <><Footage s={s} f={f} card={CARD} segs={s.segs!} cams={s.cam} blurMenus={!!s.extra?.blurMenus} /><Overlays s={s} f={f} card={CARD} cams={s.cam} segs={s.segs} /></>}
      {!endCard && s.layout === 'presenter' && <><Footage s={s} f={f} card={PRES} segs={s.segs!} cams={s.cam} /><Overlays s={s} f={f} card={PRES} cams={s.cam} segs={s.segs} /></>}
      {!endCard && s.layout === 'split' && <Split f={f} s={s} />}
      {!endCard && s.layout === 'title' && <Title f={f} s={s} />}
      {!endCard && s.layout === 'map' && <MapScene f={f} s={s} />}
      {!endCard && s.layout === 'demo' && <Demo f={f} s={s} />}
      {!endCard && s.layout === 'rehook' && <Rehook f={f} s={s} />}
      {!endCard && s.layout === 'catches' && <Catches f={f} s={s} />}
      {!endCard && s.layout === 'outro' && <Outro f={f} s={s} />}
      {!endCard && s.recall && <Recall f={f} s={s} />}
      {fullShots.map((x) => (f >= x.a - 2 && f < x.b + 12 ? <SagePresenter key={x.id} f={f} s={x} inAt={x.a} outAt={x.b + 10} /> : null))}
      {endCard && <SagePresenter f={f} s={SHOT_T[SHOT_T.length - 1]} inAt={SHOT_T[SHOT_T.length - 1].b} outAt={TOTAL + 20} />}
      <SageCorner f={f} s={s} on={cornerOn} />
      {!endCard && <Chip f={f} />}
    </AbsoluteFill>
  );
};

export const COSHQ: React.FC = () => (
  <AbsoluteFill style={{background: '#E9E5DA'}}>
    <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transform: 'scale(1.3333333333)', transformOrigin: '0 0'}}><COS /></div>
  </AbsoluteFill>
);
