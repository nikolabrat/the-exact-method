import {SHOT_T, planSegs} from './cos_plan';
const out: any[] = [];
for (const s of SHOT_T) for (const [side, segs] of [['L', s.segs], ['R', s.segsR]] as const) {
  if (!segs) continue;
  const len = s.b - s.a;
  const segsFix = segs;
  planSegs(segsFix as any, len).forEach((g, i) => out.push({name: `${s.id}_${side}_${i}`, clip: g.clip, a: g.a, b: g.b, sp: g.sp, dur: g.dur}));
}
console.log(JSON.stringify(out));
