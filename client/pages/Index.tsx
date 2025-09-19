import { useEffect } from "react";
import { Link } from "react-router-dom";

function Background() {
  return (
    <div className="absolute inset-0 -z-10 overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_0%,rgba(0,230,255,0.25),rgba(0,0,0,0))]" />
      <div className="absolute -top-40 -left-40 h-80 w-80 rounded-full bg-primary/20 blur-3xl" />
      <div className="absolute -bottom-40 -right-40 h-80 w-80 rounded-full bg-[#7c3aed]/30 blur-3xl" />
      <div className="absolute inset-0 bg-grid-white/[0.02] dark:bg-grid-white/[0.03] [mask-image:linear-gradient(to_bottom,black,transparent)]" />
    </div>
  );
}

export default function Index() {
  useEffect(() => {
    document.documentElement.classList.add("dark");
  }, []);

  return (
    <main className="min-h-[calc(100vh-4rem)] relative">
      <Background />
      <section className="container pt-24 pb-16 text-center">
        <p className="text-sm uppercase tracking-[0.35em] text-primary">Introducing</p>
        <h1 className="mt-3 text-5xl md:text-7xl font-semibold tracking-tight">Smart AI Monitoring for Every Generator</h1>
        <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto">PowerWatch brings Tesla-grade design and intelligence to telecom tower generators — predictive analytics, real-time monitoring, and beautiful dashboards.</p>
        <div className="mt-10 flex items-center justify-center gap-3">
          <Link to="/dashboard" className="inline-flex h-11 items-center rounded-md bg-primary px-8 text-base font-medium text-primary-foreground hover:bg-primary/90">View Live Demo</Link>
          <Link to="/services" className="inline-flex h-11 items-center rounded-md border px-8 text-base font-medium hover:bg-accent">Explore Services</Link>
        </div>
      </section>

      <section className="container grid gap-6 md:grid-cols-3 mt-8">
        <div className="rounded-2xl border bg-card/40 backdrop-blur p-8">
          <h3 className="text-xl font-semibold">Predictive Analytics</h3>
          <p className="mt-2 text-muted-foreground">Prevent breakdowns before they happen. Stay ahead with AI-driven maintenance.</p>
        </div>
        <div className="rounded-2xl border bg-card/40 backdrop-blur p-8">
          <h3 className="text-xl font-semibold">AI Monitoring</h3>
          <p className="mt-2 text-muted-foreground">Detect abnormal patterns, reduce costs, and keep uptime high 24/7.</p>
        </div>
        <div className="rounded-2xl border bg-card/40 backdrop-blur p-8">
          <h3 className="text-xl font-semibold">Remote Management</h3>
          <p className="mt-2 text-muted-foreground">Control all tower generators from a single, sleek, responsive dashboard.</p>
        </div>
      </section>

      <section className="container mt-20">
        <div className="rounded-2xl border overflow-hidden">
          <div className="bg-gradient-to-r from-primary/20 to-transparent p-6">
            <h2 className="text-2xl font-semibold">See the Dashboard in Action</h2>
            <p className="text-muted-foreground mt-1">Live, simulated data with gauges, charts, and alerts.</p>
          </div>
          <div className="p-6 grid gap-6 md:grid-cols-3">
            <div className="rounded-xl border p-6 bg-card/30"><div className="text-sm text-muted-foreground">Voltage</div><div className="mt-2 text-3xl font-semibold">~220V</div></div>
            <div className="rounded-xl border p-6 bg-card/30"><div className="text-sm text-muted-foreground">Fuel</div><div className="mt-2 text-3xl font-semibold">~68%</div></div>
            <div className="rounded-xl border p-6 bg-card/30"><div className="text-sm text-muted-foreground">Temperature</div><div className="mt-2 text-3xl font-semibold">~42°C</div></div>
          </div>
          <div className="p-6 border-t bg-background/60 flex items-center justify-between">
            <p className="text-sm text-muted-foreground">Experience the full interactive dashboard with live updates.</p>
            <Link to="/dashboard" className="inline-flex h-10 items-center rounded-md bg-primary px-6 text-sm font-medium text-primary-foreground hover:bg-primary/90">Open Dashboard</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
