import React from 'react';
import {AbsoluteFill} from 'remotion';

export const Frame = ({children, step}: {children: React.ReactNode; step: number}) => {
  return <AbsoluteFill style={{background: 'radial-gradient(circle at 80% 15%, #153E70 0%, #08111F 46%, #050A13 100%)', color: '#F8FAFC', fontFamily: '"Noto Sans SC", "Microsoft YaHei", sans-serif', padding: 120}}>
    <div style={{position: 'absolute', inset: 0, opacity: 0.16, backgroundImage: 'linear-gradient(#4e8cff33 1px, transparent 1px), linear-gradient(90deg, #4e8cff33 1px, transparent 1px)', backgroundSize: '64px 64px'}} />
    {children}
    <div style={{position: 'absolute', bottom: 50, left: 120, right: 120, height: 6, background: '#1D3148', borderRadius: 9}}><div style={{height: '100%', width: `${(step / 6) * 100}%`, background: '#4E8CFF', borderRadius: 9}} /></div>
  </AbsoluteFill>;
};
