import ChartPanel from "@/components/ChartPanel";

const gen = (n: number) => Array.from({ length: n }).map((_, i) => ({ name: `${i}`, value: 50 + Math.sin(i / 2) * 20, value2: 60 + Math.cos(i / 3) * 10 }));

export default function Analytics() {
  const data = gen(24);
  return (
    <main className="container py-16">
      <h1 className="text-4xl md:text-5xl font-semibold tracking-tight">Analytics</h1>
      <p className="text-muted-foreground mt-3 max-w-2xl">Fuel consumption vs. standard usage, generator health over time, and AI-driven insights.</p>

      <section className="grid gap-6 md:grid-cols-2 mt-8">
        <ChartPanel title="Fuel Consumption vs Standard" data={data} variant="line" />
        <ChartPanel title="Health Over Time" data={data} variant="area" />
      </section>

      <section className="mt-8 grid gap-6 md:grid-cols-3">
        <div className="rounded-xl border p-6 bg-card/30">
          <div className="text-sm text-muted-foreground">AI Insight</div>
          <div className="mt-2 text-lg">Generator 3 predicted to fail in 12 days – recommend service now.</div>
        </div>
        <div className="rounded-xl border p-6 bg-card/30">
          <div className="text-sm text-muted-foreground">Optimization</div>
          <div className="mt-2 text-lg">Reduce idle runtime by 15% to save ~$4,200/yr across all sites.</div>
        </div>
        <div className="rounded-xl border p-6 bg-card/30">
          <div className="text-sm text-muted-foreground">Reliability</div>
          <div className="mt-2 text-lg">95.2% uptime over 30 days. Target 99.0% with proactive maintenance.</div>
        </div>
      </section>
    </main>
  );
}
