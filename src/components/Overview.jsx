import React, { useState } from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import { SevBadge } from "./Badges";
import { generateLatencyHistory } from "../data";

const RANGES = { "1h": 12, "6h": 24, "24h": 48 };

function MetricCard({ icon, label, value, sub, subColor }) {
  return (
    <div
      style={{
        background: "var(--card-bg)",
        border: "0.5px solid var(--border)",
        borderRadius: 12,
        padding: "16px 20px",
        flex: 1,
        minWidth: 140,
      }}
    >
      <div
        style={{
          fontSize: 12,
          color: "var(--text-muted)",
          marginBottom: 8,
          display: "flex",
          alignItems: "center",
          gap: 6,
        }}
      >
        <span style={{ fontSize: 16 }}>{icon}</span> {label}
      </div>
      <div
        style={{
          fontSize: 26,
          fontWeight: 500,
          color: "var(--text)",
          fontFamily: "'IBM Plex Mono', monospace",
        }}
      >
        {value}
      </div>
      {sub && (
        <div
          style={{
            fontSize: 11,
            marginTop: 4,
            color: subColor || "var(--text-muted)",
          }}
        >
          {sub}
        </div>
      )}
    </div>
  );
}

export default function Overview({ monitors, incidents }) {
  const [range, setRange] = useState("24h");
  const pts = RANGES[range];
  const history = generateLatencyHistory(pts);

  const urlMonitors = monitors.filter((m) => m.type === "url");
  const urlUp = urlMonitors.filter((m) => m.status === "up").length;
  const apiMonitors = monitors.filter((m) => m.type === "api");
  const apiUp = apiMonitors.filter((m) => m.status === "up").length;
  const servers = monitors.filter((m) => m.type === "server");
  const avgCpu = servers.length
    ? Math.round(servers.reduce((a, s) => a + (s.cpu || 0), 0) / servers.length)
    : 0;
  const logErrors = monitors
    .filter((m) => m.type === "log")
    .reduce((a, l) => a + (l.errorsPerHour || 0), 0);

  const recentIncidents = incidents.slice(0, 4);

  return (
    <div>
      <div
        style={{ display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 28 }}
      >
        <MetricCard
          icon="🌐"
          label="URLs up"
          value={`${urlUp}/${urlMonitors.length}`}
          sub={
            urlUp < urlMonitors.length
              ? `${urlMonitors.length - urlUp} down`
              : "All healthy"
          }
          subColor={urlUp < urlMonitors.length ? "#E24B4A" : "#1D9E75"}
        />
        <MetricCard
          icon="🖥"
          label="Avg CPU"
          value={`${avgCpu}%`}
          sub={avgCpu > 70 ? "High load" : "Normal"}
          subColor={avgCpu > 70 ? "#BA7517" : "#1D9E75"}
        />
        <MetricCard
          icon="⚡"
          label="API health"
          value={`${apiMonitors.length ? Math.round((apiUp / apiMonitors.length) * 100) : 100}%`}
          sub={`${apiUp}/${apiMonitors.length} passing`}
          subColor={apiUp === apiMonitors.length ? "#1D9E75" : "#E24B4A"}
        />
        <MetricCard
          icon="📋"
          label="Log errors"
          value={logErrors}
          sub="last hour"
          subColor={logErrors > 10 ? "#E24B4A" : "#1D9E75"}
        />
      </div>

      <div style={{ marginBottom: 28 }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: 12,
          }}
        >
          <span
            style={{
              fontSize: 12,
              fontWeight: 500,
              color: "var(--text-muted)",
              letterSpacing: "0.06em",
              textTransform: "uppercase",
            }}
          >
            Response time
          </span>
          <div style={{ display: "flex", gap: 4 }}>
            {Object.keys(RANGES).map((r) => (
              <button
                key={r}
                onClick={() => setRange(r)}
                style={{
                  fontSize: 11,
                  padding: "3px 9px",
                  borderRadius: 6,
                  border: "0.5px solid var(--border)",
                  background: range === r ? "var(--accent-dim)" : "transparent",
                  color: range === r ? "var(--accent)" : "var(--text-muted)",
                  cursor: "pointer",
                  fontFamily: "'IBM Plex Mono', monospace",
                }}
              >
                {r}
              </button>
            ))}
          </div>
        </div>
        <div
          style={{
            background: "var(--card-bg)",
            border: "0.5px solid var(--border)",
            borderRadius: 12,
            padding: "16px 12px 8px",
          }}
        >
          <ResponsiveContainer width="100%" height={180}>
            <AreaChart
              data={history}
              margin={{ top: 4, right: 8, left: -20, bottom: 0 }}
            >
              <defs>
                <linearGradient id="latGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#378ADD" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#378ADD" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="rgba(128,128,128,0.1)"
              />
              <XAxis
                dataKey="time"
                tick={{
                  fontSize: 10,
                  fill: "var(--text-muted)",
                  fontFamily: "IBM Plex Mono",
                }}
                tickLine={false}
                interval={Math.floor(pts / 6)}
              />
              <YAxis
                tick={{
                  fontSize: 10,
                  fill: "var(--text-muted)",
                  fontFamily: "IBM Plex Mono",
                }}
                tickLine={false}
                axisLine={false}
                tickFormatter={(v) => `${v}ms`}
              />
              <Tooltip
                contentStyle={{
                  background: "var(--card-bg)",
                  border: "0.5px solid var(--border)",
                  borderRadius: 8,
                  fontSize: 12,
                  fontFamily: "IBM Plex Mono",
                }}
                formatter={(v) => [`${v}ms`, "Latency"]}
              />
              <Area
                type="monotone"
                dataKey="latency"
                stroke="#378ADD"
                strokeWidth={1.5}
                fill="url(#latGrad)"
                dot={false}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div>
        <span
          style={{
            fontSize: 12,
            fontWeight: 500,
            color: "var(--text-muted)",
            letterSpacing: "0.06em",
            textTransform: "uppercase",
            display: "block",
            marginBottom: 12,
          }}
        >
          Recent alerts
        </span>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {recentIncidents.map((inc) => (
            <div
              key={inc.id}
              style={{
                background: "var(--card-bg)",
                border: "0.5px solid var(--border)",
                borderLeft: `3px solid ${inc.sev === "crit" ? "#E24B4A" : inc.sev === "warn" ? "#BA7517" : "#1D9E75"}`,
                borderRadius: 10,
                padding: "10px 14px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  marginBottom: 3,
                }}
              >
                <SevBadge sev={inc.sev} />
                <span
                  style={{
                    fontSize: 13,
                    fontWeight: 500,
                    color: "var(--text)",
                    flex: 1,
                  }}
                >
                  {inc.title}
                </span>
                <span
                  style={{
                    fontSize: 11,
                    color: "var(--text-muted)",
                    fontFamily: "IBM Plex Mono",
                  }}
                >
                  {inc.time}
                </span>
              </div>
              <div style={{ fontSize: 12, color: "var(--text-muted)" }}>
                {inc.desc}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
