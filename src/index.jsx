import React, { useState } from 'react';
import Overview from './components/Overview';
import Monitors from './components/Monitors';
import Incidents from './components/Incidents';
import AddMonitor from './components/AddMonitor';
import { INITIAL_MONITORS, INITIAL_INCIDENTS } from './data';
import './styles.css';

const TABS = [
  { id: 'overview', label: 'Overview' },
  { id: 'monitors', label: 'Monitors' },
  { id: 'incidents', label: 'Incidents' },
  { id: 'add', label: '+ Add' },
];

let nextId = 100;

/**
 * MonitorDashboard
 *
 * Props:
 *   monitors       — array of monitor objects (optional, uses demo data if omitted)
 *   incidents      — array of incident objects (optional, uses demo data if omitted)
 *   onAddMonitor   — (monitor) => void  called when user saves a new monitor
 *   onDeleteMonitor— (id) => void       called when user deletes a monitor
 *   theme          — 'light' | 'dark' | 'auto'  (default: 'light')
 *   defaultTab     — 'overview' | 'monitors' | 'incidents' | 'add'
 */
export function MonitorDashboard({
  monitors: externalMonitors,
  incidents: externalIncidents,
  onAddMonitor,
  onDeleteMonitor,
  theme = 'light',
  defaultTab = 'overview',
}) {
  const isControlled = !!externalMonitors;
  const [internalMonitors, setInternalMonitors] = useState(INITIAL_MONITORS);
  const [internalIncidents] = useState(INITIAL_INCIDENTS);
  const [tab, setTab] = useState(defaultTab);
  const [dark, setDark] = useState(theme === 'dark');

  const monitors = isControlled ? externalMonitors : internalMonitors;
  const incidents = externalIncidents || internalIncidents;

  function handleAdd(m) {
    const newMonitor = { ...m, id: nextId++ };
    if (onAddMonitor) {
      onAddMonitor(newMonitor);
    } else {
      setInternalMonitors(prev => [...prev, newMonitor]);
    }
    setTab('monitors');
  }

  function handleDelete(id) {
    if (onDeleteMonitor) {
      onDeleteMonitor(id);
    } else {
      setInternalMonitors(prev => prev.filter(m => m.id !== id));
    }
  }

  const openCount = incidents.filter(i => !i.resolved).length;
  const themeClass = theme === 'auto'
    ? (dark ? 'fm-dark' : 'fm-light')
    : (theme === 'dark' ? 'fm-dark' : 'fm-light');

  return (
    <div className={`fm-root ${themeClass}`}>
      <div className="fm-container">
        {/* Header */}
        <div className="fm-header">
          <div className="fm-header-left">
            <div className="fm-logo">📡</div>
            <span className="fm-title">FlexMonitor</span>
            <span className="fm-badge fm-badge-neutral">{monitors.length} monitors</span>
          </div>
          <div className="fm-header-right">
            {openCount > 0 && (
              <span className="fm-badge fm-badge-crit">{openCount} open</span>
            )}
            <button className="fm-icon-btn" onClick={() => setDark(d => !d)} title="Toggle theme">
              {dark ? '☀️' : '🌙'}
            </button>
          </div>
        </div>

        {/* Nav */}
        <div className="fm-nav">
          {TABS.map(t => (
            <button
              key={t.id}
              className={`fm-nav-btn ${tab === t.id ? 'fm-nav-btn--active' : ''}`}
              onClick={() => setTab(t.id)}
            >
              {t.label}
              {t.id === 'incidents' && openCount > 0 && (
                <span className="fm-nav-badge">{openCount}</span>
              )}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="fm-content">
          {tab === 'overview'  && <Overview monitors={monitors} incidents={incidents} />}
          {tab === 'monitors'  && <Monitors monitors={monitors} onDelete={handleDelete} onAdd={() => setTab('add')} />}
          {tab === 'incidents' && <Incidents incidents={incidents} />}
          {tab === 'add'       && <AddMonitor onSave={handleAdd} onCancel={() => setTab('monitors')} />}
        </div>
      </div>
    </div>
  );
}

// Named re-exports for advanced use
export { Overview, Monitors, Incidents, AddMonitor };
export { INITIAL_MONITORS, INITIAL_INCIDENTS } from './data';

export default MonitorDashboard;
