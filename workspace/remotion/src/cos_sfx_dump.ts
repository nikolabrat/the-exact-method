// Dumps the SFX cue list for the CoS video from cos_plan.ts (run: npx tsx src/cos_sfx_dump.ts > ../youtube/cos/sfx_events.json)
import {SHOT_T, CHAPTERS, beatT, resolve, planSegs, TOTAL} from './cos_plan';
type E = {f: number; snd: string; db: number; what: string};
const ev: E[] = [];
const add = (f: number, snd: string, db: number, what: string) => ev.push({f: Math.round(f), snd, db, what});
const POP = ['l3_paper_pop', 'pop', 'l3n_paper_pop'];
let pi = 0;
const pop = (f: number, what: string, db = -24) => add(f, POP[pi++ % 3], db, what);

for (const c of CHAPTERS.slice(1)) { const t = beatT[c.from].start; add(t, 'f1_card_slide', -20, 'chapter ' + c.title); add(t + 4, 'tick', -24, 'chapter tick'); }
for (const s of SHOT_T) {
  const at = (x: any) => resolve(s.beat, x, s.a);
  if (s.recall) { add(s.a, 'f1_card_slide', -22, s.id + ' map recall'); add(s.a + 4, 'tick', -24, 'recall tick'); if (s.beat === '20') add(s.a + 6, 'f1_chime', -22, 'map all lit'); }
  (s.cam ?? []).slice(1).forEach((c) => add(at(c.at), 'l3_card_whoosh', -26, s.id + ' zoom'));
  (s.camR ?? []).slice(1).forEach((c) => add(at(c.at), 'l3n_card_whoosh', -30, s.id + ' zoomR'));
  if (s.segs) {
    const plan = planSegs(s.segs, s.b - s.a);
    plan.forEach((g, i) => { if (g.sp > 1.6) add(s.a + g.from + 2, 'slide', -30, s.id + ' speed chip'); if (i === 0 && s.segs!.length > 1 && s.segs![1].fit) add(s.a + g.from + g.dur - 2, 'f1_keycap', -26, s.id + ' Enter'); });
  }
  for (const o of (s.ov ?? []) as any[]) {
    const t = at(o.at);
    if (o.k === 'pin') { add(t, 'tick', -24, s.id + ' pin'); if (o.label) pop(t + 5, s.id + ' pin label', -27); }
    else if (o.k === 'hl') pop(t, s.id + ' highlight');
    else if (o.k === 'scr') add(t, 'f1_marker_scribble', -24, s.id + ' scribble');
    else if (o.k === 'stamp') { add(t, o.big ? 'l3_stamp_slam' : 'f1_stamp_ink', o.big ? -18 : -20, s.id + ' stamp ' + o.text); if (/0 (emails )?sent/.test(o.text)) add(t + 3, 'f1_chime', -21, 'zero sent chime'); }
    else if (o.k === 'label') pop(t, s.id + ' label ' + o.text);
    else if (o.k === 'tick') add(t, 'f1_confirm_click', -24, s.id + ' tick');
    else if (o.k === 'tag') add(t, 'l3n_paper_drop', -26, s.id + ' noise tag');
  }
  const w = (x: string) => resolve(s.beat, 'w:' + x, s.a);
  if (s.sage === 'full') add(s.a, 'l3n_card_whoosh', -28, s.id + ' Sage in');
  if (s.sage === 'corner' || s.sage === 'corner-then-hidden') add(s.a + 2, 'l3n_paper_pop', -28, s.id + ' Sage bubble');
  if (s.layout === 'split') { add(s.a + 12, 'l3_cardboard_thud', -22, s.id + ' split lands'); if (s.id === 'S27') add(s.b - 60, 'f1_chime', -20, 'after highlight'); }
  if (s.layout === 'title') { add(s.a + 8, 'f1_card_slide', -22, 'title'); ['paid', 'desktop', 'Gmail', 'code', 'Lab'].forEach((x) => pop(w(x), 'title chip ' + x)); }
  if (s.layout === 'map') { pop(w('folder'), 'map folder'); [0, 10, 20].forEach((d) => pop(w('Three') + d, 'map file')); add(w('rules'), 'f1_stamp_ink', -22, 'map rules'); add(w('Gmail'), 'click', -26, 'plug'); add(w('Gmail') + 8, 'click', -26, 'plug'); add(w('skills'), 'f1_card_slide', -24, 'map skills'); add(w("That's"), 'tick', -24, 'clock'); add(w("That's") + 8, 'f1_chime', -21, 'map pulse'); }
  if (s.layout === 'demo') { pop(s.a + 6, 'demo card'); pop(s.a + 14, 'demo sub'); add(w('purpose'), 'f1_stamp_ink', -22, 'never send'); pop(w('proof'), 'proof label', -22); }
  if (s.layout === 'rehook') { add(s.a + 4, 'f1_card_slide', -22, 'rehook'); add(w('inbox'), 'l3_wood_block', -24, 'shake'); add(w('inbox') + 7, 'l3_wood_block', -27, 'shake 2'); }
  if (s.layout === 'catches') { pop(w('laptop'), 'catch 1', -22); pop(w('open'), 'catch 2', -22); }
  if (s.layout === 'outro') { pop(w('Everything'), 'outro card'); add(w('Lab'), 'f1_stamp_ink', -22, 'outro lab'); add(s.b - 20, 'f1_chime', -22, 'end'); }
}
ev.sort((a, b) => a.f - b.f);
// one sound per 6 frames: nudge later ones
for (let i = 1; i < ev.length; i++) if (ev[i].f - ev[i - 1].f < 6) ev[i].f = ev[i - 1].f + 6;
console.log(JSON.stringify({fps: 30, total: TOTAL, events: ev}, null, 0));
