import React, { useState } from 'react';
import { StatusDot, TypeBadge, Sparkline } from './Badges';
import { generateSparkData } from '../data';

function MonitorDetail({ monitor, onClose, onDelete }) {
  return (
    <div style={{
      position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.4)',
      display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100,
    }} onClick={onClose}>
      <div onClick={e => e.stopPropagation()} style={{
        background: 'var(--bg)', border: '0.5px solid var(--border)',
        borderRadius: 16, padding: 28, width: 420, maxWidth: '90vw',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
          <StatusDot status={monitor.status} />
          <span style={{ fontSize: 16, fontWeight: 500, color: 'var(--text)', flex: 1 }}>{monitor.name}</span>
          <TypeBadge type={monitor.type} />
        </div>
        <table style={{ width: '100%', fontSize: 13, borderCollapse: 'collapse' }}>
          {[
            ['Target', monitor.target],
            ['Interval', monitor.interval],
            ['Threshold', monitor.threshold + ' failures'],
            ['Status', monitor.status],
            monitor.latency != null ? ['Latency', monitor.latency + 'ms'] : null,
            monitor.uptime != null ? ['Uptime', monitor.uptime + '%'] : null,
            monitor.cpu != null ? ['CPU', monitor.cpu + '%'] : null,
            monitor.mem != null ? ['Memory', monitor.mem + '%'] : null,
            monitor.errorsPerHour != null ? ['Errors/hr', monitor.errorsPerHour] : null,
          ].filter(Boolean).map(([k, v]) => (
            <tr key={k}>
              <td style={{ color: 'var(--text-muted)', padding: '5px 0', width: '40%' }}>{k}</td>
              <td style={{ color: 'var(--text)', fontFamily: "'IBM Plex Mono', monospace", fontSize: 12 }}>{v}</td>
            </tr>
          ))}
        </table>
        <div style={{ display: 'flex', gap: 8, marginTop: 20 }}>
          <button onClick={onClose} style={{
            flex: 1, padding: '8px 0', borderRadius: 8,
            border: '0.5px solid var(--border)', background: 'transparent',
            color: 'var(--text)', cursor: 'pointer', fontSize: 13,
          }}>Close</button>
          <button onClick={() => { onDelete(monitor.id); onClose(); }} style={{
            padding: '8px 16px', borderRadius: 8,
            border: '0.5px solid #E24B4A', background: 'transparent',
            color: '#E24B4A', cursor: 'pointer', fontSize: 13,
          }}>Delete</button>
        </div>
      </div>
    </div>
  );
}

export default function Monitors({ monitors, onDelete, onAdd }) {
  const [selected, setSelected] = useState(null);
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');

  const filtered = monitors.filter(m => {
    if (filter !== 'all' && m.type !== filter) return false;
    if (search && !m.name.toLowerCase().includes(search.toLowerCase()) && !m.target.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const sparkCache = {};
  monitors.forEach(m => { sparkCache[m.id] = generateSparkData(m.status); });

  return (
    <div>
      {selected && (
        <MonitorDetail
          monitor={selected}
          onClose={() => setSelected(null)}
          onDelete={onDelete}
        />
      )}

      <div style={{ display: 'flex', gap: 8, marginBottom: 16, flexWrap: 'wrap' }}>
        <input
          type="text" placeholder="Search monitors…" value={search}
          onChange={e => setSearch(e.target.value)}
          style={{ flex: 1, minWidth: 180, fontFamily: "'IBM Plex Sans', sans-serif" }}
        />
        {['all', 'url', 'api', 'server', 'log'].map(f => (
          <button key={f} onClick={() => setFilter(f)} style={{
            padding: '6px 14px', borderRadius: 8,
            border: '0.5px solid var(--border)',
            background: filter === f ? 'var(--accent-dim)' : 'transparent',
            color: filter === f ? 'var(--accent)' : 'var(--text-muted)',
            cursor: 'pointer', fontSize: 12,
            fontFamily: "'IBM Plex Mono', monospace",
          }}>{f === 'all' ? 'All' : f.toUpperCase()}</button>
        ))}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 16 }}>
        {filtered.length === 0 && (
          <div style={{ textAlign: 'center', padding: '40px 0', color: 'var(--text-muted)', fontSize: 14 }}>No monitors match your filter.</div>
        )}
        {filtered.map(m => (
          <div key={m.id} onClick={() => setSelected(m)} style={{
            background: 'var(--card-bg)', border: '0.5px solid var(--border)',
            borderRadius: 12, padding: '12px 16px',
            display: 'flex', alignItems: 'center', gap: 12,
            cursor: 'pointer', transition: 'border-color 0.15s',
          }}
            onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--border-hover)'}
            onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border)'}
          >
            <StatusDot status={m.status} />
            <span style={{ fontSize: 14, fontWeight: 500, color: 'var(--text)', flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{m.name}</span>
            <TypeBadge type={m.type} />
            <span style={{ fontSize: 12, color: 'var(--text-muted)', width: 70, textAlign: 'right', flexShrink: 0, fontFamily: 'IBM Plex Mono' }}>
              {m.latency != null ? `${m.latency}ms` : m.cpu != null ? `CPU ${m.cpu}%` : m.errorsPerHour != null ? `${m.errorsPerHour}/hr` : '—'}
            </span>
            <span style={{ fontSize: 12, width: 52, textAlign: 'right', flexShrink: 0, fontFamily: 'IBM Plex Mono', color: m.uptime >= 99.9 ? '#1D9E75' : m.uptime >= 98 ? '#BA7517' : '#E24B4A' }}>
              {m.uptime != null ? `${m.uptime}%` : '—'}
            </span>
            <Sparkline data={sparkCache[m.id]} status={m.status} />
          </div>
        ))}
      </div>

      <button onClick={onAdd} style={{
        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
        width: '100%', padding: '10px 0',
        border: '0.5px dashed var(--border-hover)', borderRadius: 12,
        background: 'transparent', color: 'var(--text-muted)',
        cursor: 'pointer', fontSize: 13,
        transition: 'all 0.15s',
      }}
        onMouseEnter={e => { e.currentTarget.style.background = 'var(--card-bg)'; e.currentTarget.style.color = 'var(--text)'; }}
        onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--text-muted)'; }}
      >
        + Add monitor
      </button>
    </div>
  );
}
