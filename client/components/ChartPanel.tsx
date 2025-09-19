import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid, BarChart, Bar, AreaChart, Area } from "recharts";

interface ChartPanelProps {
  title: string;
  data: { name: string; value: number; value2?: number }[];
  variant?: "line" | "bar" | "area";
  color?: string;
  subtitle?: string;
}

export default function ChartPanel({ title, data, variant = "line", color = "#00E6FF", subtitle }: ChartPanelProps) {
  return (
    <div className="rounded-xl border bg-card/30 backdrop-blur p-5">
      <div className="mb-4">
        <h3 className="text-sm font-medium text-muted-foreground">{title}</h3>
        {subtitle && <p className="text-xs text-muted-foreground mt-1">{subtitle}</p>}
      </div>
      <div className="h-56">
        <ResponsiveContainer width="100%" height="100%">
          {variant === "bar" ? (
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--muted))" />
              <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" />
              <YAxis stroke="hsl(var(--muted-foreground))" />
              <Tooltip contentStyle={{ background: "#0b1220", border: "1px solid #1f2937" }} labelStyle={{ color: "#94a3b8" }} />
              <Bar dataKey="value" fill={color} radius={[4, 4, 0, 0]} />
            </BarChart>
          ) : variant === "area" ? (
            <AreaChart data={data}>
              <defs>
                <linearGradient id="areaColor" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={color} stopOpacity={0.6} />
                  <stop offset="95%" stopColor={color} stopOpacity={0.05} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--muted))" />
              <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" />
              <YAxis stroke="hsl(var(--muted-foreground))" />
              <Tooltip contentStyle={{ background: "#0b1220", border: "1px solid #1f2937" }} labelStyle={{ color: "#94a3b8" }} />
              <Area type="monotone" dataKey="value" stroke={color} fill="url(#areaColor)" strokeWidth={2} />
            </AreaChart>
          ) : (
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--muted))" />
              <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" />
              <YAxis stroke="hsl(var(--muted-foreground))" />
              <Tooltip contentStyle={{ background: "#0b1220", border: "1px solid #1f2937" }} labelStyle={{ color: "#94a3b8" }} />
              <Line type="monotone" dataKey="value" stroke={color} strokeWidth={2} dot={false} />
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
