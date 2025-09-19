'use client'

import { useMemo, useEffect, useState } from 'react'
import { cn } from '../../client/lib/utils'

export default function GaugeCard({ title, value, unit, min=0, max=100, status='normal' }: { title:string; value:number; unit?:string; min?:number; max?:number; status?: 'normal'|'warning'|'critical'}){
  const pct = Math.max(0, Math.min(1, (value-min)/(max-min)))
  const angle = 270
  const radius = 48
  const circumference = 2*Math.PI*radius
  const dash = useMemo(()=> circumference*pct*(angle/360), [circumference, pct])
  const baseDash = useMemo(()=> circumference*(angle/360), [circumference])
  const color = status==='critical' ? '#ff4d4f' : status==='warning' ? '#f59e0b' : '#00E6FF'
  const [glow, setGlow] = useState(false)
  useEffect(()=>{ setGlow(true); const t = setTimeout(()=>setGlow(false), 700); return ()=>clearTimeout(t) }, [value])

  return (
    <div className={`rounded-xl border bg-card/30 p-4 ${glow? 'ring-4 ring-primary/30':''}`}>
      <div className="flex items-center justify-between">
        <h4 className="text-sm font-medium text-muted-foreground">{title}</h4>
        <span className={`text-xs px-2 py-0.5 rounded-full ${status==='critical'? 'bg-red-500/10 text-red-400': status==='warning'? 'bg-yellow-500/10 text-yellow-400': 'bg-cyan-500/10 text-cyan-300'}`}>{status}</span>
      </div>
      <div className="mt-3 flex items-center gap-3">
        <svg viewBox="0 0 140 90" className="w-[120px] h-[80px]">
          <g transform="translate(70,70)">
            <circle r={radius} cx="0" cy="0" stroke="hsl(var(--muted))" strokeWidth="10" fill="none" strokeDasharray={`${baseDash} ${circumference}`} strokeDashoffset={circumference*0.125} />
            <circle r={radius} cx="0" cy="0" stroke={color} strokeLinecap="round" strokeWidth="10" fill="none" strokeDasharray={`${dash} ${circumference}`} strokeDashoffset={circumference*0.125} />
          </g>
        </svg>
        <div>
          <div className="text-2xl font-semibold tracking-tight">{Math.round(value)}{unit && <span className="text-sm text-muted-foreground ml-1">{unit}</span>}</div>
          <p className="text-xs text-muted-foreground">{min}{unit} – {max}{unit}</p>
        </div>
      </div>
    </div>
  )
}
