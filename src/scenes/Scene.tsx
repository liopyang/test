import React from 'react';
import {interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {Frame} from '../components/Frame';
import {Icon} from '../components/Icon';
import type {SceneData} from '../data/scenes';

export const Scene = ({data}: {data: SceneData}) => {
  const frame = useCurrentFrame(); const {fps, durationInFrames} = useVideoConfig();
  const enter = spring({frame, fps, config: {damping: 200}});
  const y = interpolate(enter, [0, 1], [40, 0]);
  const title = data.title.slice(0, Math.ceil(interpolate(frame, [0, 40], [0, data.title.length], {extrapolateRight: 'clamp'})));
  const beatLength = Math.max(70, Math.floor((durationInFrames - 80) / data.visuals.length));
  const active = Math.min(data.visuals.length - 1, Math.max(0, Math.floor((frame - 55) / beatLength)));
  const beatFrame = Math.max(0, frame - 55 - active * beatLength);
  const cardIn = spring({frame: beatFrame, fps, config: {damping: 200}});
  const subtitle = data.narration.slice(0, Math.ceil(interpolate(frame, [50, durationInFrames - 50], [0, data.narration.length], {extrapolateRight: 'clamp'})));
  const icon: 'browser' | 'domain' | 'server' | 'terminal' | 'lock' | 'check' = data.step === 0 ? 'browser' : data.step === 1 ? ['browser', 'domain', 'server', 'terminal'][active] as 'browser' | 'domain' | 'server' | 'terminal' : data.step === 4 ? 'lock' : data.step === 6 ? 'check' : 'terminal';
  return <Frame step={data.step}>
    <div style={{position: 'relative', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between'}}>
      <div style={{transform: `translateY(${y}px)`}}>
        <div style={{color: '#2563EB', fontSize: 30, letterSpacing: 5, fontWeight: 700}}>{data.eyebrow}</div>
        <h1 style={{fontSize: 74, lineHeight: 1.18, maxWidth: 1450, margin: '24px 0 0', letterSpacing: -2}}>{title}<span style={{color: '#2563EB'}}>|</span></h1>
      </div>
      <div style={{alignSelf: 'center', width: 1220, minHeight: 260, background: '#FFFFFFE8', border: '1px solid #D5DAE1', borderRadius: 28, padding: '45px 58px', boxShadow: '0 18px 45px #1F29371C', display: 'flex', alignItems: 'center', gap: 44, transform: `translateY(${interpolate(cardIn, [0, 1], [32, 0])}px) scale(${interpolate(cardIn, [0, 1], [0.96, 1])})`}}><Icon kind={icon} color={data.step === 6 ? '#059669' : '#2563EB'} size={126}/><div><div style={{fontSize: 22, color: '#667085', letterSpacing: 3, marginBottom: 15}}>画面要点 {active + 1} / {data.visuals.length}</div><div style={{fontFamily: data.step >= 2 ? 'JetBrains Mono, Consolas, monospace' : '"Noto Sans SC", sans-serif', fontSize: 42, color: '#172033', fontWeight: 700}}>{data.visuals[active]}</div></div></div>
      <div style={{maxWidth: 1560, borderLeft: '6px solid #059669', paddingLeft: 28, paddingBottom: 70}}><div style={{fontSize: 31, lineHeight: 1.55, color: '#283548', minHeight: 95}}>{subtitle}<span style={{color: '#2563EB'}}>|</span></div></div>
    </div>
  </Frame>;
};
