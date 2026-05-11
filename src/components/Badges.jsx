import React from 'react';

export function StatusDot({ status }) {
  const colors = { up: '#1D9E75', down: '#E24B4A', warn: '#BA7517' };
  const shadows = {
    up: '0 0 0 3px rgba(29,158,117,0.2)',
    down: '0 0 0 3px rgba(226,75,74,0.2)',
    warn: '0 0 0 3px rgba(186,117,23,0.2)',
  };
  return (
    <span style={{
      display: 'inline-block',
      width: 9, height: 9,
      borderRadius: '50%',
      background: colors[status] || '#888',
      boxShadow: shadows[status] || 'none',
      flexShrink: 0,
    }} />
  );
}

export function TypeBadge({ type }) {
  const labels = { url: 'URL', api: 'API', server: 'Server', log: 'Log' };
  const colors = {
    url: { bg: '#E6F1FB', text: '#0C447C' },
    api: { bg: '#EEEDFE', text: '#3C3489' },
    server: { bg: '#EAF3DE', text: '#27500A' },
    log: { bg: '#FAEEDA', text: '#633806' },
  };
  const c = colors[type] || { bg: '#eee', text: '#333' };
  return (
    <span style={{
      fontSize: 11, padding: '2px 8px', borderRadius: 20,
      background: c.bg, color: c.text, fontFamily: "'IBM Plex Mono', monospace",
      fontWeight: 500, flexShrink: 0,
    }}>
      {labels[type] || type}
    </span>
  );
}

export function Sparkline({ data, status }) {
  if (!data || data.length < 2) return null;
  const w = 80, h = 28;
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;
  const pts = data.map((v, i) => {
    const x = (i / (data.length - 1)) * w;
    const y = h - ((v - min) / range) * (h - 4) - 2;
    return `${x},${y}`;
  }).join(' ');
  const color = status === 'down' ? '#E24B4A' : status === 'warn' ? '#BA7517' : '#1D9E75';
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{ flexShrink: 0 }}>
      <polyline points={pts} fill="none" stroke={color} strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function SevBadge({ sev }) {
  const map = {
    crit: { label: 'Critical', bg: '#FCEBEB', text: '#A32D2D', border: '#E24B4A' },
    warn: { label: 'Warning', bg: '#FAEEDA', text: '#633806', border: '#BA7517' },
    ok: { label: 'Resolved', bg: '#E1F5EE', text: '#085041', border: '#1D9E75' },
  };
  const s = map[sev] || map.ok;
  return (
    <span style={{
      fontSize: 10, padding: '2px 7px', borderRadius: 20,
      background: s.bg, color: s.text,
      border: `0.5px solid ${s.border}`,
      fontFamily: "'IBM Plex Mono', monospace", fontWeight: 500,
    }}>
      {s.label}
    </span>
  );
}
