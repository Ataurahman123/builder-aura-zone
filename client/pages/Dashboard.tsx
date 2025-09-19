import React, { useEffect, useMemo, useState } from "react";
import React, { useEffect, useMemo, useState } from "react";
import GaugeCard from "@/components/GaugeCard";
import ChartPanel from "@/components/ChartPanel";
import AlertBox from "@/components/AlertBox";
import useLiveMetrics from "@/hooks/useLiveMetrics";

const SITES = [
  { id: "G-047", name: "Site A-219", region: "Kabul", rating_kva: 20 },
  { id: "G-102", name: "Site B-310", region: "Kandahar", rating_kva: 20 },
  { id: "G-215", name: "Site C-014", region: "Herat", rating_kva: 20 },
];

export default function Dashboard() {
  const { metrics } = useLiveMetrics();
  const [selected, setSelected] = useState(SITES[0].id);
  // seed overrides: make site B-310 (index 1) critical by default
  const [overrides, setOverrides] = useState(() => ({
    "G-102": { fuel: 6, temperature: 110 },
  } as Record<string, Partial<typeof metrics>>));

  // per-site state: running / repairing / loading
  const [siteState, setSiteState] = useState<Record<string, { running: boolean; repairing: boolean; loading?: boolean }>>(() =>
    SITES.reduce((acc, s) => {
      acc[s.id] = { running: true, repairing: false };
      // mark site B-310 as degraded
      if (s.id === "G-102") acc[s.id].running = true;
      return acc;
    }, {} as Record<string, { running: boolean; repairing: boolean; loading?: boolean }>)
  );

  const [detailOpen, setDetailOpen] = useState(false);

  // Create per-site simulated view by applying a small deterministic offset per site.
  const siteOffset = useMemo(() => {
    const idx = SITES.findIndex((s) => s.id === selected);
    return (v: number, mul = 1) => {
      // simple offset based on selected index
      const base = (idx - 1) * 3; // -3, 0, 3
      return Math.max(0, v + base * mul + (overrides[selected]?.["voltage"] ? 0 : 0));
    };
  }, [selected, overrides]);

  // derive site-specific metrics
  const siteMetrics = useMemo(() => {
    const t = metrics;
    const offset = SITES.findIndex((s) => s.id === selected) - 1;
    const fuel = Math.max(0, Math.min(100, t.fuel + offset * -4 + (overrides[selected]?.fuel ?? 0)));
    const temperature = Math.max(0, Math.min(150, t.temperature + offset * 2 + (overrides[selected]?.temperature ?? 0)));
    const voltage = Math.max(0, Math.min(260, t.voltage + offset * 2 + (overrides[selected]?.voltage ?? 0)));
    const current = Math.max(0, Math.min(200, t.current + offset * 1 + (overrides[selected]?.current ?? 0)));
    const power = Math.max(0, (voltage * current) / 600);
    const trend = t.trend.map((d, i) => ({ name: d.name, value: Math.max(0, Math.min(100, d.value + offset * 2 + (i % 3) - 1)), value2: d.value2 }));
    const alerts = [] as any[];
    if (fuel < 10) alerts.push({ id: `${selected}-fuel`, type: 'low_fuel', message: `Fuel critically low: ${Math.round(fuel)}%`, severity: 'critical' });
    else if (fuel < 25) alerts.push({ id: `${selected}-fuel`, type: 'low_fuel', message: `Fuel low: ${Math.round(fuel)}%`, severity: 'warning' });
    if (temperature > 95) alerts.push({ id: `${selected}-temp`, type: 'overheat', message: `Temperature high: ${Math.round(temperature)}°C`, severity: temperature > 105 ? 'critical' : 'warning' });
    if (power > 45) alerts.push({ id: `${selected}-load`, type: 'overload', message: `High power draw: ${Math.round(power)} kW`, severity: 'warning' });

    return { fuel, temperature, voltage, current, power, trend, alerts };
  }, [metrics, selected, overrides]);

  const siteStatus = useMemo(() => {
    if (siteMetrics.fuel < 10 || siteMetrics.temperature > 95) return "critical";
    if (siteMetrics.fuel < 25 || siteMetrics.temperature > 80) return "warning";
    return "normal";
  }, [siteMetrics]);

  // Quick control handlers (simulate start/stop/refill) with loading sequences
  function setSiteLoading(id: string, loading: boolean) {
    setSiteState((s) => ({ ...s, [id]: { ...(s[id] || { running: true, repairing: false }), loading } }));
  }

  function handleStart() {
    // simulate a start sequence
    setSiteLoading(selected, true);
    setTimeout(() => {
      setOverrides((o) => ({ ...o, [selected]: { ...(o[selected] || {}), current: Math.max(30, (o[selected]?.current ?? 0) + 30), voltage: Math.max(220, (o[selected]?.voltage ?? 0) + 10), } }));
      setSiteState((s) => ({ ...s, [selected]: { ...(s[selected] || {}), running: true, loading: false } }));
    }, 1800);
  }
  function handleShutdown() {
    // simulate shutdown cooldown
    setSiteLoading(selected, true);
    setTimeout(() => {
      setOverrides((o) => ({ ...o, [selected]: { ...(o[selected] || {}), current: 0, voltage: Math.max(180, (o[selected]?.voltage ?? 0) - 40) } }));
      setSiteState((s) => ({ ...s, [selected]: { ...(s[selected] || {}), running: false, loading: false } }));
    }, 1800);
  }
  function handleRefill() {
    setOverrides((o) => ({ ...o, [selected]: { ...(o[selected] || {}), fuel: Math.min(100, (o[selected]?.fuel ?? 0) + 25) } }));
  }

  function handleRepair() {
    // only for critical sites - simulate a repair workflow
    setSiteState((s) => ({ ...s, [selected]: { ...(s[selected] || {}), repairing: true } }));
    // simulate repair progress
    setTimeout(() => {
      setOverrides((o) => ({ ...o, [selected]: { ...(o[selected] || {}), fuel: Math.min(100, (o[selected]?.fuel ?? 0) + 60), temperature: Math.max(45, (o[selected]?.temperature ?? 0) - 45) } }));
      setSiteState((s) => ({ ...s, [selected]: { ...(s[selected] || {}), repairing: false, running: true } }));
    }, 3000);
  }

  // derive chart data
  const fuelTrend = siteMetrics.trend.map((d, i) => ({ name: d.name, value: Math.max(0, Math.min(100, d.value + (i % 5) - 2)) }));
  const loadTrend = siteMetrics.trend.map((d, i) => ({ name: d.name, value: Math.max(0, Math.min(50, (siteMetrics.power ?? 0) * (0.5 + (i % 5) / 10))) }));

  return (
    <main className="container py-10">
      <div className="mb-6 flex items-center justify-between gap-4">
        <div>
          <div className="text-sm text-muted-foreground">Live Demo</div>
          <h1 className="text-2xl md:text-3xl font-semibold">Site Dashboard — {SITES.find(s => s.id === selected)?.name}</h1>
          <div className="text-xs text-muted-foreground mt-1">Region: {SITES.find(s => s.id === selected)?.region}</div>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden md:flex items-center rounded-lg overflow-hidden border bg-card/20">
            {SITES.map((s) => (
              <button key={s.id} onClick={() => setSelected(s.id)} className={"px-4 py-2 text-sm font-medium " + (s.id === selected ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-card/30")}>{s.name}</button>
            ))}
          </div>

          <div className="md:ml-4">
            <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-semibold border ${siteStatus === "critical" ? "bg-red-900/20 text-red-300 border-red-700" : siteStatus === "warning" ? "bg-yellow-900/20 text-yellow-300 border-yellow-700" : "bg-cyan-900/10 text-cyan-200 border-cyan-700"}`}>
              <span>{siteStatus === "critical" ? "Critical" : siteStatus === "warning" ? "Warning" : "Normal"}</span>
            </div>
          </div>
          <div className="ml-4">
            <button onClick={() => setDetailOpen(true)} className="btn-outline">Open Generator Details</button>
          </div>
        </div>
      </div>

      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="panel-blynk p-5 rounded-2xl">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-xl font-semibold">Live Generator Overview</h3>
                <div className="text-sm text-muted-foreground mt-1">Site: {SITES.find(s => s.id === selected)?.name} • Updated {new Date().toLocaleTimeString()}</div>
              </div>

              <div className="text-right">
                <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-semibold border ${siteStatus === "critical" ? "bg-red-900/20 text-red-300 border-red-700" : siteStatus === "warning" ? "bg-yellow-900/20 text-yellow-300 border-yellow-700" : "bg-emerald-900/30 text-emerald-300 border-emerald-700"}`}>
                  <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current"><circle cx="12" cy="12" r="10" /></svg>
                  <span>{siteStatus === "critical" ? "Critical" : siteStatus === "warning" ? "Warning" : "Normal"}</span>
                </div>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <GaugeCard title="Voltage" value={siteMetrics.voltage} unit="V" max={260} status={siteStatus as any} />
              <GaugeCard title="Current" value={siteMetrics.current} unit="A" max={200} status={siteStatus as any} />
              <GaugeCard title="Power" value={siteMetrics.power} unit="kW" max={50} status={siteStatus as any} />
            </div>

            <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="rounded-lg border p-4 bg-card/20">
                <div className="text-sm text-muted-foreground">Fuel Level</div>
                <div className="text-2xl font-bold mt-2">{Math.round(siteMetrics.fuel)}%</div>
                <div className="text-xs text-muted-foreground mt-1">Est runtime: {Math.max(0.1, (siteMetrics.fuel / Math.max(0.1, siteMetrics.power)))?.toFixed(1)} hrs</div>
              </div>

              <div className="rounded-lg border p-4 bg-card/20">
                <div className="text-sm text-muted-foreground">Running Hours</div>
                <div className="text-2xl font-bold mt-2">{Math.round(metrics.load * 10)} hrs</div>
                <div className="text-xs text-muted-foreground mt-1">Since last service: 120 hrs</div>
              </div>

              <div className="rounded-lg border p-4 bg-card/20">
                <div className="text-sm text-muted-foreground">Temperature</div>
                <div className="text-2xl font-bold mt-2">{Math.round(siteMetrics.temperature)}°C</div>
                <div className="text-xs text-muted-foreground mt-1">Engine head / oil</div>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
              <ChartPanel title="Fuel Consumption (24h)" data={fuelTrend} variant="area" subtitle="%" />
              <ChartPanel title="Load Usage (24h)" data={loadTrend} variant="line" subtitle="kW" />
            </div>
          </div>

          <div className="panel-blynk p-6 rounded-2xl">
            <h3 className="text-lg font-semibold mb-4">Analytics & AI Insights</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="rounded-lg border p-4 bg-card/20">
                <div className="text-sm text-muted-foreground">AI insight</div>
                <div className="mt-2 text-lg font-semibold">Generator {selected} predicted to need maintenance in 240 hrs — schedule service.</div>
              </div>
              <div className="rounded-lg border p-4 bg-card/20">
                <div className="text-sm text-muted-foreground">Fuel vs baseline</div>
                <div className="mt-2 text-sm text-muted-foreground">Current fuel burn is {Math.round(metrics.load)}% above baseline during peak hours — consider load balancing.</div>
              </div>
            </div>
          </div>
        </div>

        <aside className="space-y-6">
          <div className="rounded-lg border p-4 bg-card/20">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-muted-foreground">System Status</div>
                <div className="font-semibold mt-1">{SITES.find(s => s.id === selected)?.name}</div>
              </div>
              <div className="text-right">
                <div className="text-xs text-muted-foreground">Uptime</div>
                <div className="font-semibold">{Math.floor(Math.random() * 30)}d {Math.floor(Math.random() * 24)}h</div>
              </div>
            </div>

            <div className="mt-4">
              <AlertBox alerts={siteMetrics.alerts as any} />
            </div>
          </div>

          <div className="rounded-lg border p-4 bg-card/20">
            <div className="text-sm text-muted-foreground">Quick Controls</div>
            <div className="mt-3 flex gap-2">
              <button onClick={handleShutdown} className="flex-1 btn-outline">{siteState[selected]?.loading ? <span className="spinner" /> : 'Shutdown'}</button>
              <button onClick={handleStart} className="flex-1 btn-primary">{siteState[selected]?.loading ? <span className="spinner" /> : 'Start'}</button>
            </div>
            <div className="mt-3">
              <button onClick={handleRefill} className="w-full btn-ghost">Refill Fuel</button>
            </div>
            {siteStatus === 'critical' && !siteState[selected]?.repairing && (
              <div className="mt-3">
                <button onClick={handleRepair} className="w-full btn-primary">Repair Site</button>
              </div>
            )}
            {siteState[selected]?.repairing && (
              <div className="mt-3 flex items-center gap-3"><div className="spinner" /> <div className="text-sm text-muted-foreground">Repairing…</div></div>
            )}
          </div>

          <div className="rounded-lg border p-4 bg-card/20">
            <div className="text-sm text-muted-foreground">Health Summary</div>
            <div className="mt-3">
              <div className="flex justify-between"><div className="text-xs text-muted-foreground">Engine</div><div className="font-semibold">OK</div></div>
              <div className="flex justify-between mt-2"><div className="text-xs text-muted-foreground">Battery</div><div className="font-semibold">12.6 V</div></div>
              <div className="text-xs text-muted-foreground mt-3">Last maintenance: 2025-08-24</div>
            </div>
          </div>

          <div className="rounded-lg border p-4 bg-card/20">
            <div className="text-sm text-muted-foreground">Pricing hint</div>
            <div className="mt-2 font-semibold">$50–$80 / site / month (pilot → scale)</div>
          </div>
        </aside>
      </section>

      {/* Sliding generator detail panel */}
      {detailOpen && (
        <div className="fixed inset-0 z-50 flex">
          <div className="flex-1 bg-black/40" onClick={() => setDetailOpen(false)} />
          <div className="w-[760px] bg-card/10 backdrop-blur-lg border-l border-white/6 p-6 overflow-auto">
            <div className="flex items-center justify-between mb-4">
              <div>
                <div className="text-sm text-muted-foreground">Generator Detail</div>
                <div className="font-semibold text-lg">{selected} — {SITES.find(s => s.id === selected)?.name}</div>
              </div>
              <button onClick={() => setDetailOpen(false)} className="btn-ghost">Close</button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="rounded-lg border p-4 bg-card/20">
                <div className="text-sm text-muted-foreground">Status</div>
                <div className="mt-2 font-semibold">{siteStatus}</div>
                <div className="mt-4">
                  <button onClick={handleShutdown} className="btn-outline mr-2">{siteState[selected]?.loading ? <span className="spinner"/> : 'Shutdown'}</button>
                  <button onClick={handleStart} className="btn-primary">{siteState[selected]?.loading ? <span className="spinner"/> : 'Start'}</button>
                </div>
              </div>

              <div className="rounded-lg border p-4 bg-card/20">
                <div className="text-sm text-muted-foreground">Controls</div>
                <div className="mt-3">
                  <button onClick={handleRefill} className="btn-ghost">Refill Fuel</button>
                </div>
              </div>

              <div className="md:col-span-2 rounded-lg border p-4 bg-card/20">
                <div className="text-sm text-muted-foreground">Live Metrics</div>
                <div className="mt-3 grid grid-cols-2 gap-3">
                  <div>Voltage: <span className="font-semibold">{Math.round(siteMetrics.voltage)} V</span></div>
                  <div>Current: <span className="font-semibold">{Math.round(siteMetrics.current)} A</span></div>
                  <div>Power: <span className="font-semibold">{Math.round(siteMetrics.power)} kW</span></div>
                  <div>Fuel: <span className="font-semibold">{Math.round(siteMetrics.fuel)} %</span></div>
                </div>
              </div>

              <div className="md:col-span-2 rounded-lg border p-4 bg-card/20">
                <ChartPanel title="Voltage trend" data={siteMetrics.trend.map((d) => ({ name: d.name, value: d.value }))} variant="line" />
              </div>
            </div>
          </div>
        </div>
      )}

    </main>
  );
}
