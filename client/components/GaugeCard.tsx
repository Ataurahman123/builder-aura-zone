import { useMemo } from "react";
import { cn } from "@/lib/utils";

interface GaugeCardProps {
  title: string;
  value: number; // current value
  unit?: string;
  min?: number;
  max: number;
  status?: "normal" | "warning" | "critical";
}

export default function GaugeCard({ title, value, unit, min = 0, max, status = "normal" }: GaugeCardProps) {
  const pct = Math.max(0, Math.min(1, (value - min) / (max - min)));
  const angle = 270; // semicircle + extra
  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  const dash = useMemo(() => circumference * pct * (angle / 360), [circumference, pct]);
  const baseDash = useMemo(() => circumference * (angle / 360), [circumference]);

  const color = status === "critical" ? "#ff4d4f" : status === "warning" ? "#f59e0b" : "#00E6FF";

  return (
    <div className="rounded-xl border bg-card/30 backdrop-blur p-5 flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-medium text-muted-foreground">{title}</h3>
        <span className={cn("text-xs px-2 py-0.5 rounded-full", status === "critical" && "bg-red-500/10 text-red-400", status === "warning" && "bg-yellow-500/10 text-yellow-400", status === "normal" && "bg-cyan-500/10 text-cyan-300")}>{status}</span>
      </div>
      <div className="grid grid-cols-[120px_1fr] items-center gap-4">
        <svg viewBox="0 0 140 90" className="w-[140px] h-[90px]">
          <g transform="translate(70,70)">
            <circle r={radius} cx="0" cy="0" stroke="hsl(var(--muted))" strokeWidth="10" fill="none" strokeDasharray={`${baseDash} ${circumference}`} strokeDashoffset={circumference * 0.125} />
            <circle r={radius} cx="0" cy="0" stroke={color} strokeLinecap="round" strokeWidth="10" fill="none" strokeDasharray={`${dash} ${circumference}`} strokeDashoffset={circumference * 0.125} />
          </g>
        </svg>
        <div>
          <div className="text-3xl font-semibold tracking-tight">
            {Math.round(value)}{unit && <span className="text-base text-muted-foreground ml-1">{unit}</span>}
          </div>
          <p className="text-xs text-muted-foreground">{min}{unit} – {max}{unit}</p>
        </div>
      </div>
    </div>
  );
}
