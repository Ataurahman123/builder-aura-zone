'use client'

import Link from 'next/link'
import GaugeCard from '../../components/GaugeCard'
import ChartPanel from '../../components/ChartPanel'
import AlertBox from '../../components/AlertBox'
import { useEffect } from 'react'
import { useStore } from '../../lib/store'

export default function Dashboard(){
  const { voltage, current, fuel, temperature, rpm, load, trend, alerts, start, stop } = useStore()
  useEffect(()=>{ start(); return ()=> stop() }, [])

  const towers = [
    { id: 'G-041', status: 'normal', coords:[10,20] },
    { id: 'G-047', status: fuel<25? 'warning' : 'normal', coords:[35,50] },
    { id: 'G-053', status: 'normal', coords:[60,25] }
  ]

  return (
    <section className="container mx-auto py-10">
      <div className="mb-6">
        <h1 className="text-3xl font-semibold">Fleet Overview</h1>
        <p className="text-muted-foreground">Live status of your generators across the network.</p>
      </div>

      <div className="rounded-xl border p-6 mb-6 grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
        <div className="col-span-2">
          <div className="h-44 bg-gradient-to-br from-black/10 to-transparent rounded-lg flex items-center justify-center"> 
            <div className="grid grid-cols-3 gap-6 w-full px-6">
              {towers.map(t=> (
                <div key={t.id} className="flex flex-col items-center">
                  <div className={`h-10 w-10 rounded-full ${t.status==='normal'? 'bg-green-500/60': t.status==='warning'? 'bg-yellow-500/60':'bg-red-500/60'} ring-2 ring-primary/30`}></div>
                  <div className="mt-2 font-medium">{t.id}</div>
                  <Link href={`/dashboard/${t.id}`} className="text-xs text-muted-foreground mt-1 underline">Open</Link>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div>
          <div className="grid gap-3">
            <div className="rounded-lg p-3 bg-card/30">
              <div className="text-sm text-muted-foreground">Uptime</div>
              <div className="text-2xl font-semibold">99.92%</div>
            </div>
            <div className="rounded-lg p-3 bg-card/30">
              <div className="text-sm text-muted-foreground">Average Fuel</div>
              <div className="text-2xl font-semibold">{Math.round(fuel)}%</div>
            </div>
            <div className="rounded-lg p-3 bg-card/30">
              <div className="text-sm text-muted-foreground">Critical Alerts</div>
              <div className="text-2xl font-semibold">{alerts.length}</div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <GaugeCard title="Voltage" value={voltage} unit="V" max={240} />
        <GaugeCard title="Fuel Level" value={fuel} unit="%" max={100} status={fuel<25? 'warning':'normal'} />
        <GaugeCard title="Temperature" value={temperature} unit="°C" max={120} status={temperature>90? 'warning':'normal'} />
      </div>

      <div className="grid gap-6 md:grid-cols-2 mt-6">
        <ChartPanel title="Power Consumption" data={trend} variant="area" subtitle="kWh over time" />
        <AlertBox alerts={alerts} />
      </div>

    </section>
  )
}
