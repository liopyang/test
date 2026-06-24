import React from 'react';
import {interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {Frame} from '../components/Frame';
import {Icon} from '../components/Icon';
import type {SceneData} from '../data/scenes';

const codeByStep: Record<number, string[]> = {
  2: ['ssh deploy@example.com', 'sudo ufw allow 80,443/tcp', 'sudo adduser deploy'],
  3: ['services:', '  nginx:', '    image: nginx:alpine', '    volumes: ["./dist:/usr/share/nginx/html:ro"]'],
  4: ['A  example.com  →  SERVER_IP', 'certbot --nginx -d example.com', 'HTTPS  ✓  自动续期'],
  6: ['curl -I https://example.com', 'docker compose logs -f', '备份 · 更新 · 监控'],
};

export const Scene = ({data}: {data: SceneData}) => {
  const frame = useCurrentFrame(); const {fps} = useVideoConfig();
  const enter = spring({frame, fps, config: {damping: 200}});
  const y = interpolate(enter, [0, 1], [40, 0]);
  const opacity = interpolate(frame, [0, 12], [0, 1], {extrapolateRight: 'clamp'});
  const icons: Array<'browser' | 'domain' | 'server' | 'terminal' | 'lock' | 'check'> = ['browser', 'domain', 'server', 'terminal', 'lock', 'check'];
  const lines = codeByStep[data.step];
  return <Frame step={data.step}>
    <div style={{position: 'relative', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between'}}>
      <div style={{opacity, transform: `translateY(${y}px)`}}>
        <div style={{color: '#7DB2FF', fontSize: 30, letterSpacing: 5, fontWeight: 700}}>{data.eyebrow}</div>
        <h1 style={{fontSize: 74, lineHeight: 1.18, maxWidth: 1450, margin: '24px 0 0', letterSpacing: -2}}>{data.title}</h1>
      </div>
      {data.step === 1 ? <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-around', padding: '0 45px'}}>{icons.slice(0, 4).map((icon, i) => <React.Fragment key={icon}><div style={{textAlign: 'center', transform: `scale(${spring({frame: frame - i * 7, fps, config: {damping: 200}})})`}}><Icon kind={icon}/><div style={{marginTop: 14, color: '#B5CAE0', fontSize: 27}}>{['浏览器', 'DNS', '服务器', 'Nginx'][i]}</div></div>{i < 3 && <div style={{fontSize: 65, color: '#4E8CFF'}}>→</div>}</React.Fragment>)}</div> : lines ? <div style={{alignSelf: 'center', width: 1250, background: '#091827E6', border: '1px solid #2B5785', borderRadius: 28, padding: '38px 52px', boxShadow: '0 24px 60px #0007'}}><div style={{display: 'flex', gap: 10, marginBottom: 28}}>{['#FF6B6B', '#FBBF24', '#34D399'].map(c => <div key={c} style={{width: 14, height: 14, borderRadius: 10, background: c}} />)}</div>{lines.map((line, i) => <div key={line} style={{fontFamily: 'JetBrains Mono, Consolas, monospace', fontSize: 31, color: i === lines.length - 1 ? '#55D7A1' : '#D5E6FA', lineHeight: 1.7, opacity: interpolate(frame, [18 + i * 9, 32 + i * 9], [0, 1], {extrapolateRight: 'clamp'})}}>{line}</div>)}</div> : <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 60}}><Icon kind="browser" size={180}/><div style={{fontSize: 100, color: '#4E8CFF'}}>→</div><Icon kind="server" color="#55D7A1" size={220}/><div style={{fontSize: 100, color: '#4E8CFF'}}>→</div><Icon kind="lock" color="#FBBF24" size={180}/></div>}
      <div style={{maxWidth: 1500, borderLeft: '6px solid #34D399', paddingLeft: 28, paddingBottom: 70}}><div style={{fontSize: 33, lineHeight: 1.55, color: '#E7F0FA'}}>{data.caption}</div></div>
    </div>
  </Frame>;
};
