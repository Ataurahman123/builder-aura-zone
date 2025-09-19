import Link from 'next/link'
import dynamic from 'next/dynamic'
import { Suspense } from 'react'

export default function Home(){
  return (
    <section className="container mx-auto py-24 text-center relative">
      <div className="absolute inset-0 -z-10">
        <div className="absolute -top-40 -left-40 h-80 w-80 rounded-full bg-primary/20 blur-3xl" />
        <div className="absolute -bottom-40 -right-40 h-80 w-80 rounded-full bg-[#7c3aed]/30 blur-3xl" />
      </div>
      <p className="text-sm uppercase tracking-[0.35em] text-primary">Introducing</p>
      <h1 className="mt-3 text-5xl md:text-6xl font-semibold tracking-tight">PowerWatch: The Proactive Heartbeat of Your Network</h1>
      <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto">Beyond monitoring—we predict, optimize, and empower. Turn generator data into operational intelligence.</p>
      <div className="mt-8 flex items-center justify-center gap-4">
        <Link href="/dashboard" className="inline-flex h-12 items-center rounded-md bg-primary px-6 text-base font-medium text-primary-foreground">Access Live Demo</Link>
        <Link href="/services" className="inline-flex h-12 items-center rounded-md border px-6 text-base font-medium">Learn More</Link>
      </div>

      <div className="mt-16 max-w-3xl mx-auto rounded-xl border bg-card/30 p-6">
        <h3 className="text-xl font-semibold">Insights</h3>
        <p className="mt-2 text-muted-foreground">Our AI suggests an anomaly. <strong>Generator ID #G-047</strong> is showing a 15% drop in efficiency, suggesting a filter issue. Proactive maintenance is recommended.</p>
      </div>

      <div className="mt-12">
        <h3 className="text-lg font-semibold">What customers say</h3>
        <div className="mt-4 rounded-xl overflow-hidden border bg-black/30 mx-auto w-full max-w-2xl" style={{height:220}}>
          <video src="/testimonial-loop.mp4" autoPlay muted loop playsInline className="w-full h-full object-cover" />
        </div>
      </div>
    </section>
  )
}
