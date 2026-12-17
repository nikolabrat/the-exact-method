import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {V6, V6Cover, V6_TOTAL} from './V6';
const C1 = {mint: '#6BE0A0', gold: '#F2B632', sage: '#9CC9B0', paper: '#ECE8DD'};
import {PileUp, PileUpProps, T} from './PileUp';
import {PhoneFilm, PhoneFilmProps, PT} from './PhoneFilm';
import {PileUp2, PileUp2Props, T2} from './PileUp2';
import {V5, V5T} from './V5';
import {PhoneFilm2, PhoneFilm2Props, PF} from './PhoneFilm2';
import {N2, N2_TOTAL, N2Cover} from './N2';
import {W6, W6_TOTAL, W6Cover} from './W6';
import {W5, W5_TOTAL, W5Cover} from './W5';
import {Y1, Y1_TOTAL, Y1Cover} from './Y1';
import {WV, WV_TOTAL} from './WV';
import {V2, V2_TOTAL, V2Cover} from './V2';
import {N7, N7_TOTAL, N7Cover} from './N7';
import {P6, P6_TOTAL, P6Cover} from './P6';
import {P7, P7_TOTAL, P7Cover} from './P7';
import {W8, W8_TOTAL, W8Cover} from './W8';
import {W7, W7_TOTAL, W7Cover} from './W7';
import {N8F0} from './N8F0';
import {V3F0} from './V3F0';
import {V4F0} from './V4F0';
import {V4, V4_TOTAL, V4Cover} from './V4';
import {L1, L1_TOTAL, L1Cover} from './L1';
import {L2, L2_TOTAL, L2Cover} from './L2';
import {M1, M1_TOTAL, M1Cover} from './M1';
import {L3, L3_TOTAL, L3Cover} from './L3';
import {F1, F1_TOTAL, F1Cover} from './F1';
import {L4, L4_TOTAL, L4Cover} from './L4';
import {L5, L5_TOTAL, L5Cover} from './L5';
import {COS, COS_TOTAL, COSHQ} from './COS';
import {COSThumb} from './COSThumb';
import {LabCOSCover} from './LabCOSCover';
import {LabLimitCover} from './LabLimitCover';
import {B1, B1_TOTAL, B1Cover} from './B1';
import {I1, I1_TOTAL, I1Cover} from './I1';
import {A1, A1_TOTAL, A1Cover} from './A1';
import {N10, N10_TOTAL, N10Cover} from './N10';
import {GumLimitCover, GumLimitThumb} from './GumLimit';
import {P5F0} from './P5F0';
import {P5, P5_TOTAL} from './P5';
import {N9, N9_TOTAL} from './N9';
import {V3, V3_TOTAL} from './V3';
import {N8, N8_TOTAL, N8Cover} from './N8';

// Demo content = V-5. The 13 labels are the 13 "Banned by default" bullets in
// github.com/ferndesk/no-slop-motion SKILL.md, shortened.
export const demo: PileUpProps = {
  kicker: 'Before your next AI video',
  hook: ['Install this', 'first.'],
  caption: 'AI video habits',
  items: [
    {text: 'Drop shadows', x: 90, y: 400, r: -5, anchor: 'l'},
    {text: 'Glows and vignettes', x: 990, y: 480, r: 4, anchor: 'r'},
    {text: 'Card grids', x: 540, y: 290, r: -2},
    {text: 'Slides that sit still', x: 80, y: 600, r: 3, anchor: 'l', mint: true},
    {text: 'Text parked at the top', x: 1000, y: 1265, r: -4, anchor: 'r'},
    {text: 'One-frame pops', x: 70, y: 1180, r: 4, anchor: 'l', mint: true},
    {text: 'Glitch transitions', x: 80, y: 1520, r: -3, anchor: 'l'},
    {text: 'Bouncy moves', x: 1000, y: 680, r: 5, anchor: 'r'},
    {text: 'CSS colour filters', x: 90, y: 1350, r: -2, anchor: 'l'},
    {text: 'Tweet-card quotes', x: 990, y: 1605, r: 3, anchor: 'r'},
    {text: 'Two CTAs in a frame', x: 540, y: 1730, r: 2},
    {text: 'A sound on every hit', x: 80, y: 760, r: -4, anchor: 'l'},
    {text: 'Stitched AI voices', x: 1010, y: 1435, r: 5, anchor: 'r'},
  ],
  answer: 'One skill.',
  pill: 'npx skills add ferndesk/no-slop-motion',
  proofKicker: 'What it does',
  proof: [
    {big: '13', text: 'habits banned before you build'},
    {big: '1', text: 'scan for one-frame pops after the render'},
  ],
  endTitle: 'The Video Brief',
  endSub: 'Free PDF · link in bio',
};

export const phoneDemo: PhoneFilmProps = {
  h1: ['AI that narrows', '25 ideas', 'to one.'],
  ask: 'Give me business ideas I could start',
  answerIntro: 'Here are 25 ideas to consider:',
  list: ['Pet sitting and dog walking', 'Online tutoring', 'Etsy print shop', 'Bookkeeping for cafés', 'Social media help', 'Meal prep', 'Bike repair',
    'Course creation', 'Virtual assistant', 'House cleaning', 'Dropshipping', 'Photo editing', 'Plant care', 'Resume writing', 'Language lessons',
    'Garden care', 'Event setup', 'Pet grooming', 'Moving help', 'Phone repair', 'Baby-sitting', 'Translation', 'Window cleaning', 'Car washing', 'Errand running'],
  card: {kicker: 'Prompt 3 · pick one', count: '1 of 25', before: 'Start with', accent: 'pet sitting and dog walking.', chips: ['10 h a week', '€0 to start', 'beginner'], button: 'Start here'},
  h2: ['Three prompts.', 'One', 'answer.'],
  steps: [{title: 'Go broad', sub: '25 ideas'}, {title: 'Add your limits', sub: '8 left'}, {title: 'Pick one', sub: '1 to start'}],
  caption: ['A suggestion to test.', 'You', ' make the call.'],
  end: ['The Narrowing', 'Method.'],
  endChip: 'Free PDF',
  cover: 'cover-narrowing.jpg',
};

// Demo = V-5 (no-slop-motion). Hub numbers are from the repo README (10 gates, 13-item banned list,
// 7 templates, pop and flash detector). Stats: V-1 was 63.6 s at 30 fps = 1,908 frames; the scan caught
// 1 pop (the letter-by-letter headline). Scan rows are demo rows: replace with the real scan when used.
export const pile2: PileUp2Props = {
  prompt: 'every AI video|ships with',
  smash: [
    {word: 'SHADOWS', foot: 'box · text · drop'},
    {word: 'GLOWS', foot: 'gradients · flares · vignettes'},
    {word: 'POP-INS', foot: '1 frame · scale 0 → 1'},
    {word: 'BOUNCE', foot: 'elastic · overshoot'},
    {word: 'GLITCHES', foot: 'rgb split · shake · noise'},
  ],
  counterLabel: 'Frames to check by hand', counterTo: 1908,
  anotherWords: ['shadow', 'glow', 'pop-in', 'bounce', 'glitch', 'vignette'],
  tags: ['box-shadow: 0 8px 24px', 'filter: saturate(1.4)', 'ease: linear', 'bounce: 1.6', 'glow · 40px', 'vignette · 0.6', 'pop-in · 1 frame',
    'glitch · 6 frames', 'card grid · 3×2', 'text-shadow: 0 2px 8px', 'tweet card', 'whoosh.wav', 'CTA × 2', 'gradient · radial', 'stitched TTS',
    'typewriter text', 'static slide · 4 s', 'lens flare', 'drop-shadow: 0 4px', 'scale: 0 → 1', 'sound on every hit', 'filter: sepia(0.3)',
    'overshoot: 1.3', 'noise overlay', 'emoji rain', 'confetti burst', 'wipe · star', 'blur: 20px', 'zoom punch ×4', 'kinetic captions'],
  rgbSplit: false,
  answer: 'One skill.', pill: 'npx skills add ferndesk/no-slop-motion', pillTag: 'ONE SKILL', answerLabel: 'SKILLS TO INSTALL: 1',
  hubTitle: ['Everything it', 'checks.'],
  hub: [
    {value: 10, label: 'gates', icon: '▤'},
    {value: 13, label: 'banned habits', icon: '⊘'},
    {value: 7, label: 'templates', icon: '❐'},
    {value: 'pops', label: 'flash detector', icon: '◎'},
  ],
  marquee: ['shadows', 'glows', 'vignettes', 'card grids', 'static slides', 'pop-ins', 'glitches', 'linear moves', 'filters', 'tweet cards'],
  stats: [{value: 1908, suffix: '', label: 'frames scanned in one reel'}, {value: 1, suffix: '', label: "pop caught that I'd missed"}],
  scanTitle: 'LIVE · POP SCAN',
  scanRows: [{text: 'f0001–0240', ok: true}, {text: 'f0241–0480', ok: true}, {text: 'f0481–0720', ok: true}, {text: 'f0721 headline', ok: false},
    {text: 'f0722–0960', ok: true}, {text: 'f0961–1200', ok: true}, {text: 'f1201–1440', ok: true}, {text: 'f1441–1680', ok: true}, {text: 'f1681–1908', ok: true}],
  scanFoot: '1 scan · after every render',
  worksWith: ['Claude Code', 'HyperFrames', 'any .mp4'],
  endWord: 'The Exact Method', endLine: ['The Video Brief.', 'Free PDF.'], endPills: ['link in bio', 'Get the PDF →'],
};

// Demo = The Narrowing Method. The 25 ideas and the 25 → 8 → 1 flow are from the approved phone
// reference; the limit counts per line (cut 9 / 5 / 3) are demo numbers: replace with a real run.
const w = (t: string, a?: 1 | 2) => ({t, a});
export const phone2: PhoneFilm2Props = {
  h: [
    [[w('AI'), w('that'), w('narrows')], [w('25 ideas', 1)], [w('to'), w('one.')]],
    [[w('It'), w('takes')], [w('three', 1), w('prompts.')]],
    [[w('Your'), w('limits')], [w('do the work.', 1)]],
    [[w('Then'), w('you')], [w('pick one.', 2)]],
    [[w('Less'), w('guessing.', 1)]],
    [[w('The'), w('Narrowing')], [w('Method.', 1)]],
  ],
  phone: {app: 'Chat', sub: 'your AI tool', ask: 'Give me business ideas I could start', intro: 'Here are 25 ideas to consider:',
    list: ['Pet sitting and dog walking', 'Online tutoring', 'Etsy print shop', 'Bookkeeping for cafés', 'Social media help', 'Meal prep', 'Bike repair',
      'Course creation', 'Virtual assistant', 'House cleaning', 'Dropshipping', 'Photo editing', 'Plant care', 'Resume writing', 'Language lessons',
      'Garden care', 'Event setup', 'Pet grooming', 'Moving help', 'Phone repair', 'Baby-sitting', 'Translation', 'Window cleaning', 'Car washing', 'Errand running']},
  result: {kicker: 'Prompt 3 · pick one', title: 'Start here', rows: [['Idea', 'Pet sitting and dog walking'], ['Fits', '10 h a week · €0 · beginner']], badge: 'picked'},
  toast: {avatars: ['P1', 'P2', 'P3'], text: '25 ideas → 1 to start'},
  helpers: [
    {init: 'P1', title: 'Go broad', sub: 'A long list of real options', tone: C1.mint},
    {init: 'P2', title: 'Add your limits', sub: 'Time, budget, skills', tone: C1.gold},
    {init: 'P3', title: 'Pick one', sub: 'And say why', tone: C1.sage},
    {init: 'You', title: 'Make the call', sub: 'It is a suggestion to test', tone: C1.paper},
  ],
  notif: {app: 'Your AI tool', title: 'Prompt 3', body: 'Start with pet sitting and dog walking. It fits your 10 hours a week.'},
  thread: {title: 'Your limits', sub: 'none added yet', counter: 'limits in', message: 'I have 10 hours a week, €0 to start, and I am a beginner.',
    joins: [{init: 'h', text: '10 h a week — cut 9 ideas', tone: C1.mint}, {init: '€', text: '€0 to start — cut 5 ideas', tone: C1.gold}, {init: 'B', text: 'beginner — cut 3 ideas', tone: C1.sage}]},
  listCard: {title: 'Shortlist · 8 left', rows: [['01', 'Pet sitting and dog walking'], ['02', 'Online tutoring'], ['03', 'Plant care']], chip: 'fits'},
  fan: [{label: 'Pet sitting', icon: 'paw'}, {label: 'Tutoring', icon: 'book'}, {label: 'Bike repair', icon: 'bike'}],
  check: {title: 'First week', items: ['Tell 5 neighbours', 'Post in the local group', 'Set a price', 'Book the first walk'], button: 'Start this week', done: 'Started'},
  benefits: ['One idea that fits your time', 'Nothing to buy first', 'Your limits, not a guru’s', 'You make the call'],
  foot: ['More time to', 'actually start.'],
  end: {chip: 'Free PDF · link in bio'},
};

const Root: React.FC = () => (
  <>
  <Composition id="W5ig" component={W5 as any} durationInFrames={W5_TOTAL.ig} fps={30} width={1080} height={1920} defaultProps={{platform: 'ig'}} />
  <Composition id="W5tt" component={W5 as any} durationInFrames={W5_TOTAL.tt} fps={30} width={1080} height={1920} defaultProps={{platform: 'tt'}} />
  <Composition id="A1ig" component={A1 as any} durationInFrames={A1_TOTAL.ig} fps={30} width={1080} height={1920} defaultProps={{platform: 'ig'}} />
  <Composition id="A1tt" component={A1 as any} durationInFrames={A1_TOTAL.tt} fps={30} width={1080} height={1920} defaultProps={{platform: 'tt'}} />
  <Composition id="V2ig" component={V2 as any} durationInFrames={V2_TOTAL.ig} fps={30} width={1080} height={1920} defaultProps={{platform: 'ig'}} />
  <Composition id="V2tt" component={V2 as any} durationInFrames={V2_TOTAL.tt} fps={30} width={1080} height={1920} defaultProps={{platform: 'tt'}} />
  <Composition id="V2Cover" component={V2Cover} durationInFrames={1} fps={30} width={1080} height={1920} />
  <Composition id="N7ig" component={N7 as any} durationInFrames={N7_TOTAL.ig} fps={30} width={1080} height={1920} defaultProps={{platform: 'ig'}} />
  <Composition id="N7tt" component={N7 as any} durationInFrames={N7_TOTAL.tt} fps={30} width={1080} height={1920} defaultProps={{platform: 'tt'}} />
  <Composition id="N7Cover" component={N7Cover} durationInFrames={1} fps={30} width={1080} height={1920} />
  <Composition id="P6ig" component={P6 as any} durationInFrames={P6_TOTAL.ig} fps={30} width={1080} height={1920} defaultProps={{platform: 'ig'}} />
  <Composition id="P6tt" component={P6 as any} durationInFrames={P6_TOTAL.tt} fps={30} width={1080} height={1920} defaultProps={{platform: 'tt'}} />
  <Composition id="W7ig" component={W7 as any} durationInFrames={W7_TOTAL.ig} fps={30} width={1080} height={1920} defaultProps={{platform: 'ig'}} />
  <Composition id="W7tt" component={W7 as any} durationInFrames={W7_TOTAL.tt} fps={30} width={1080} height={1920} defaultProps={{platform: 'tt'}} />
  <Composition id="N8ig" component={N8 as any} durationInFrames={N8_TOTAL.ig} fps={30} width={1080} height={1920} defaultProps={{platform: 'ig'}} />
  <Composition id="N8tt" component={N8 as any} durationInFrames={N8_TOTAL.tt} fps={30} width={1080} height={1920} defaultProps={{platform: 'tt'}} />
  <Composition id="N8Cover" component={N8Cover} durationInFrames={1} fps={30} width={1080} height={1920} />
  <Composition id="V4ig" component={V4 as any} durationInFrames={V4_TOTAL.ig} fps={30} width={1080} height={1920} defaultProps={{platform: 'ig'}} />
  <Composition id="V4tt" component={V4 as any} durationInFrames={V4_TOTAL.tt} fps={30} width={1080} height={1920} defaultProps={{platform: 'tt'}} />
  <Composition id="V4Cover" component={V4Cover} durationInFrames={1} fps={30} width={1080} height={1920} />
  <Composition id="V4F0" component={V4F0} durationInFrames={150} fps={30} width={1080} height={1920} />
  <Composition id="V6IG" component={V6 as any} durationInFrames={V6_TOTAL.ig} fps={30} width={1080} height={1920} defaultProps={{platform: 'ig'}} />
  <Composition id="V6TT" component={V6 as any} durationInFrames={V6_TOTAL.tt} fps={30} width={1080} height={1920} defaultProps={{platform: 'tt'}} />
  <Composition id="V6Cover" component={V6Cover} durationInFrames={1} fps={30} width={1080} height={1920} />
  <Composition id="L1ig" component={L1 as any} durationInFrames={L1_TOTAL.ig} fps={30} width={1080} height={1920} defaultProps={{platform: 'ig'}} />
  <Composition id="L1tt" component={L1 as any} durationInFrames={L1_TOTAL.tt} fps={30} width={1080} height={1920} defaultProps={{platform: 'tt'}} />
  <Composition id="N10ig" component={N10 as any} durationInFrames={N10_TOTAL.ig} fps={30} width={1080} height={1920} defaultProps={{platform: 'ig'}} />
  <Composition id="N10tt" component={N10 as any} durationInFrames={N10_TOTAL.tt} fps={30} width={1080} height={1920} defaultProps={{platform: 'tt'}} />
  <Composition id="N10Cover" component={N10Cover} durationInFrames={1} fps={30} width={1080} height={1920} />
  <Composition id="L2IG" component={L2 as any} durationInFrames={L2_TOTAL.ig} fps={30} width={1080} height={1920} defaultProps={{platform: 'ig'}} />
  <Composition id="L2TT" component={L2 as any} durationInFrames={L2_TOTAL.tt} fps={30} width={1080} height={1920} defaultProps={{platform: 'tt'}} />
  <Composition id="L2Cover" component={L2Cover} durationInFrames={1} fps={30} width={1080} height={1920} />
  <Composition id="M1IG" component={M1 as any} durationInFrames={M1_TOTAL.ig} fps={30} width={1080} height={1920} defaultProps={{platform: 'ig'}} />
  <Composition id="M1TT" component={M1 as any} durationInFrames={M1_TOTAL.tt} fps={30} width={1080} height={1920} defaultProps={{platform: 'tt'}} />
  <Composition id="M1Cover" component={M1Cover} durationInFrames={1} fps={30} width={1080} height={1920} />
  <Composition id="L3IG" component={L3 as any} durationInFrames={L3_TOTAL.ig} fps={30} width={1080} height={1920} defaultProps={{platform: 'ig'}} />
  <Composition id="L3TT" component={L3 as any} durationInFrames={L3_TOTAL.tt} fps={30} width={1080} height={1920} defaultProps={{platform: 'tt'}} />
  <Composition id="L3Cover" component={L3Cover} durationInFrames={1} fps={30} width={1080} height={1920} />
  <Composition id="F1IG" component={F1 as any} durationInFrames={F1_TOTAL.ig} fps={30} width={1080} height={1920} defaultProps={{platform: 'ig'}} />
  <Composition id="F1TT" component={F1 as any} durationInFrames={F1_TOTAL.tt} fps={30} width={1080} height={1920} defaultProps={{platform: 'tt'}} />
  <Composition id="COSHQ" component={COSHQ} durationInFrames={COS_TOTAL} fps={30} width={2560} height={1440} />
  <Composition id="COSThumb" component={COSThumb} durationInFrames={1} fps={30} width={1280} height={720} />
  <Composition id="LabCOSCover" component={LabCOSCover} durationInFrames={1} fps={30} width={1400} height={720} />
  <Composition id="LabLimitCover" component={LabLimitCover} durationInFrames={1} fps={30} width={1400} height={720} />
  <Composition id="B1IG" component={B1 as any} durationInFrames={B1_TOTAL.ig} fps={30} width={1080} height={1920} defaultProps={{platform: "ig"}} />
  <Composition id="B1TT" component={B1 as any} durationInFrames={B1_TOTAL.tt} fps={30} width={1080} height={1920} defaultProps={{platform: "tt"}} />
  <Composition id="B1Cover" component={B1Cover} durationInFrames={1} fps={30} width={1080} height={1920} />
  <Composition id="COS" component={COS} durationInFrames={COS_TOTAL} fps={30} width={1920} height={1080} />
  <Composition id="L4IG" component={L4 as any} durationInFrames={L4_TOTAL.ig} fps={30} width={1080} height={1920} defaultProps={{platform: 'ig'}} />
  <Composition id="L4TT" component={L4 as any} durationInFrames={L4_TOTAL.tt} fps={30} width={1080} height={1920} defaultProps={{platform: 'tt'}} />
  <Composition id="L5IG" component={L5 as any} durationInFrames={L5_TOTAL.ig} fps={30} width={1080} height={1920} defaultProps={{platform: 'ig'}} />
  <Composition id="L5TT" component={L5 as any} durationInFrames={L5_TOTAL.tt} fps={30} width={1080} height={1920} defaultProps={{platform: 'tt'}} />
  <Composition id="L5Cover" component={L5Cover} durationInFrames={1} fps={30} width={1080} height={1920} />
  <Composition id="L4Cover" component={L4Cover} durationInFrames={1} fps={30} width={1080} height={1920} />
  <Composition id="F1Cover" component={F1Cover} durationInFrames={1} fps={30} width={1080} height={1920} />
  <Composition id="I1IG" component={I1 as any} durationInFrames={I1_TOTAL.ig} fps={30} width={1080} height={1920} defaultProps={{platform: 'ig'}} />
  <Composition id="I1TT" component={I1 as any} durationInFrames={I1_TOTAL.tt} fps={30} width={1080} height={1920} defaultProps={{platform: 'tt'}} />
  <Composition id="I1Cover" component={I1Cover} durationInFrames={1} fps={30} width={1080} height={1920} />
  <Composition id="Y1IG" component={Y1 as any} durationInFrames={Y1_TOTAL.ig} fps={30} width={1080} height={1920} defaultProps={{platform: 'ig'}} />
  <Composition id="Y1TT" component={Y1 as any} durationInFrames={Y1_TOTAL.tt} fps={30} width={1080} height={1920} defaultProps={{platform: 'tt'}} />
  <Composition id="Y1Cover" component={Y1Cover} durationInFrames={1} fps={30} width={1080} height={1920} />
  <Composition id="WVA" component={WV as any} durationInFrames={WV_TOTAL.a} fps={30} width={1920} height={1080} defaultProps={{v: 'a'}} />
  <Composition id="WVB" component={WV as any} durationInFrames={WV_TOTAL.b} fps={30} width={1920} height={1080} defaultProps={{v: 'b'}} />
  <Composition id="L1Cover" component={L1Cover} durationInFrames={1} fps={30} width={1080} height={1920} />
  <Composition id="GumLimitCover" component={GumLimitCover} durationInFrames={1} fps={30} width={2752} height={1536} />
  <Composition id="GumLimitThumb" component={GumLimitThumb} durationInFrames={1} fps={30} width={600} height={600} />
  <Composition id="N8F0" component={N8F0} durationInFrames={1} fps={30} width={1080} height={1920} />
  <Composition id="V3F0" component={V3F0} durationInFrames={1} fps={30} width={1080} height={1920} />
  <Composition id="P5F0" component={P5F0} durationInFrames={1} fps={30} width={1080} height={1920} />
  <Composition id="P5ig" component={P5 as any} durationInFrames={P5_TOTAL.ig} fps={30} width={1080} height={1920} defaultProps={{platform: 'ig'}} />
  <Composition id="N9ig" component={N9 as any} durationInFrames={N9_TOTAL.ig} fps={30} width={1080} height={1920} defaultProps={{platform: 'ig'}} />
  <Composition id="N9tt" component={N9 as any} durationInFrames={N9_TOTAL.tt} fps={30} width={1080} height={1920} defaultProps={{platform: 'tt'}} />
  <Composition id="P5tt" component={P5 as any} durationInFrames={P5_TOTAL.tt} fps={30} width={1080} height={1920} defaultProps={{platform: 'tt'}} />
  <Composition id="V3ig" component={V3 as any} durationInFrames={V3_TOTAL.ig} fps={30} width={1080} height={1920} defaultProps={{platform: 'ig'}} />
  <Composition id="V3tt" component={V3 as any} durationInFrames={V3_TOTAL.tt} fps={30} width={1080} height={1920} defaultProps={{platform: 'tt'}} />
  <Composition id="W7Cover" component={W7Cover} durationInFrames={1} fps={30} width={1080} height={1920} />
  <Composition id="P7ig" component={P7 as any} durationInFrames={P7_TOTAL.ig} fps={30} width={1080} height={1920} defaultProps={{platform: 'ig'}} />
  <Composition id="P7tt" component={P7 as any} durationInFrames={P7_TOTAL.tt} fps={30} width={1080} height={1920} defaultProps={{platform: 'tt'}} />
  <Composition id="W8ig" component={W8 as any} durationInFrames={W8_TOTAL.ig} fps={30} width={1080} height={1920} defaultProps={{platform: 'ig'}} />
  <Composition id="W8tt" component={W8 as any} durationInFrames={W8_TOTAL.tt} fps={30} width={1080} height={1920} defaultProps={{platform: 'tt'}} />
  <Composition id="W8Cover" component={W8Cover} durationInFrames={1} fps={30} width={1080} height={1920} />
  <Composition id="P7Cover" component={P7Cover} durationInFrames={1} fps={30} width={1080} height={1920} />
  <Composition id="P6Cover" component={P6Cover} durationInFrames={1} fps={30} width={1080} height={1920} />
  <Composition id="A1Cover" component={A1Cover} durationInFrames={1} fps={30} width={1080} height={1920} />
  <Composition id="W5Cover" component={W5Cover} durationInFrames={1} fps={30} width={1080} height={1920} />
  <Composition id="W6Cover" component={W6Cover} durationInFrames={1} fps={30} width={1080} height={1920} />
  <Composition id="W6" component={W6} durationInFrames={W6_TOTAL} fps={30} width={1080} height={1920} />
  <Composition id="N2Cover" component={N2Cover} durationInFrames={1} fps={30} width={1080} height={1920} />
  <Composition id="N2" component={N2} durationInFrames={N2_TOTAL} fps={30} width={1080} height={1920} />
  <Composition id="PhoneFilm2" component={PhoneFilm2 as any} durationInFrames={PF.total} fps={30} width={1080} height={1920} defaultProps={phone2} />
  <Composition id="V5ig" component={V5 as any} durationInFrames={V5T.total} fps={30} width={1080} height={1920} defaultProps={{platform: 'ig'}} />
  <Composition id="V5tt" component={V5 as any} durationInFrames={V5T.total} fps={30} width={1080} height={1920} defaultProps={{platform: 'tt'}} />
  <Composition id="PileUp2" component={PileUp2 as any} durationInFrames={T2.total} fps={30} width={1080} height={1920} defaultProps={pile2} />
  <Composition id="PhoneFilm" component={PhoneFilm as any} durationInFrames={PT.total} fps={30} width={1080} height={1920} defaultProps={phoneDemo} />
  <Composition id="PileUp" component={PileUp as any} durationInFrames={T.total} fps={30} width={1080} height={1920} defaultProps={demo} />
  </>
);
registerRoot(Root);
