import React from 'react';

export const Icon = ({kind, color = '#4E8CFF', size = 72}: {kind: 'browser' | 'domain' | 'server' | 'lock' | 'check' | 'terminal'; color?: string; size?: number}) => {
  const common = {fill: 'none', stroke: color, strokeWidth: 3, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const};
  const shapes = {
    browser: <><rect {...common} x="7" y="13" width="50" height="38" rx="5"/><path {...common} d="M7 24h50M15 19h1M20 19h1"/></>,
    domain: <><circle {...common} cx="32" cy="32" r="24"/><path {...common} d="M8 32h48M32 8c8 8 8 40 0 48M32 8c-8 8-8 40 0 48"/></>,
    server: <><rect {...common} x="8" y="10" width="48" height="18" rx="3"/><rect {...common} x="8" y="36" width="48" height="18" rx="3"/><path {...common} d="M16 19h1M16 45h1M25 19h20M25 45h20"/></>,
    lock: <><rect {...common} x="13" y="29" width="38" height="27" rx="4"/><path {...common} d="M21 29v-8a11 11 0 0 1 22 0v8M32 39v7"/></>,
    check: <path {...common} strokeWidth="6" d="m12 34 13 13 28-31"/>,
    terminal: <><rect {...common} x="6" y="10" width="52" height="44" rx="5"/><path {...common} d="m15 23 8 8-8 8M30 42h16"/></>,
  };
  return <svg width={size} height={size} viewBox="0 0 64 64">{shapes[kind]}</svg>;
};
