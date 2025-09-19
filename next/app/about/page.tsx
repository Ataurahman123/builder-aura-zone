export default function About(){
  return (
    <section className="container mx-auto py-16">
      <h1 className="text-4xl font-semibold">About PowerWatch</h1>
      <p className="text-muted-foreground mt-4">Powering reliability for telecom towers with AI. We combine advanced sensing, predictive analytics, and powerful dashboards to make generator operations effortless.</p>
      <div className="mt-8 grid md:grid-cols-2 gap-6">
        <div className="rounded-xl border bg-card/30 p-6">
          <h3 className="font-semibold">Our Mission</h3>
          <p className="text-muted-foreground mt-2">Deliver Tesla-level experience to critical infrastructure: sleek, real-time, and intelligent.</p>
        </div>
        <div className="rounded-xl border bg-card/30 p-6">
          <h3 className="font-semibold">Contact</h3>
          <p className="text-muted-foreground mt-2">Email: contact@powerwatch.ai</p>
        </div>
      </div>
    </section>
  )
}
