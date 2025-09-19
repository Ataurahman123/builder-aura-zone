import { useState } from "react";

export default function About() {
  const [sent, setSent] = useState(false);
  return (
    <main className="container py-16">
      <div className="grid gap-10 md:grid-cols-2 items-start">
        <section>
          <h1 className="text-4xl md:text-5xl font-semibold tracking-tight">About PowerWatch</h1>
          <p className="text-muted-foreground mt-4">Powering reliability for telecom towers with AI. We combine advanced sensing, predictive analytics, and powerful dashboards to make generator operations effortless.</p>
          <div className="mt-8 rounded-xl border bg-card/30 p-6">
            <h3 className="text-lg font-semibold">Our Mission</h3>
            <p className="text-sm text-muted-foreground mt-2">Deliver Tesla-level experience to critical infrastructure: sleek, real-time, and intelligent. Reduce downtime, cut maintenance costs, and ensure continuous connectivity.</p>
          </div>
        </section>
        <section className="rounded-2xl border bg-card/50 backdrop-blur p-6">
          <h2 className="text-xl font-semibold">Contact Us</h2>
          {sent ? (
            <div className="mt-4 text-green-400">Thanks! We'll reach out shortly.</div>
          ) : (
            <form
              className="mt-4 space-y-4"
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
            >
              <div>
                <label className="text-sm" htmlFor="name">Name</label>
                <input id="name" className="mt-1 w-full rounded-md border bg-background px-3 py-2" placeholder="Your name" required />
              </div>
              <div>
                <label className="text-sm" htmlFor="email">Email</label>
                <input id="email" type="email" className="mt-1 w-full rounded-md border bg-background px-3 py-2" placeholder="you@company.com" required />
              </div>
              <div>
                <label className="text-sm" htmlFor="msg">Message</label>
                <textarea id="msg" className="mt-1 w-full rounded-md border bg-background px-3 py-2" rows={4} placeholder="Tell us about your needs" required />
              </div>
              <button className="inline-flex h-10 items-center justify-center rounded-md bg-primary px-6 text-sm font-medium text-primary-foreground hover:bg-primary/90">Send</button>
            </form>
          )}
        </section>
      </div>
    </main>
  );
}
