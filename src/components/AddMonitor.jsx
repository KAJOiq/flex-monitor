import React, { useState } from 'react';

const TYPES = [
  { value: 'url', label: 'URL / uptime', placeholder: 'https://example.com' },
  { value: 'api', label: 'API endpoint', placeholder: 'https://api.example.com/health' },
  { value: 'server', label: 'Server metrics', placeholder: '10.0.0.1 or hostname' },
  { value: 'log', label: 'Custom log', placeholder: '/var/log/app/error.log' },
];

export default function AddMonitor({ onSave, onCancel }) {
  const [form, setForm] = useState({ name: '', type: 'url', target: '', interval: '5m', threshold: '2' });
  const [error, setError] = useState('');

  const typeInfo = TYPES.find(t => t.value === form.type);

  function handleSubmit() {
    if (!form.name.trim()) { setError('Name is required.'); return; }
    if (!form.target.trim()) { setError('Target is required.'); return; }
    setError('');
    onSave({
      ...form,
      threshold: parseInt(form.threshold),
      status: 'up',
      latency: form.type === 'url' || form.type === 'api' ? Math.round(80 + Math.random() * 120) : null,
      uptime: form.type === 'url' || form.type === 'api' ? 100 : null,
      cpu: form.type === 'server' ? Math.round(20 + Math.random() * 50) : null,
      mem: form.type === 'server' ? Math.round(30 + Math.random() * 50) : null,
      errorsPerHour: form.type === 'log' ? 0 : null,
    });
  }

  function field(label, key, props = {}) {
    return (
      <div style={{ marginBottom: 14 }}>
        <label style={{ display: 'block', fontSize: 12, color: 'var(--text-muted)', marginBottom: 5 }}>{label}</label>
        <input
          {...props}
          value={form[key]}
          onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))}
          style={{ width: '100%', fontFamily: "'IBM Plex Sans', sans-serif" }}
        />
      </div>
    );
  }

  return (
    <div>
      <div style={{ background: 'var(--card-bg)', border: '0.5px solid var(--border)', borderRadius: 14, padding: 24 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginBottom: 0 }}>
          <div>
            <label style={{ display: 'block', fontSize: 12, color: 'var(--text-muted)', marginBottom: 5 }}>Name</label>
            <input
              type="text" placeholder="My service" value={form.name}
              onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
              style={{ width: '100%', fontFamily: "'IBM Plex Sans', sans-serif" }}
            />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: 12, color: 'var(--text-muted)', marginBottom: 5 }}>Type</label>
            <select
              value={form.type}
              onChange={e => setForm(f => ({ ...f, type: e.target.value }))}
              style={{ width: '100%', fontFamily: "'IBM Plex Sans', sans-serif" }}
            >
              {TYPES.map(t => <option key={t.value} value={t.value}>{t.label}</option>)}
            </select>
          </div>
        </div>

        <div style={{ marginBottom: 14, marginTop: 14 }}>
          <label style={{ display: 'block', fontSize: 12, color: 'var(--text-muted)', marginBottom: 5 }}>Target</label>
          <input
            type="text" placeholder={typeInfo.placeholder} value={form.target}
            onChange={e => setForm(f => ({ ...f, target: e.target.value }))}
            style={{ width: '100%', fontFamily: "'IBM Plex Sans', sans-serif" }}
          />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginBottom: 20 }}>
          <div>
            <label style={{ display: 'block', fontSize: 12, color: 'var(--text-muted)', marginBottom: 5 }}>Check interval</label>
            <select value={form.interval} onChange={e => setForm(f => ({ ...f, interval: e.target.value }))} style={{ width: '100%' }}>
              <option value="30s">Every 30 seconds</option>
              <option value="1m">Every 1 minute</option>
              <option value="5m">Every 5 minutes</option>
              <option value="15m">Every 15 minutes</option>
            </select>
          </div>
          <div>
            <label style={{ display: 'block', fontSize: 12, color: 'var(--text-muted)', marginBottom: 5 }}>Alert after</label>
            <select value={form.threshold} onChange={e => setForm(f => ({ ...f, threshold: e.target.value }))} style={{ width: '100%' }}>
              <option value="1">1 failure</option>
              <option value="2">2 failures</option>
              <option value="3">3 failures</option>
            </select>
          </div>
        </div>

        {error && <div style={{ fontSize: 12, color: '#E24B4A', marginBottom: 14 }}>{error}</div>}

        <div style={{ display: 'flex', gap: 8 }}>
          <button onClick={handleSubmit} style={{
            flex: 1, padding: '9px 0', borderRadius: 8,
            border: '0.5px solid var(--accent)',
            background: 'var(--accent-dim)', color: 'var(--accent)',
            cursor: 'pointer', fontSize: 13, fontWeight: 500,
          }}>Save monitor</button>
          {onCancel && (
            <button onClick={onCancel} style={{
              padding: '9px 18px', borderRadius: 8,
              border: '0.5px solid var(--border)', background: 'transparent',
              color: 'var(--text-muted)', cursor: 'pointer', fontSize: 13,
            }}>Cancel</button>
          )}
        </div>
      </div>
    </div>
  );
}
