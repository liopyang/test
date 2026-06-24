import React from 'react';
import {AbsoluteFill} from 'remotion';

export const Frame = ({children, step}: {children: React.ReactNode; step: number}) => {
  return <AbsoluteFill style={{background: 'radial-gradient(circle at 82% 12%, #EEF1F5 0%, #F9FAFB 48%, #E7EAEE 100%)', color: '#172033', fontFamily: '"Noto Sans SC", "Microsoft YaHei", sans-serif', padding: 120}}>
    <div style={{position: 'absolute', inset: 0, opacity: 0.55, backgroundImage: 'linear-gradient(#D7DCE4 1px, transparent 1px), linear-gradient(90deg, #D7DCE4 1px, transparent 1px)', backgroundSize: '64px 64px'}} />
    {children}
    <div style={{position: 'absolute', bottom: 50, left: 120, right: 120, height: 6, background: '#D5DAE1', borderRadius: 9}}><div style={{height: '100%', width: `${(step / 6) * 100}%`, background: '#2563EB', borderRadius: 9}} /></div>
  </AbsoluteFill>;
};
