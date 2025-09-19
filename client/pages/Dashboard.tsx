import GaugeCard from "@/components/GaugeCard";
import AlertBox from "@/components/AlertBox";
import ChartPanel from "@/components/ChartPanel";
import useLiveMetrics from "@/hooks/useLiveMetrics";

export default function Dashboard() {
  const { metrics, status } = useLiveMetrics();

  return (
    <main className="container py-10">
      <section className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        <GaugeCard title="Voltage" value={metrics.voltage} unit="V" max={240} status="normal" />
        <GaugeCard title="Current" value={metrics.current} unit="A" max={20} status="normal" />
        <GaugeCard title="Fuel Level" value={metrics.fuel} unit="%" max={100} status={status.fuel as any} />
        <GaugeCard title="Temperature" value={metrics.temperature} unit="°C" max={120} status={status.temperature as any} />
      </section>

      <section className="grid gap-6 md:grid-cols-3 mt-6">
        <div className="md:col-span-2">
          <ChartPanel title="Power Consumption" data={metrics.trend} variant="area" subtitle="kWh over time" />
        </div>
        <AlertBox alerts={metrics.alerts} />
      </section>

      <section className="grid gap-6 md:grid-cols-2 mt-6">
        <ChartPanel title="Generator Load" data={metrics.trend.map(d => ({...d, value: d.value2! }))} variant="line" subtitle="% load" />
        <ChartPanel title="Fuel Usage" data={metrics.trend.map((d,i)=> ({ name: d.name, value: Math.max(0, 100 - i - (100 - (metrics.fuel))) }))} variant="bar" subtitle="% remaining" />
      </section>
    </main>
  );
}
