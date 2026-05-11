import { ComponentType } from 'react';

export interface Monitor {
  id: number | string;
  name: string;
  type: 'url' | 'api' | 'server' | 'log';
  target: string;
  interval: '30s' | '1m' | '5m' | '15m';
  threshold: number;
  status: 'up' | 'down' | 'warn';
  latency?: number | null;
  uptime?: number | null;
  cpu?: number | null;
  mem?: number | null;
  errorsPerHour?: number | null;
}

export interface Incident {
  id: number | string;
  sev: 'crit' | 'warn' | 'ok';
  title: string;
  time: string;
  ts: number;
  desc: string;
  resolved: boolean;
}

export interface MonitorDashboardProps {
  /** Pre-loaded monitors. If omitted, demo data is used. */
  monitors?: Monitor[];
  /** Pre-loaded incidents. If omitted, demo data is used. */
  incidents?: Incident[];
  /** Called when the user saves a new monitor via the Add form. */
  onAddMonitor?: (monitor: Monitor) => void;
  /** Called when the user deletes a monitor. */
  onDeleteMonitor?: (id: number | string) => void;
  /** Visual theme. Defaults to 'light'. */
  theme?: 'light' | 'dark' | 'auto';
  /** Which tab to show initially. Defaults to 'overview'. */
  defaultTab?: 'overview' | 'monitors' | 'incidents' | 'add';
}

export declare const MonitorDashboard: ComponentType<MonitorDashboardProps>;
export declare const Overview: ComponentType<any>;
export declare const Monitors: ComponentType<any>;
export declare const Incidents: ComponentType<any>;
export declare const AddMonitor: ComponentType<any>;

export declare const INITIAL_MONITORS: Monitor[];
export declare const INITIAL_INCIDENTS: Incident[];

export default MonitorDashboard;
