# flex-monitor

A flexible React monitoring dashboard component for URLs, APIs, servers, and logs.

## Install

```bash
npm install flex-monitor
# peer deps
npm install react react-dom recharts
```

## Basic usage

```jsx
import { MonitorDashboard } from 'flex-monitor';

export default function App() {
  return <MonitorDashboard />;
}
```

Zero config — renders with demo data out of the box.

## With your own data

```jsx
import { MonitorDashboard } from 'flex-monitor';
import { useState } from 'react';

const initialMonitors = [
  {
    id: 1,
    name: 'My website',
    type: 'url',
    target: 'https://mysite.com',
    interval: '5m',
    threshold: 2,
    status: 'up',
    latency: 120,
    uptime: 99.9,
  },
  {
    id: 2,
    name: 'API health',
    type: 'api',
    target: 'https://api.mysite.com/health',
    interval: '1m',
    threshold: 1,
    status: 'up',
    latency: 88,
    uptime: 100,
  },
];

export default function App() {
  const [monitors, setMonitors] = useState(initialMonitors);

  return (
    <MonitorDashboard
      monitors={monitors}
      onAddMonitor={(m) => setMonitors(prev => [...prev, m])}
      onDeleteMonitor={(id) => setMonitors(prev => prev.filter(m => m.id !== id))}
      theme="light"
    />
  );
}
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `monitors` | `Monitor[]` | demo data | Array of monitor objects |
| `incidents` | `Incident[]` | demo data | Array of incident objects |
| `onAddMonitor` | `(monitor) => void` | internal state | Called when user saves a new monitor |
| `onDeleteMonitor` | `(id) => void` | internal state | Called when user deletes a monitor |
| `theme` | `'light' \| 'dark' \| 'auto'` | `'light'` | Visual theme |
| `defaultTab` | `'overview' \| 'monitors' \| 'incidents' \| 'add'` | `'overview'` | Starting tab |

## Monitor object shape

```ts
{
  id: number | string;
  name: string;
  type: 'url' | 'api' | 'server' | 'log';
  target: string;                         // URL, hostname, or file path
  interval: '30s' | '1m' | '5m' | '15m';
  threshold: number;                      // failures before alert
  status: 'up' | 'down' | 'warn';
  latency?: number;                       // ms (url/api)
  uptime?: number;                        // percentage (url/api)
  cpu?: number;                           // percentage (server)
  mem?: number;                           // percentage (server)
  errorsPerHour?: number;                 // (log)
}
```

## Incident object shape

```ts
{
  id: number | string;
  sev: 'crit' | 'warn' | 'ok';
  title: string;
  time: string;    // human-readable, e.g. "2m ago"
  ts: number;      // unix timestamp ms
  desc: string;
  resolved: boolean;
}
```

## Individual sub-components

Import tabs individually if you want to build a custom layout:

```jsx
import { Overview, Monitors, Incidents, AddMonitor } from 'flex-monitor';
```

## Dark mode

```jsx
<MonitorDashboard theme="dark" />
```

Or follow system preference:

```jsx
<MonitorDashboard theme="auto" />
```

## Fonts (optional)

The dashboard looks best with IBM Plex Sans + IBM Plex Mono. Add to your `index.html`:

```html
<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=IBM+Plex+Sans:wght@300;400;500&display=swap" rel="stylesheet" />
```

## Publishing to npm

```bash
npm run build      # bundles to /dist
npm publish        # requires npm login
```

## License

MIT
