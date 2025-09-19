import React from 'react'

const services = [
  { title: 'Predictive Analytics', desc: 'Prevent breakdowns before they happen with ML-based forecasting.' },
  { title: 'Remote Management', desc: 'Control and monitor all tower generators from a single pane.' },
  { title: 'AI Monitoring', desc: 'Detect anomalies, optimize maintenance, reduce repair costs.' }
]

export default function Services(){
  return (
    <section className="container mx-auto py-16">
      <h1 className="text-4xl font-semibold">Services</h1>
      <p className="text-muted-foreground mt-2">Clean, modern infrastructure intelligence for telecom power systems.</p>
      <div className="grid gap-6 md:grid-cols-3 mt-8">
        {services.map(s=> (
          <div key={s.title} className="rounded-2xl border bg-card/30 p-6 hover:-translate-y-1 transition">
            <h3 className="text-xl font-semibold">{s.title}</h3>
            <p className="text-muted-foreground mt-2">{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
