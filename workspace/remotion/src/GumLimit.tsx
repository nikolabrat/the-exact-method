// Gumroad cover (2752x1536) + thumbnail (600x600) for The Limit Fix, in the style of the other free-guide covers:
// cream page, green "FREE GUIDE" label, serif title, one line drawing with a single dark-green accent.
// Drawing: task lines come in from the left; the chores bend down into a light circle (Haiku), one line goes to the green dot (Opus).
import React from 'react';
import {AbsoluteFill, staticFile} from 'remotion';

const C = {bg: '#F8F5EE', ink: '#1B1916', green: '#2B5D4C', beige: '#ECE5D6'};
const Fonts = () => (
  <style>{`
@font-face{font-family:Newsreader;src:url(${staticFile('newsreader-variable.woff2')}) format('woff2');font-weight:200 800}
@font-face{font-family:Archivo;src:url(${staticFile('archivo-variable.woff2')}) format('woff2');font-weight:100 900}
`}</style>
);

// the drawing in a 1000 x 600 box
const Drawing: React.FC<{w: number}> = ({w}) => {
  const ys = [60, 105, 150, 195, 240, 285, 330, 375, 420];
  const split = 360;
  const hx = 820, hy = 470, hr = 70; // Haiku circle
  const ox = 900, oy = 30; // Opus dot
  const main = 0; // index of the line that goes to Opus
  return (
    <svg width={w} height={w * 0.6} viewBox="0 0 1000 600" style={{overflow: 'visible'}}>
      {ys.map((y, i) => {
        if (i === main) return <path key={i} d={`M0 ${y} L${split} ${y} C ${split + 200} ${y}, ${ox - 260} ${oy}, ${ox - 22} ${oy}`} stroke={C.ink} strokeWidth={4.5} fill="none" />;
        const ty = hy - hr * 0.55 + (i / (ys.length - 1)) * hr * 1.1;
        return <path key={i} d={`M0 ${y} L${split} ${y} C ${split + 220} ${y}, ${hx - 260} ${ty}, ${hx - hr + 4} ${ty}`} stroke={C.ink} strokeWidth={3} fill="none" />;
      })}
      <circle cx={hx} cy={hy} r={hr} fill={C.beige} stroke={C.ink} strokeWidth={4} />
      <circle cx={ox} cy={oy} r={22} fill={C.green} />
    </svg>
  );
};

const Label: React.FC<{size: number}> = ({size}) => (
  <div style={{fontFamily: 'Archivo', fontWeight: 700, fontSize: size, letterSpacing: size * 0.08, color: C.green}}>FREE GUIDE</div>
);

export const GumLimitCover: React.FC = () => (
  <AbsoluteFill style={{background: C.bg}}>
    <Fonts />
    <div style={{position: 'absolute', left: 170, top: 410}}>
      <Label size={46} />
      <div style={{fontFamily: 'Newsreader', fontWeight: 400, fontSize: 250, lineHeight: 1.02, color: C.ink, marginTop: 34, letterSpacing: -2}}>The Limit<br />Fix</div>
    </div>
    <div style={{position: 'absolute', left: 1430, top: 430}}><Drawing w={1150} /></div>
  </AbsoluteFill>
);

export const GumLimitThumb: React.FC = () => (
  <AbsoluteFill style={{background: C.bg, alignItems: 'center'}}>
    <Fonts />
    <div style={{position: 'absolute', left: 60, top: 60}}><Drawing w={470} /></div>
    <div style={{position: 'absolute', top: 380, width: '100%', textAlign: 'center'}}>
      <Label size={20} />
      <div style={{fontFamily: 'Newsreader', fontWeight: 400, fontSize: 74, lineHeight: 1.02, color: C.ink, marginTop: 12}}>The Limit Fix</div>
    </div>
  </AbsoluteFill>
);
