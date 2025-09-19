'use client'

import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import GaugeCard from '../../../components/GaugeCard'
import ChartPanel from '../../../components/ChartPanel'
import { useStore } from '../../../lib/store'

export default function GeneratorPage({ params }: { params: { id: string } }){
  const { id } = params
  const { trend, fuel, temperature, rpm } = useStore()
  const [running, setRunning] = useState(true)
  const [busy, setBusy] = useState(false)

  const simulateAction = (action: 'stop'|'start')=>{
    setBusy(true)
    setTimeout(()=>{
      setRunning(action==='start')
      setBusy(false)
    }, 1600)
  }

  return (
    <section className="container mx-auto py-10">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-semibold">Generator {id}</h2>
          <p className="text-muted-foreground">Status: {running? 'Running Normally' : 'Offline'}</p>
        </div>
        <div className="flex gap-3">
          <button onClick={()=>simulateAction('start')} disabled={busy || running} className="inline-flex items-center px-4 h-11 rounded-md bg-green-500 text-white disabled:opacity-60">Start</button>
          <button onClick={()=>simulateAction('stop')} disabled={busy || !running} className="inline-flex items-center px-4 h-11 rounded-md bg-red-600 text-white disabled:opacity-60">Stop</button>
          <button className="inline-flex items-center px-3 h-11 rounded-md border">Lock</button>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <GaugeCard title="Fuel Level" value={fuel} unit="%" max={100} status={fuel<25? 'warning':'normal'} />
        <GaugeCard title="Engine Temp" value={temperature} unit="°C" max={140} status={temperature>95? 'warning':'normal'} />
        <GaugeCard title="RPM" value={rpm} unit="rpm" max={3000} />
      </div>

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <ChartPanel title="Fuel Usage" data={trend.map((d,i)=>({name:d.name, value: Math.max(0, 100 - i - (100 - Math.round(fuel)))}))} variant="bar" />
        <ChartPanel title="Health Score" data={trend.map((d,i)=>({name:d.name, value: Math.max(20, 100 - Math.abs(60 - d.value))}))} variant="line" />
      </div>

    </section>
  )
}
