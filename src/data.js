export const INITIAL_MONITORS = [
  { id: 1, name: 'app.example.com', type: 'url', target: 'https://app.example.com', interval: '5m', threshold: 2, status: 'up', latency: 142, uptime: 99.9 },
  { id: 2, name: 'api.example.com', type: 'url', target: 'https://api.example.com', interval: '1m', threshold: 1, status: 'down', latency: null, uptime: 97.2 },
  { id: 3, name: '/v2/users endpoint', type: 'api', target: 'https://api.example.com/v2/users', interval: '1m', threshold: 2, status: 'up', latency: 88, uptime: 100 },
  { id: 4, name: '/v2/orders endpoint', type: 'api', target: 'https://api.example.com/v2/orders', interval: '1m', threshold: 2, status: 'up', latency: 104, uptime: 100 },
  { id: 5, name: 'web-server-01', type: 'server', target: '10.0.0.1', interval: '30s', threshold: 2, status: 'warn', latency: null, uptime: null, cpu: 71, mem: 84 },
  { id: 6, name: 'web-server-02', type: 'server', target: '10.0.0.2', interval: '30s', threshold: 2, status: 'up', latency: null, uptime: null, cpu: 38, mem: 52 },
  { id: 7, name: 'nginx error log', type: 'log', target: '/var/log/nginx/error.log', interval: '1m', threshold: 2, status: 'warn', latency: null, uptime: null, errorsPerHour: 14 },
];

export const INITIAL_INCIDENTS = [
  { id: 1, sev: 'crit', title: 'api.example.com — HTTP 503', time: '2m ago', ts: Date.now() - 2 * 60000, desc: 'Site unreachable from 3/3 probe regions.', resolved: false },
  { id: 2, sev: 'warn', title: 'web-server-01 — CPU spike', time: '18m ago', ts: Date.now() - 18 * 60000, desc: 'CPU exceeded 70% threshold for 5 consecutive minutes.', resolved: false },
  { id: 3, sev: 'warn', title: 'nginx error log — error rate up', time: '44m ago', ts: Date.now() - 44 * 60000, desc: 'Error rate crossed 10/hr threshold.', resolved: false },
  { id: 4, sev: 'ok', title: 'app.example.com — recovered', time: '2h ago', ts: Date.now() - 2 * 3600000, desc: 'Service back online after 4-minute outage.', resolved: true },
  { id: 5, sev: 'crit', title: 'web-server-03 — disk full', time: '5h ago', ts: Date.now() - 5 * 3600000, desc: '/data partition reached 95% capacity.', resolved: true },
  { id: 6, sev: 'ok', title: 'web-server-03 — disk cleared', time: '4h ago', ts: Date.now() - 4 * 3600000, desc: 'Old logs rotated; disk now at 61%.', resolved: true },
];

export const TYPE_LABELS = { url: 'URL', api: 'API', server: 'Server', log: 'Log' };
export const TYPE_COLORS = { url: '#185FA5', api: '#3C3489', server: '#27500A', log: '#633806' };
export const TYPE_BG = { url: '#E6F1FB', api: '#EEEDFE', server: '#EAF3DE', log: '#FAEEDA' };

export function generateSparkData(status, count = 20) {
  return Array.from({ length: count }, (_, i) => {
    const base = status === 'down' ? 280 : status === 'warn' ? 180 : 100;
    const noise = (Math.random() - 0.5) * 80;
    return Math.max(40, Math.round(base + noise));
  });
}

export function generateLatencyHistory(hours = 24) {
  return Array.from({ length: hours }, (_, i) => ({
    time: `${String(i).padStart(2, '0')}:00`,
    latency: Math.round(80 + Math.random() * 240),
    errors: Math.floor(Math.random() * 8),
  }));
}
