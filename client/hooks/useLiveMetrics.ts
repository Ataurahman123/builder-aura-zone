import { useEffect, useMemo, useRef, useState } from "react";

function clamp(n: number, min: number, max: number) {
  return Math.max(min, Math.min(max, n));
}

export interface MetricsState {
  voltage: number;
  current: number;
  fuel: number;
  temperature: number;
  load: number; // %
  alerts: { id: string; type: "low_fuel" | "overheat" | "overload" | "offline"; message: string; severity: "warning" | "critical" }[];
  trend: { name: string; value: number; value2?: number }[];
}

export default function useLiveMetrics() {
  const [metrics, setMetrics] = useState<MetricsState>(() => ({
    voltage: 220,
    current: 12,
    fuel: 68,
    temperature: 42,
    load: 55,
    alerts: [],
    trend: Array.from({ length: 20 }).map((_, i) => ({ name: `${i}`, value: 50 + Math.sin(i / 2) * 15, value2: 55 + Math.cos(i / 2) * 10 })),
  }));

  const tick = useRef(21);

  useEffect(() => {
    const id = setInterval(() => {
      setMetrics((m) => {
        const nextFuel = clamp(m.fuel - (Math.random() * 0.6), 0, 100);
        const nextTemp = clamp(m.temperature + (Math.random() - 0.45) * 2.5, 25, 110);
        const nextVolt = clamp(m.voltage + (Math.random() - 0.5) * 3, 200, 240);
        const nextCurr = clamp(m.current + (Math.random() - 0.5) * 1.5, 5, 20);
        const nextLoad = clamp(m.load + (Math.random() - 0.5) * 4, 0, 100);

        const t = tick.current++;
        const nextTrend = [...m.trend.slice(1), { name: `${t}`, value: clamp(m.trend[m.trend.length - 1].value + (Math.random() - 0.5) * 4, 20, 100), value2: clamp(m.trend[m.trend.length - 1].value2! + (Math.random() - 0.5) * 4, 20, 100) }];

        const alerts = [] as MetricsState["alerts"];
        if (nextFuel < 20) alerts.push({ id: `a${t}-fuel`, type: "low_fuel", message: `Fuel low: ${nextFuel.toFixed(0)}%`, severity: nextFuel < 10 ? "critical" : "warning" });
        if (nextTemp > 85) alerts.push({ id: `a${t}-temp`, type: "overheat", message: `Temperature high: ${nextTemp.toFixed(0)}°C`, severity: nextTemp > 95 ? "critical" : "warning" });
        if (nextLoad > 90) alerts.push({ id: `a${t}-load`, type: "overload", message: `Load ${nextLoad.toFixed(0)}%`, severity: "warning" });

        return { voltage: nextVolt, current: nextCurr, fuel: nextFuel, temperature: nextTemp, load: nextLoad, alerts, trend: nextTrend };
      });
    }, 1200);
    return () => clearInterval(id);
  }, []);

  const status = useMemo(() => ({
    fuel: metrics.fuel < 10 ? "critical" : metrics.fuel < 25 ? "warning" : "normal",
    temperature: metrics.temperature > 95 ? "critical" : metrics.temperature > 80 ? "warning" : "normal",
    load: metrics.load > 95 ? "critical" : metrics.load > 85 ? "warning" : "normal",
  }), [metrics]);

  return { metrics, status };
}
