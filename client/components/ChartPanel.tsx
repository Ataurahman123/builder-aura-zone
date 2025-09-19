import React from "react";
import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid, BarChart, Bar, AreaChart, Area } from "recharts";

interface ChartPanelProps {
  title: string;
  data: { name: string; value: number; value2?: number }[];
  variant?: "line" | "bar" | "area";
  color?: string;
  subtitle?: string;
}

export default function ChartPanel({ title, data, variant = "line", color = "#00E6FF", subtitle }: ChartPanelProps) {
  const id = `chart-${title.replace(/\s+/g, "-")}`;

  return (
    <div className="panel-blynk rounded-2xl p-5 border bg-gradient-to-br from-[#071022] to-[#07172a]/60">
      <div className="mb-4">
        <h3 className="text-sm font-medium text-muted-foreground">{title}</h3>
        {subtitle && <p className="text-xs text-muted-foreground mt-1">{subtitle}</p>}
      </div>
      <div className="h-56">
        <ResponsiveContainer width="100%" height="100%">
          {variant === "bar" ? (
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" />
              <XAxis dataKey="name" stroke="rgba(255,255,255,0.35)" />
              <YAxis stroke="rgba(255,255,255,0.35)" />
              <Tooltip contentStyle={{ background: "#071022", border: "1px solid rgba(255,255,255,0.04)" }} labelStyle={{ color: "#94a3b8" }} />
              <Bar dataKey="value" fill={color} radius={[6, 6, 0, 0]} />
            </BarChart>
          ) : variant === "area" ? (
            <AreaChart data={data}>
              <defs>
                <linearGradient id={`${id}-area`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={color} stopOpacity={0.6} />
                  <stop offset="95%" stopColor={color} stopOpacity={0.05} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" />
              <XAxis dataKey="name" stroke="rgba(255,255,255,0.35)" />
              <YAxis stroke="rgba(255,255,255,0.35)" />
              <Tooltip contentStyle={{ background: "#071022", border: "1px solid rgba(255,255,255,0.04)" }} labelStyle={{ color: "#94a3b8" }} />
              <Area type="monotone" dataKey="value" stroke={color} fill={`url(#${id}-area)`} strokeWidth={2} />
            </AreaChart>
          ) : (
            <LineChart data={data}>
              <defs>
                <linearGradient id={`${id}-line`} x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor={color} stopOpacity={0.95} />
                  <stop offset="100%" stopColor={color} stopOpacity={0.6} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" />
              <XAxis dataKey="name" stroke="rgba(255,255,255,0.35)" />
              <YAxis stroke="rgba(255,255,255,0.35)" />
              <Tooltip contentStyle={{ background: "#071022", border: "1px solid rgba(255,255,255,0.04)" }} labelStyle={{ color: "#94a3b8" }} />
              <Line type="monotone" dataKey="value" stroke={`url(#${id}-line)`} strokeWidth={3} dot={false} />
              {data[0]?.value2 != null && (
                <Line type="monotone" dataKey="value2" stroke="#7c3aed" strokeWidth={2} dot={false} />
              )}
            </LineChart>
          )}
        </ResponsiveContainer>
      </div>
    </div>
  );
}
