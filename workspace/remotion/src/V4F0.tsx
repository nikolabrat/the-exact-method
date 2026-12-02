// V-4 first-5-seconds prototype (timings estimated before voice; replaced by forced alignment in the build)
import React from 'react';
import {AbsoluteFill, Easing, Img, interpolate, OffthreadVideo, Sequence, staticFile, useCurrentFrame} from 'remotion';

const C = {paper: '#E9E5DA', ink: '#181714', muted: '#7A7468', red: '#D9534A', pink: '#E8175D', card: '#FCFBF7', line: '#CFC8B8'};
const OUT = Easing.bezier(0.42, 0, 0.18, 1);
const IO = Easing.bezier(0.65, 0, 0.35, 1);
const r = (f: number, a: number, b: number, e = OUT) => interpolate(f, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: e});
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

// estimated word timings (frames)
const W = {stop: 0, typing: 8, make: 16, it: 22, look: 26, prof: 31, profEnd: 46, paste: 54, a: 62, ban: 65, list: 72, instead: 80, end: 100, cut: 114, item1: 118};
const CUT = W.cut;

type Pose = 's-finger' | 's-present' | 's-point' | 's-check' | 's-think';
const MOUTHX: Record<Pose, number> = {'s-check': 169.0, 's-finger': 205.5, 's-point': 329.5, 's-present': 347.5, 's-think': 156.5};
const talking = (f: number) => (f < W.end ? 1 : f >= W.item1 && f < 150 ? 1 : 0);
const mouthLv = (f: number) => (talking(f) ? [2, 1, 0, 1, 2, 1][Math.floor(f / 2) % 6] : 0);

const Sage: React.FC<{f: number; pose: Pose; x: number; top: number; k: number; popAt: number}> = ({f, pose, x, top, k, popAt}) => {
  const lv = mouthLv(f);
  const src = lv === 0 ? `sage/${pose}.png` : lv === 1 ? `sage/${pose}-mid.png` : `sage/${pose}-open.png`;
  const d = f - popAt;
  const pop = d >= 0 && d < 6 ? 0.03 * (1 - d / 6) : 0;
  const breathe = Math.sin((2 * Math.PI * f) / 75);
  return (
    <div style={{position: 'absolute', left: x - MOUTHX[pose] * k, top: top + breathe * 3, transformOrigin: `${MOUTHX[pose] * k}px 300px`, transform: `scale(${1 + pop})`}}>
      <Img src={staticFile(src)} style={{height: 1121 * k}} />
    </div>
  );
};

const CHUNKS: [number, string[], number[]][] = [
  [0, ['Stop', 'typing'], [W.stop, W.typing]],
  [W.make, ['make', 'it', 'look'], [W.make, W.it, W.look]],
  [W.prof, ['professional.'], [W.prof]],
  [W.paste, ['Paste', 'a', 'ban'], [W.paste, W.a, W.ban]],
  [W.list, ['list', 'instead.'], [W.list, W.instead]],
  [W.item1, ['Shadows', 'on', 'every'], [W.item1, W.item1 + 9, W.item1 + 14]],
];
const Caption: React.FC<{f: number}> = ({f}) => {
  let ci = 0;
  CHUNKS.forEach(([s], i) => { if (f >= s) ci = i; });
  const [, words, starts] = CHUNKS[ci];
  return (
    <div style={{position: 'absolute', left: 30, width: 600, top: 950, textAlign: 'left', fontFamily: 'Archivo', fontWeight: 800, fontSize: 64, lineHeight: 1.1}}>
      {words.map((w, i) => {
        const on = f >= starts[i] && (i === words.length - 1 || f < starts[i + 1]);
        return (
          <span key={i} style={{display: 'inline-block', margin: '0 6px', padding: '2px 10px', borderRadius: 8, background: on ? C.pink : 'transparent', color: '#fff', WebkitTextStroke: on ? '0px' : '10px #181714', paintOrder: 'stroke fill'}}>{w}</span>
        );
      })}
    </div>
  );
};

const ITEMS = ['Shadows on boxes', 'Glows, dark edges', 'Icon grids', 'Nothing moving', 'Text parked on top', 'Flashes, black cuts', 'Glitch transitions', 'One-speed zooms', 'Fake colour filters', 'Tweet-screenshot reviews', 'Two bright buttons', 'A whoosh per landing', 'Voice cut mid-word'];

const List: React.FC<{f: number}> = ({f}) => (
  <div style={{position: 'absolute', left: 44, top: 1040}}>
    {ITEMS.map((it, i) => {
      const slot = r(f, 56 + i * 2, 66 + i * 2); // slot lines draw at "Paste a ban list"
      const filled = i === 0 && f >= W.item1;
      const ip = r(f, W.item1, W.item1 + 6);
      return (
        <div key={i} style={{height: 31, display: 'flex', alignItems: 'center', fontFamily: 'Archivo', fontSize: 28}}>
          <span style={{width: 48, fontWeight: 700, color: filled ? C.ink : C.muted}}>{i + 1}.</span>
          <div style={{position: 'relative', height: 31, width: 420}}>
            <div style={{position: 'absolute', left: 0, top: 24, height: 3, width: 280 * slot * (1 - ip * (filled ? 1 : 0)), background: C.line, borderRadius: 2}} />
            {filled && <span style={{position: 'absolute', left: 0, top: 2, fontWeight: 800, color: C.ink, opacity: ip, transform: `translateX(${(1 - ip) * -14}px)`}}>{it}</span>}
          </div>
        </div>
      );
    })}
  </div>
);

// hand-drawn strike (SVG path draw)
const Strike: React.FC<{p: number; w: number}> = ({p, w}) => (
  <svg width={w + 40} height={60} style={{position: 'absolute', left: -20, top: 22, overflow: 'visible'}}>
    <path d={`M4 34 C ${w * 0.3} 26, ${w * 0.6} 40, ${w + 30} 24`} stroke={C.red} strokeWidth={9} fill="none" strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} />
  </svg>
);
const Ring: React.FC<{p: number}> = ({p}) => (
  <svg width={360} height={300} style={{position: 'absolute', left: 110, top: 50, overflow: 'visible'}}>
    <path d="M190 20 C 300 18, 350 120, 300 220 C 250 300, 80 290, 40 200 C 0 110, 70 30, 200 26" stroke={C.red} strokeWidth={8} fill="none" strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} />
  </svg>
);

export const V4F0: React.FC = () => {
  const f = useCurrentFrame();
  const pre = f < CUT;
  // camera: eased push before the cut, new framing after (hard cut like the reference)
  const cam = pre ? 1 + 0.035 * r(f, 0, CUT, IO) : 1.06 + 0.02 * r(f, CUT, CUT + 60, OUT);
  const strike = r(f, W.prof + 2, W.prof + 12);
  const ring = r(f, W.instead - 2, W.instead + 16);
  const titleSwap = r(f, CUT, CUT + 6);
  const pose: Pose = f < W.paste - 3 ? 's-finger' : f < CUT ? 's-think' : 's-check';
  const popAt = f < W.paste - 3 ? -99 : f < CUT ? W.paste - 3 : CUT;
  return (
    <AbsoluteFill style={{background: C.paper, overflow: 'hidden'}}>
      <style>{`@font-face{font-family:Archivo;src:url(${staticFile('archivo-variable.woff2')}) format('woff2');font-weight:100 900}
@font-face{font-family:Newsreader;src:url(${staticFile('newsreader-variable.woff2')}) format('woff2');font-weight:200 800;font-style:normal italic}`}</style>
      <AbsoluteFill style={{transform: `scale(${cam})`, transformOrigin: '600px 900px'}}>
        {/* the screen behind Sage: Claude's real output on frame 0 */}
        <div style={{position: 'absolute', left: 90, top: 420, width: 900, height: 506, borderRadius: 20, overflow: 'hidden', background: '#000', outline: `6px solid ${C.ink}`}}>
          {pre ? (
            <Sequence from={0}><OffthreadVideo src={staticFile('v4runC.mp4')} startFrom={45} muted style={{width: '100%', height: '100%', objectFit: 'cover'}} /></Sequence>
          ) : (
            <AbsoluteFill style={{background: C.card, alignItems: 'center', justifyContent: 'center', fontFamily: 'Archivo', fontWeight: 800, fontSize: 40, color: C.muted}}>[item 1 example: cards with heavy shadows]</AbsoluteFill>
          )}
          {pre && (
            <div style={{position: 'absolute', left: 16, top: 16, padding: '8px 16px', borderRadius: 10, background: C.card, fontFamily: 'Archivo', fontWeight: 700, fontSize: 26, color: C.ink}}>Claude, today: “make it look professional”</div>
          )}
          {pre && <Ring p={ring} />}
        </div>
        <Sage f={f} pose={pose} x={830} top={905} k={1.32} popAt={popAt} />
        <List f={f} />
        <Caption f={f} />
      </AbsoluteFill>
      {/* title stays out of the camera push so it reads on frame 0 */}
      <div style={{position: 'absolute', left: 0, right: 0, top: 236, textAlign: 'center', color: C.ink}}>
        {titleSwap < 1 && (
          <div style={{opacity: 1 - titleSwap, fontFamily: 'Newsreader', fontStyle: 'italic', fontSize: 80, lineHeight: 1.02}}>
            Stop typing<br />
            “make it look <span style={{position: 'relative', display: 'inline-block'}}>professional<span style={{position: 'absolute', left: 0, top: -10, width: '100%'}}><Strike p={strike} w={400} /></span></span>”
          </div>
        )}
        {titleSwap > 0 && (
          <div style={{position: 'absolute', left: 0, right: 0, top: 0, opacity: titleSwap, fontFamily: 'Archivo', fontWeight: 800, fontSize: 62, lineHeight: 1.08}}>13 things that make<br />a video look AI-made</div>
        )}
      </div>
    </AbsoluteFill>
  );
};
