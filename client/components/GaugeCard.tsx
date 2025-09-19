import React, { useEffect, useRef, useState } from "react";
import React, { useEffect, useRef, useState } from "react";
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
  const angleSpan = 270; // degrees used for the arc
  const rotation = -angleSpan / 2 + pct * angleSpan; // -135..135 deg

  const prev = useRef<number>(value);
  const [flash, setFlash] = useState(false);

  useEffect(() => {
    if (prev.current !== value) {
      setFlash(true);
      const t = setTimeout(() => setFlash(false), 700);
      prev.current = value;
      return () => clearTimeout(t);
    }
  }, [value]);

  const color = status === "critical" ? "#ff4d4f" : status === "warning" ? "#f59e0b" : "#00E6FF";

  const radius = 64;
  const centerX = 100;
  const centerY = 108;

  return (
    <div className={cn("gauge-card relative rounded-2xl border p-4", flash && "glow-update") + " bg-card/20 backdrop-blur"}>
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-sm font-medium text-muted-foreground">{title}</h3>
        <span className={cn("text-xs px-2 py-0.5 rounded-full font-medium", status === "critical" && "bg-red-600/10 text-red-400", status === "warning" && "bg-yellow-600/10 text-yellow-300", status === "normal" && "bg-cyan-600/10 text-cyan-300")}>{status}</span>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative w-[150px] h-[150px]">
          <svg viewBox="0 0 200 140" className="w-full h-full">
            <defs>
              <linearGradient id={`gaugeGradient-${title.replace(/\s+/g, "-")}`} x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#00E6FF" stopOpacity="0.95" />
                <stop offset="60%" stopColor={color} stopOpacity="0.95" />
                <stop offset="100%" stopColor={color} stopOpacity="0.9" />
              </linearGradient>
              <radialGradient id={`gaugeCenterGradient-${title.replace(/\s+/g, "-")}`} cx="50%" cy="40%">
                <stop offset="0%" stopColor="rgba(255,255,255,0.08)" />
                <stop offset="60%" stopColor="rgba(7,12,22,0.75)" />
              </radialGradient>
            </defs>

            <g transform={`translate(${centerX},${centerY})`}>
              {/* background track */}
              <path
                d={describeArc(0, 0, radius, -135, 135)}
                stroke="rgba(255,255,255,0.04)"
                strokeWidth={14}
                fill="none"
                strokeLinecap="round"
              />

              {/* active arc */}
              <path
                d={describeArc(0, 0, radius, -135, -135 + angleSpan * pct)}
                stroke={`url(#gaugeGradient-${title.replace(/\s+/g, "-")})`}
                strokeWidth={14}
                fill="none"
                strokeLinecap="round"
              />

              {/* center plate */}
              <circle r={36} fill={`url(#gaugeCenterGradient-${title.replace(/\s+/g, "-")})`} />
            </g>
          </svg>

          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="gauge-needle" style={{ transform: `rotate(${rotation}deg)` }} />
            <div className="gauge-needle-base" />
          </div>
        </div>

        <div className="flex-1">
          <div className="text-3xl font-semibold tracking-tight text-white">
            {Math.round(value)}{unit && <span className="text-sm text-muted-foreground ml-1">{unit}</span>}
          </div>
          <div className="text-xs text-muted-foreground mt-2">{min}{unit} – {max}{unit}</div>

          <div className="mt-4 grid grid-cols-3 gap-2 text-xs text-muted-foreground">
            <div className="text-center">Min<br /><span className="font-medium text-white">{min}{unit}</span></div>
            <div className="text-center">Optimal<br /><span className="font-medium text-white">{Math.round((max - min) * 0.6) + min}{unit}</span></div>
            <div className="text-center">Max<br /><span className="font-medium text-white">{max}{unit}</span></div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Helper to create an SVG arc path (in degrees)
function polarToCartesian(centerX: number, centerY: number, radius: number, angleInDegrees: number) {
  var angleInRadians = ((angleInDegrees - 90) * Math.PI) / 180.0;
  return {
    x: centerX + radius * Math.cos(angleInRadians),
    y: centerY + radius * Math.sin(angleInRadians),
  };
}

function describeArc(x: number, y: number, radius: number, startAngle: number, endAngle: number) {
  var start = polarToCartesian(x, y, radius, endAngle);
  var end = polarToCartesian(x, y, radius, startAngle);

  var largeArcFlag = endAngle - startAngle <= 180 ? "0" : "1";

  var d = ["M", start.x, start.y, "A", radius, radius, 0, largeArcFlag, 0, end.x, end.y].join(" ");

  return d;
}
