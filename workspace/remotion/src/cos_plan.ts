// CoS YouTube video: the whole edit as data. Renderer = COS.tsx. SFX events = dumpEvents().
// Coordinates: footage boxes are SOURCE pixels (1920x1080 screen recording). xy for labels/stamps = FRAME pixels.
import LINES from './cos_lines.json';
import OCR from './cos_anchors.json';

export const FPS = 30;
export type Box = [number, number, number, number];
export type At = number | string; // frame offset in shot, 'w:word' (first match in the beat's line, after the previous 'w:' ref), 'w:word#2', or 's:1.5' (sec in shot)
export type Seg = {clip: string; a: number; b: number; sp?: number; fit?: boolean; freeze?: boolean; until?: At; untilF?: number};
export type Cam = {at: At; box: Box | 'full' | string};
export type Ov =
  | {k: 'pin'; at: At; until?: At; p: Box | string; n: number; label?: string}
  | {k: 'hl'; at: At; until?: At; box: Box | string; dim?: boolean; color?: string}
  | {k: 'scr'; at: At; box: Box | string; color?: string; until?: At}
  | {k: 'stamp'; at: At; xy: [number, number]; p?: string | Box; text: string; color?: string; rot?: number; fs?: number; until?: At; big?: boolean}
  | {k: 'label'; at: At; xy: [number, number]; text: string; color?: string; until?: At; fs?: number}
  | {k: 'tick'; at: At; p: Box | string; until?: At}
  | {k: 'click'; at: At; p: Box | string}
  | {k: 'tag'; at: At; box: Box | string; text: string; until?: At};
export type Layout = 'card' | 'presenter' | 'split' | 'title' | 'map' | 'demo' | 'rehook' | 'catches' | 'outro' | 'end';
export type Shot = {
  id: string; beat: string; from?: At; // shot starts at this point of its beat (default 0)
  layout: Layout; sage: 'full' | 'corner' | 'hidden' | 'corner-then-hidden';
  segs?: Seg[]; segsR?: Seg[]; // R = right panel in split
  cam?: Cam[]; camR?: Cam[]; ov?: Ov[];
  recall?: number; // system-map recall card for N frames at start (lights piece)
  blurSrc?: Box[]; // extra static blur boxes in source px
  extra?: Record<string, any>;
};

// ---- anchors from OCR (source px). Fallback boxes keep the edit working if OCR missed one.
const ANC = OCR as unknown as Record<string, Record<string, {t: number; a: number; b: number; box: Box}[]>>;
// time-aware: the hit visible at source time t (else the nearest one)
export const anchor = (ref: string, fb?: Box, t?: number): Box => {
  const i = ref.indexOf(':'); const clip = ref.slice(0, i), ph = ref.slice(i + 1);
  const hits = ANC[clip]?.[ph];
  if (hits && hits.length) {
    if (t === undefined) return hits[0].box;
    const inside = hits.filter((h) => t >= h.a - 0.3 && t <= h.b + 0.3);
    const pool = inside.length ? inside : hits;
    return pool.reduce((best, h) => (Math.abs(h.t - t) < Math.abs(best.t - t) ? h : best)).box;
  }
  if (fb) return fb;
  return [600, 300, 700, 120];
};

// ---- chapters
export const CHAPTERS: {from: string; title: string; color: string}[] = [
  {from: '01', title: 'What it does', color: '#D9534A'},
  {from: '04', title: 'One folder, three files', color: '#F2B632'},
  {from: '12', title: 'Connect Gmail + Calendar safely', color: '#8FB8E8'},
  {from: '17', title: 'Build the three skills', color: '#6BE0A0'},
  {from: '20', title: 'Run it: brief + drafts', color: '#D97757'},
  {from: '23', title: 'Put it on autopilot', color: '#2F7A52'},
  {from: '25', title: 'Weekly review + before/after', color: '#D9534A'},
];

// ---- per-beat timing knobs: lead (frames before the voice), tail (hold after the voice)
const LEAD: Record<string, number> = {'01': 4, '12': 26, '17': 26, '20': 26, '04': 10, '11': 8};
const TAIL: Record<string, number> = {'01': 6, '02': 40, '03': 14, '04': 30, '07': 30, '08': 24, '09': 30, '10': 20, '15': 24, '16': 36, '19': 30, '21': 45, '22': 45, '24': 20, '26': 50, '27': 45};

// ---- footage clip lengths (s)
export const CLIPLEN: Record<string, number> = {b01: 26.8, b02a: 46.8, b02b: 23.0, b03: 53.7, b04: 47.8, b05: 20.7, cal: 19.4, gconn: 24.4, gok: 9.2, cconn: 28.0, cok: 7.4, calq: 50.4, inbox: 6.5, lock: 6.7, skills: 115.0, skshow: 27.3, brief: 73.6, drafts: 67.7, sched: 40.4, weekly: 76.5, after: 15.5};

// ---- shots
const DEVICE: Box = [1650, 120, 270, 360]; // right panel "Used in this session" device row band (refined from OCR blur ranges)
export const SHOTS: Shot[] = [
  // CH1
  {id: 'S01', beat: '01', layout: 'card', sage: 'hidden',
    segs: [{clip: 'brief', a: 55, b: 64, sp: 1, fit: true}],
    cam: [{at: 0, box: 'brief:TOP 3'}, {at: 'w:calendar', box: 'brief:NEEDS YOU'}],
    ov: [{k: 'pin', at: 20, until: 'w:calendar', p: 'brief:TOP 3', n: 1, label: 'what matters'}]},
  {id: 'S02', beat: '01', from: 'w:writes#2', layout: 'card', sage: 'hidden',
    segs: [{clip: 'drafts', a: 66.0, b: 67.7, fit: true}],
    cam: [{at: 0, box: 'full'}, {at: 8, box: 'drafts:Sam'}],
    ov: [{k: 'hl', at: 26, box: 'drafts:Sam'}, {k: 'stamp', at: 'w:never', xy: [1300, 760], text: '0 emails sent', color: '#2F7A52', rot: -4, fs: 56}]},
  {id: 'S03', beat: '02', layout: 'split', sage: 'hidden',
    segs: [{clip: 'b01', a: 18, b: 26.8, fit: true}], segsR: [{clip: 'after', a: 8, b: 15.5, fit: true}],
    cam: [{at: 0, box: 'b01:can\'t see'}], camR: [{at: 0, box: 'after:Reply to Sam'}],
    extra: {L: 'plain Claude', R: 'my chief of staff'},
    ov: [{k: 'scr', at: 'w:nothing', box: 'b01:can\'t see', color: '#D9534A'}]},
  {id: 'S04', beat: '03', layout: 'title', sage: 'full'},
  // CH2
  {id: 'S05', beat: '04', layout: 'map', sage: 'full'},
  {id: 'S06', beat: '05', layout: 'demo', sage: 'corner', segs: [{clip: 'b02a', a: 0.4, b: 0.5, freeze: true}]},
  {id: 'S07', beat: '06', layout: 'card', sage: 'corner-then-hidden',
    segs: [{clip: 'b02a', a: 0.5, b: 3.3, until: 'w:ask'}, {clip: 'b02a', a: 3.3, b: 26, fit: true}, {clip: 'b02a', a: 26, b: 46.5}],
    cam: [{at: 0, box: [470, 490, 1080, 420]}, {at: 'w:ask', box: 'full'}, {at: 'w:people', box: 'b02a:Priya'}],
    ov: [{k: 'hl', at: 15, until: 'w:ask', box: [470, 490, 1080, 420], color: '#F2B632'}, {k: 'label', at: 20, until: 'w:ask', xy: [1180, 300], text: 'my messy notes', color: '#F2B632'}]},
  {id: 'S08', beat: '07', layout: 'card', sage: 'hidden',
    segs: [{clip: 'b02a', a: 38, b: 46.5, fit: true}],
    cam: [{at: 0, box: 'b02a:Priya'}],
    ov: [{k: 'pin', at: 'w:Priya', p: 'b02a:Priya', n: 1, label: '13 days late'}, {k: 'pin', at: 'w:restock', p: 'b02a:Etsy restock', n: 2, label: 'due Thursday'}]},
  {id: 'S09', beat: '08', layout: 'card', sage: 'corner-then-hidden',
    segs: [{clip: 'b03', a: 0.5, b: 2.5, until: 'w:study'}, {clip: 'b03', a: 2.5, b: 23, fit: true, until: 'w:picks'}, {clip: 'b03', a: 38, b: 38.1, until: 'w:sign'}, {clip: 'b03', a: 48, b: 48.1}],
    cam: [{at: 0, box: [130, 620, 1230, 330]}, {at: 'w:study', box: 'full'}, {at: 'w:picks', box: [560, 340, 1060, 500]}, {at: 'w:sign', box: [560, 560, 1060, 330]}],
    ov: [{k: 'hl', at: 'w:short', until: 'w:Hi', box: [570, 458, 900, 90]}, {k: 'hl', at: 'w:Hi', until: 'w:sign', box: [570, 564, 1000, 160]}, {k: 'scr', at: 'w:Alex', box: [572, 612, 170, 38], color: '#6BE0A0'}, {k: 'label', at: 'w:Every', xy: [1430, 985], text: 'every draft follows this', color: '#6BE0A0'}]},
  {id: 'S10', beat: '09', layout: 'card', sage: 'corner-then-hidden',
    segs: [{clip: 'b04', a: 0.5, b: 2.0, until: 'w:paragraph'}, {clip: 'b04', a: 2, b: 20, fit: true, until: 'w:today'}, {clip: 'b04', a: 40, b: 40.1, until: 'w:log'}, {clip: 'b04', a: 45, b: 45.1}],
    cam: [{at: 0, box: [130, 620, 1230, 330]}, {at: 'w:paragraph', box: 'full'}, {at: 'w:today', box: [590, 340, 1000, 560]}, {at: 'w:log', box: [590, 430, 1000, 330]}],
    ov: [{k: 'hl', at: 'w:today', until: 'w:overdue', box: [600, 432, 200, 42]}, {k: 'hl', at: 'w:overdue', until: 'w:waiting', box: [600, 747, 230, 42]}, {k: 'hl', at: 'w:waiting', until: 'w:log', box: [600, 852, 230, 42]}, {k: 'hl', at: 'w:log', box: [600, 653, 130, 42]}, {k: 'label', at: 'w:memory', xy: [1430, 985], text: 'the memory of the system', color: '#F2B632'}]},
  {id: 'S11', beat: '10', layout: 'card', sage: 'corner',
    segs: [{clip: 'b05', a: 0.5, b: 2.5}, {clip: 'b05', a: 2.5, b: 14, fit: true}, {clip: 'b05', a: 14, b: 20.6}],
    cam: [{at: 0, box: [130, 620, 1230, 330]}, {at: 'w:three', box: 'full'}, {at: 'w:saves', box: 'b05:CLAUDE.md'}],
    ov: [{k: 'hl', at: 'w:saves', box: 'b05:CLAUDE.md'}, {k: 'stamp', at: 'w:checks', xy: [1420, 300], text: 'CLAUDE.md', color: '#181714', rot: -5, fs: 44}]},
  {id: 'S12', beat: '11', layout: 'rehook', sage: 'full'},
  // CH3
  {id: 'S13', beat: '12', layout: 'card', sage: 'hidden', recall: 20,
    segs: [{clip: 'cal', a: 0, b: 19.4, fit: true}],
    cam: [{at: 0, box: [560, 120, 1360, 820]}],
    ov: [{k: 'pin', at: 'w:focus', p: 'cal:Focus', n: 1, label: 'focus'}, {k: 'pin', at: 'w:Jordan', p: 'cal:Jordan', n: 2, label: 'Jordan'}, {k: 'pin', at: 'w:Etsy', p: 'cal:DEADLINE', n: 3, label: 'restock'}, {k: 'pin', at: 'w:printer', p: 'cal:Pinewood', n: 4, label: 'printer'}]},
  {id: 'S14', beat: '13', layout: 'card', sage: 'hidden',
    segs: [{clip: 'inbox', a: 0, b: 6.4, freeze: true}],
    cam: [{at: 0, box: [380, 230, 1560, 380]}],
    ov: [{k: 'pin', at: 'w:client', p: 'inbox:Jordan Reyes', n: 1}, {k: 'pin', at: 'w:refund', p: 'inbox:Hannah Brooks', n: 2}, {k: 'pin', at: 'w:quote', p: 'inbox:Dana', n: 3}, {k: 'pin', at: 'w:assistant', p: 'inbox:Sam', n: 4}, {k: 'tag', at: 'w:newsletter', box: 'inbox:PaperCraft Weekly', text: 'noise'}]},
  {id: 'S15', beat: '14', layout: 'card', sage: 'corner',
    segs: [{clip: 'gconn', a: 0, b: 21, fit: true}, {clip: 'gok', a: 0, b: 3}, {clip: 'cok', a: 0, b: 2.5}],
    cam: [{at: 0, box: 'full'}],
    extra: {blurMenus: true},
    ov: []},
  {id: 'S16', beat: '15', layout: 'card', sage: 'hidden',
    segs: [{clip: 'calq', a: 0.5, b: 2.5}, {clip: 'calq', a: 2.5, b: 38, fit: true}, {clip: 'calq', a: 38, b: 50.3}],
    cam: [{at: 0, box: [130, 620, 1230, 330]}, {at: 'w:all', box: [380, 150, 1150, 560]}, {at: 'w:flags', box: 'calq:match'}],
    ov: [{k: 'scr', at: 'w:flags', box: 'calq:match', color: '#D9534A'}]},
  {id: 'S17', beat: '16', layout: 'presenter', sage: 'full',
    segs: [{clip: 'lock', a: 0, b: 3.5, sp: 0.55}, {clip: 'lock', a: 3.5, b: 3.6, freeze: true}],
    cam: [{at: 0, box: 'full'}, {at: 'w:set', box: [190, 440, 760, 520]}, {at: 'w:Drafts', box: [190, 120, 760, 180]}],
    ov: [
      {k: 'stamp', at: 'w:send', xy: [0, 0], p: [640, 900, 200, 34], text: 'BLOCKED', color: '#D9534A', rot: -5, big: true, until: 'w:Drafts'},
      {k: 'stamp', at: 'w:reply', xy: [0, 0], p: [640, 828, 200, 34], text: 'BLOCKED', color: '#D9534A', rot: 2, big: true, until: 'w:Drafts'},
      {k: 'stamp', at: 'w:forward', xy: [0, 0], p: [640, 466, 200, 34], text: 'BLOCKED', color: '#D9534A', rot: 5, big: true, until: 'w:Drafts'},
      {k: 'label', at: 'w:approve', xy: [1320, 860], text: '✓ drafts, with my OK', color: '#6BE0A0'},
      {k: 'label', at: 'w:sure', xy: [1320, 960], text: 'It can\'t send.', color: '#181714'}]},
  // CH4
  {id: 'S18', beat: '17', layout: 'card', sage: 'corner', recall: 20,
    segs: [{clip: 'skills', a: 0.5, b: 3.5}, {clip: 'skills', a: 3.5, b: 68, fit: true}],
    cam: [{at: 0, box: [130, 620, 1230, 330]}, {at: 'w:each', box: 'full'}],
    ov: [{k: 'label', at: 'w:daily', xy: [1340, 520], text: '/daily-brief', color: '#6BE0A0'}, {k: 'label', at: 'w:draft', xy: [1340, 600], text: '/draft-replies', color: '#6BE0A0'}, {k: 'label', at: 'w:weekly', xy: [1340, 680], text: '/weekly-review', color: '#6BE0A0'}]},
  {id: 'S19', beat: '18', layout: 'card', sage: 'hidden',
    segs: [{clip: 'skills', a: 70, b: 98, fit: true}],
    cam: [{at: 0, box: 'skills:/daily-brief'}],
    ov: [{k: 'tick', at: 'w:save', p: 'skills:/daily-brief'}, {k: 'label', at: 'w:installed', xy: [1430, 985], text: '3 skills installed', color: '#6BE0A0'}]},
  {id: 'S20', beat: '19', layout: 'card', sage: 'hidden',
    segs: [{clip: 'skshow', a: 0, b: 3}, {clip: 'skshow', a: 6, b: 27.2, fit: true}],
    cam: [{at: 0, box: [100, 30, 1300, 250]}, {at: 'w:inside', box: 'skshow:Read the folder'}, {at: 'w:format', box: 'skshow:Reply in this format'}],
    ov: [{k: 'label', at: 'w:zipped', until: 'w:inside', xy: [1300, 500], text: 'shareable .zip files', color: '#F2B632'}, {k: 'hl', at: 'w:read', box: 'skshow:Read the folder'}, {k: 'hl', at: 'w:format', box: 'skshow:Reply in this format'}, {k: 'hl', at: 'w:never', box: 'skshow:Rules'}]},
  // CH5
  {id: 'S21', beat: '20', layout: 'card', sage: 'corner', recall: 20,
    segs: [{clip: 'brief', a: 3.5, b: 50, fit: true}],
    cam: [{at: 0, box: [900, 80, 900, 300]}, {at: 'w:loads', box: [1560, 60, 360, 260]}],
    ov: [{k: 'label', at: 'w:loads', xy: [1220, 420], text: 'loads the skill itself', color: '#6BE0A0'}]},
  {id: 'S22', beat: '21', layout: 'card', sage: 'hidden',
    segs: [{clip: 'brief', a: 59.5, b: 59.7, freeze: true}],
    cam: [{at: 0, box: 'brief:TOP 3'}],
    ov: [{k: 'pin', at: 'w:logos', p: 'brief:TOP 3', n: 1, label: 'logos'}, {k: 'pin', at: 'w:Sam', p: [150, 330, 40, 40], n: 2, label: 'Sam'}, {k: 'pin', at: 'w:refund', p: [150, 385, 40, 40], n: 3, label: 'refund'}]},
  {id: 'S22b', beat: '21', from: 'w:schedule', layout: 'card', sage: 'hidden',
    segs: [{clip: 'brief', a: 63.1, b: 63.3, freeze: true}],
    cam: [{at: 0, box: [110, 85, 1000, 140]}, {at: 'w:needs', box: [110, 190, 1000, 280]}, {at: 'w:overdue', box: [110, 470, 1000, 150]}, {at: 'w:heads', box: [110, 640, 1300, 240]}],
    ov: [{k: 'scr', at: 'w:overdue', box: [540, 580, 190, 34], color: '#D9534A'}, {k: 'hl', at: 'w:Thursday', box: [140, 680, 1300, 60], color: '#D97757'}, {k: 'label', at: 'w:missed', xy: [1430, 985], text: 'I\'d have missed this', color: '#D97757'}]},
  {id: 'S23', beat: '22', layout: 'card', sage: 'corner-then-hidden',
    segs: [{clip: 'drafts', a: 0.5, b: 45, fit: true}, {clip: 'drafts', a: 45, b: 60}, {clip: 'drafts', a: 66.0, b: 67.7}],
    cam: [{at: 0, box: 'full'}, {at: 'w:three', box: 'drafts:DRAFTS READY'}, {at: 'w:skipped', box: 'drafts:Not drafted'}, {at: 'w:Gmail', box: 'drafts:Sam'}],
    ov: [{k: 'label', at: 'w:decide', until: 'w:skipped', xy: [1430, 985], text: 'only you decide these', color: '#F2B632'}, {k: 'stamp', at: 'w:zero', xy: [1350, 760], text: '3 drafts · 0 sent', color: '#2F7A52', rot: -4, fs: 52}]},
  // CH6
  {id: 'S24', beat: '23', layout: 'card', sage: 'corner',
    segs: [{clip: 'sched', a: 0.5, b: 2.5}, {clip: 'sched', a: 2.5, b: 29, fit: true}, {clip: 'sched', a: 29, b: 33}],
    cam: [{at: 0, box: [130, 620, 1230, 330]}, {at: 'w:automatic', box: 'full'}, {at: 'w:set', box: 'sched:7:49'}],
    ov: [{k: 'scr', at: 'w:seven', box: 'sched:7:49', color: '#6BE0A0'}]},
  {id: 'S25', beat: '24', layout: 'catches', sage: 'full', segs: [{clip: 'sched', a: 33, b: 40.3, fit: true}]},
  // CH7
  {id: 'S26', beat: '25', layout: 'card', sage: 'hidden',
    segs: [{clip: 'weekly', a: 0.5, b: 66, fit: true}, {clip: 'weekly', a: 66, b: 76.4}],
    cam: [{at: 0, box: 'full'}, {at: 'w:money', box: 'weekly:MONEY'}, {at: 'w:next', box: 'weekly:NEXT WEEK'}],
    ov: [{k: 'pin', at: 'w:owed', p: 'weekly:Owed', n: 1, label: 'added up for me'}]},
  {id: 'S27', beat: '26', layout: 'split', sage: 'hidden',
    segs: [{clip: 'b01', a: 4, b: 26.8, fit: true}], segsR: [{clip: 'after', a: 0, b: 15.5, fit: true}],
    cam: [{at: 0, box: 'full'}, {at: 'w:Before', box: 'b01:can\'t see'}], camR: [{at: 0, box: 'full'}, {at: 'w:Now', box: 'after:Reply to Sam'}],
    extra: {L: 'before', R: 'after'}},
  {id: 'S28', beat: '27', layout: 'outro', sage: 'full'},
];

// ---- timeline
type LineJ = {id: string; file: string; dur_s: number; words: {w: string; s: number; e: number}[]};
export const LINE: Record<string, LineJ> = Object.fromEntries((LINES as LineJ[]).map((l) => [l.id, l]));
export const BEATS = (LINES as LineJ[]).map((l) => l.id);
export type BeatT = {id: string; start: number; vo: number; end: number};
export const beatT: Record<string, BeatT> = {};
let cur = 0;
for (const id of BEATS) {
  const lead = LEAD[id] ?? 6, tail = TAIL[id] ?? 14;
  const vo = cur + lead;
  const end = vo + Math.round(LINE[id].dur_s * FPS) + tail;
  beatT[id] = {id, start: cur, vo, end};
  cur = end;
}
export const END_CARD = 100;
export const TOTAL = cur + END_CARD;

const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9:'\-]/g, '');
// resolve At inside a beat -> absolute frame
export const resolve = (beat: string, at: At, shotStart: number): number => {
  if (typeof at === 'number') return shotStart + at;
  if (at.startsWith('s:')) return shotStart + Math.round(parseFloat(at.slice(2)) * FPS);
  const [w, nth] = at.slice(2).split('#');
  const words = LINE[beat].words;
  let k = 0;
  for (const x of words) {
    if (norm(x.w).startsWith(norm(w))) { k++; if (k === (nth ? +nth : 1)) return beatT[beat].vo + Math.round(x.s * FPS); }
  }
  return shotStart; // not found -> shot start (flagged by dumpCheck)
};

export type ShotT = Shot & {a: number; b: number};
export const SHOT_T: ShotT[] = SHOTS.map((s, i) => {
  const bt = beatT[s.beat];
  const a = s.from ? resolve(s.beat, s.from, bt.start) : bt.start;
  const nxt = SHOTS[i + 1];
  const b = nxt ? (nxt.beat === s.beat ? resolve(nxt.beat, nxt.from!, bt.start) : bt.end) : bt.end;
  const fix = (g?: Seg[]) => g?.map((x) => (x.until !== undefined ? {...x, untilF: resolve(s.beat, x.until, a) - a} : x));
  return {...s, a, b, segs: fix(s.segs), segsR: fix(s.segsR)};
});

// footage: frame-in-shot -> {clip, t (source sec), seg index}
export const planSegs = (segs: Seg[], len: number) => {
  const fixed = segs.reduce((acc, g) => acc + (g.fit || g.untilF !== undefined ? 0 : ((g.b - g.a) / (g.sp ?? 1)) * FPS), 0);
  const lastUntil = Math.max(0, ...segs.map((g) => g.untilF ?? 0));
  const fitSegs = segs.filter((g) => g.fit && g.untilF === undefined);
  const fitSrc = fitSegs.reduce((acc, g) => acc + (g.b - g.a), 0);
  const fitFrames = Math.max(1, len - fixed - lastUntil);
  const out: {clip: string; a: number; b: number; sp: number; from: number; dur: number; freeze?: boolean}[] = [];
  let pos = 0;
  segs.forEach((g, i) => {
    let sp = g.sp ?? 1, dur: number;
    if (g.untilF !== undefined) { dur = Math.max(1, g.untilF - pos); sp = Math.max(0.02, ((g.b - g.a) * FPS) / dur); }
    else if (g.fit) { const share = (g.b - g.a) / fitSrc; dur = Math.max(1, Math.round(fitFrames * share)); sp = Math.max(0.25, ((g.b - g.a) * FPS) / dur); }
    else dur = Math.round(((g.b - g.a) / sp) * FPS);
    if (i === segs.length - 1 && pos + dur < len) dur = len - pos; // last seg runs to the end (freezes on its last frame if needed)
    out.push({clip: g.clip, a: g.a, b: g.b, sp, from: pos, dur, freeze: g.freeze});
    pos += dur;
  });
  return out;
};
export const srcAt = (segs: ReturnType<typeof planSegs>, fi: number) => {
  let g = segs[0];
  for (const s of segs) if (fi >= s.from) g = s;
  const t = Math.min(g.b - 0.05, g.a + ((fi - g.from) / FPS) * g.sp);
  return {clip: g.clip, t, sp: g.sp};
};
