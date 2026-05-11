import React, { useState } from 'react';
import { SevBadge } from './Badges';

export default function Incidents({ incidents }) {
  const [filter, setFilter] = useState('all');

  const filtered = incidents.filter(inc => {
    if (filter === 'open') return !inc.resolved;
    if (filter === 'resolved') return inc.resolved;
    return true;
  });

  return (
    <div>
      <div style={{ display: 'flex', gap: 6, marginBottom: 16 }}>
        {['all', 'open', 'resolved'].map(f => (
          <button key={f} onClick={() => setFilter(f)} style={{
            padding: '5px 14px', borderRadius: 8,
            border: '0.5px solid var(--border)',
            background: filter === f ? 'var(--accent-dim)' : 'transparent',
            color: filter === f ? 'var(--accent)' : 'var(--text-muted)',
            cursor: 'pointer', fontSize: 12,
            fontFamily: "'IBM Plex Mono', monospace",
            textTransform: 'capitalize',
          }}>{f}</button>
        ))}
        <span style={{ marginLeft: 'auto', fontSize: 12, color: 'var(--text-muted)', alignSelf: 'center', fontFamily: 'IBM Plex Mono' }}>
          {filtered.length} event{filtered.length !== 1 ? 's' : ''}
        </span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {filtered.length === 0 && (
          <div style={{ textAlign: 'center', padding: '40px 0', color: 'var(--text-muted)', fontSize: 14 }}>No incidents.</div>
        )}
        {filtered.map(inc => (
          <div key={inc.id} style={{
            background: 'var(--card-bg)', border: '0.5px solid var(--border)',
            borderLeft: `3px solid ${inc.sev === 'crit' ? '#E24B4A' : inc.sev === 'warn' ? '#BA7517' : '#1D9E75'}`,
            borderRadius: 10, padding: '12px 16px',
            opacity: inc.resolved ? 0.7 : 1,
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4, flexWrap: 'wrap' }}>
              <SevBadge sev={inc.sev} />
              <span style={{ fontSize: 13, fontWeight: 500, color: 'var(--text)', flex: 1 }}>{inc.title}</span>
              <span style={{ fontSize: 11, color: 'var(--text-muted)', fontFamily: 'IBM Plex Mono' }}>{inc.time}</span>
            </div>
            <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{inc.desc}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
