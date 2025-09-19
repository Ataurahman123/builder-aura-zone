import { Brain, LineChart, Satellite } from "lucide-react";

const services = [
  { icon: Brain, title: "Predictive Analytics", desc: "Prevent breakdowns before they happen with ML-based forecasting." },
  { icon: Satellite, title: "Remote Management", desc: "Control and monitor all tower generators from a single pane." },
  { icon: LineChart, title: "AI Monitoring", desc: "Detect anomalies, optimize maintenance, reduce repair costs." },
];

export default function Services() {
  return (
    <main className="container py-16">
      <h1 className="text-4xl md:text-5xl font-semibold tracking-tight text-center">Services</h1>
      <p className="text-muted-foreground text-center mt-3 max-w-2xl mx-auto">Clean, modern infrastructure intelligence for telecom power systems.</p>

      <div className="grid gap-6 md:grid-cols-3 mt-12">
        {services.map((s, i) => (
          <div key={s.title} className="group rounded-2xl border bg-card/30 backdrop-blur p-8 transition-all hover:shadow-[0_0_0_1px_hsl(var(--ring))] hover:-translate-y-1">
            <div className="h-12 w-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
              <s.icon className="h-6 w-6" />
            </div>
            <h3 className="mt-6 text-xl font-semibold">{s.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{s.desc}</p>
          </div>
        ))}
      </div>

      <div className="mt-16 rounded-2xl border bg-gradient-to-br from-primary/10 to-transparent p-10 text-center">
        <h2 className="text-2xl font-semibold">Smart AI Monitoring for Every Generator</h2>
        <p className="text-muted-foreground mt-2">Bring Tesla-grade design to mission-critical power infrastructure.</p>
      </div>
    </main>
  );
}
