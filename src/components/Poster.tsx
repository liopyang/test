import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Icon} from './Icon';

export const Poster = () => <AbsoluteFill style={{background: 'radial-gradient(circle at 75% 20%, #E5EEFf, #F7F8FA 60%)', color: '#172033', fontFamily: '"Noto Sans SC", "Microsoft YaHei", sans-serif', padding: 90, overflow: 'hidden'}}>
  <div style={{fontSize: 32, color: '#7DB2FF', letterSpacing: 4}}>B站 · 服务器部署入门</div>
  <div style={{fontSize: 104, fontWeight: 800, lineHeight: 1.15, marginTop: 54}}>怎么在服务器上<br/><span style={{color: '#059669'}}>部署网站？</span></div>
  <div style={{fontSize: 36, color: '#526070', marginTop: 35}}>从 0 到可访问：Docker · Nginx · HTTPS</div>
  <div style={{position: 'absolute', right: 160, bottom: 140, display: 'flex', gap: 38, alignItems: 'center'}}><Icon kind="browser" size={150}/><div style={{fontSize: 95, color: '#4E8CFF'}}>→</div><Icon kind="server" color="#55D7A1" size={180}/><div style={{fontSize: 95, color: '#4E8CFF'}}>→</div><Icon kind="lock" color="#FBBF24" size={150}/></div>
</AbsoluteFill>;
