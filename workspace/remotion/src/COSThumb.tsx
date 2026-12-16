import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';

const C = {paper: '#E9E5DA', card: '#FCFBF7', ink: '#181714', mint: '#6BE0A0', gold: '#F2B632', red: '#D9534A', orange: '#D97757'};
const fonts = `@font-face{font-family:Archivo;src:url(${staticFile('archivo-variable.woff2')}) format('woff2');font-weight:100 900;font-stretch:62% 125%}`;

export const COSThumb: React.FC = () => (
  <AbsoluteFill style={{background: C.paper, overflow: 'hidden'}}>
    <style>{fonts}</style>
    {/* dot grid */}
    <AbsoluteFill style={{backgroundImage: 'radial-gradient(#cfc8b8 1.6px, transparent 1.7px)', backgroundSize: '26px 26px', opacity: 0.7}} />
    {/* the real daily brief, tilted card */}
    <div style={{position: 'absolute', left: 34, top: 150, width: 590, height: 430, transform: 'rotate(-3deg)', border: `5px solid ${C.ink}`, borderRadius: 18,
      boxShadow: `12px 12px 0 ${C.ink}`, overflow: 'hidden', background: '#1f1e1c'}}>
      <Img src={staticFile('thumb_bg.png')} style={{position: 'absolute', width: 1500, left: -120, top: -230}} />
    </div>
    {/* sticker on the card */}
    <div style={{position: 'absolute', left: 58, top: 92, transform: 'rotate(-6deg)', background: C.gold, border: `5px solid ${C.ink}`, borderRadius: 12,
      boxShadow: `6px 6px 0 ${C.ink}`, padding: '6px 18px', fontFamily: 'Archivo', fontWeight: 900, fontSize: 40, color: C.ink, letterSpacing: -0.5}}>
      7:49 every weekday
    </div>
    <div style={{position: 'absolute', left: 390, top: 560, transform: 'rotate(4deg)', background: C.mint, border: `5px solid ${C.ink}`, borderRadius: 12,
      boxShadow: `6px 6px 0 ${C.ink}`, padding: '6px 18px', fontFamily: 'Archivo', fontWeight: 900, fontSize: 38, color: C.ink}}>
      0 emails sent
    </div>
    {/* headline */}
    <div style={{position: 'absolute', left: 650, top: 34, width: 640, whiteSpace: 'nowrap', fontFamily: 'Archivo', fontWeight: 900, color: C.ink, lineHeight: 0.86, letterSpacing: -7}}>
      <div style={{fontSize: 172}}>5-MIN</div>
      <div style={{fontSize: 172, color: C.red}}>SETUP</div>
    </div>
    <div style={{position: 'absolute', left: 656, top: 370, background: C.card, border: `5px solid ${C.ink}`, borderRadius: 14, boxShadow: `8px 8px 0 ${C.ink}`,
      padding: '8px 20px', fontFamily: 'Archivo', fontWeight: 900, fontSize: 48, color: C.ink, letterSpacing: -1}}>
      AI chief of staff
    </div>
    {/* Sage pointing at the card */}
    <Img src={staticFile('sage/s-point.png')} style={{position: 'absolute', height: 520, right: 10, bottom: -250, transform: 'scaleX(-1)'}} />
  </AbsoluteFill>
);
