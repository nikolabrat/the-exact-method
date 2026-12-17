import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';

const C = {paper: '#E9E5DA', card: '#FCFBF7', ink: '#181714', mint: '#6BE0A0', gold: '#F2B632', red: '#D9534A', dark: '#1f1e1c', muted: '#9a9488'};
const fonts = `@font-face{font-family:Archivo;src:url(${staticFile('archivo-variable.woff2')}) format('woff2');font-weight:100 900}
@font-face{font-family:Plex;src:url(${staticFile('plex-mono-500.woff2')}) format('woff2');font-weight:500}`;
const rows: [string, string][] = [['/usage', 'find the leak'], ['/clear', 'new task, fresh start'], ['/compact', 'keep what matters'], ['/context', "see what's heavy"], ['/effort', 'less thinking']];

export const LabLimitCover: React.FC = () => (
  <AbsoluteFill style={{background: C.paper, overflow: 'hidden'}}>
    <style>{fonts}</style>
    <AbsoluteFill style={{backgroundImage: 'radial-gradient(#cfc8b8 1.6px, transparent 1.7px)', backgroundSize: '26px 26px', opacity: 0.7}} />
    <div style={{position: 'absolute', left: 40, top: 150, width: 600, height: 440, transform: 'rotate(-3deg)', border: `5px solid ${C.ink}`, borderRadius: 18,
      boxShadow: `12px 12px 0 ${C.ink}`, background: C.dark, padding: '34px 36px'}}>
      {rows.map(([cmd, what], i) => (
        <div key={i} style={{display: 'flex', alignItems: 'baseline', gap: 22, marginBottom: 26}}>
          <span style={{fontFamily: 'Plex', fontSize: 40, color: i === 0 ? C.mint : '#f1ede4', width: 210}}>{cmd}</span>
          <span style={{fontFamily: 'Archivo', fontWeight: 600, fontSize: 28, color: C.muted}}>{what}</span>
        </div>
      ))}
    </div>
    <div style={{position: 'absolute', left: 64, top: 96, transform: 'rotate(-6deg)', background: C.gold, border: `5px solid ${C.ink}`, borderRadius: 12,
      boxShadow: `6px 6px 0 ${C.ink}`, padding: '6px 18px', fontFamily: 'Archivo', fontWeight: 900, fontSize: 40, color: C.ink}}>Claude Code limits</div>
    <div style={{position: 'absolute', left: 380, top: 575, transform: 'rotate(4deg)', background: C.mint, border: `5px solid ${C.ink}`, borderRadius: 12,
      boxShadow: `6px 6px 0 ${C.ink}`, padding: '6px 18px', fontFamily: 'Archivo', fontWeight: 900, fontSize: 38, color: C.ink}}>2-min daily routine</div>
    <div style={{position: 'absolute', left: 710, top: 50, width: 640, whiteSpace: 'nowrap', fontFamily: 'Archivo', fontWeight: 900, color: C.ink, lineHeight: 0.86, letterSpacing: -7}}>
      <div style={{fontSize: 150}}>LIMIT</div>
      <div style={{fontSize: 118, color: C.red, letterSpacing: -5}}>PLAYBOOK</div>
    </div>
    <div style={{position: 'absolute', left: 716, top: 330, background: C.card, border: `5px solid ${C.ink}`, borderRadius: 14, boxShadow: `8px 8px 0 ${C.ink}`,
      padding: '8px 20px', fontFamily: 'Archivo', fontWeight: 900, fontSize: 48, color: C.ink, letterSpacing: -1}}>free · 8 lessons</div>
    <Img src={staticFile('sage/s-point.png')} style={{position: 'absolute', height: 520, right: 10, bottom: -250, transform: 'scaleX(-1)'}} />
  </AbsoluteFill>
);
