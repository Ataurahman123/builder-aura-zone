'use client'
import { Battery, Flame, Activity, AlertTriangle } from 'lucide-react'

export default function AlertBox({ alerts }: { alerts: { id:string; type:string; message:string; severity:'warning'|'critical' }[] }){
  const icon = (t:string)=>{ if(t==='low_fuel') return <Battery className="w-4 h-4"/>; if(t==='overheat') return <Flame className="w-4 h-4"/>; if(t==='overload') return <Activity className="w-4 h-4"/>; return <AlertTriangle className="w-4 h-4"/> }
  return (
    <div className="rounded-xl border bg-card/30 p-4">
      <h3 className="text-sm font-medium mb-3 text-muted-foreground">Alerts</h3>
      <div className="space-y-2">
        {alerts.length===0 && <div className="text-sm text-muted-foreground">No alerts</div>}
        {alerts.map(a=> (
          <div key={a.id} className={`flex items-center gap-3 rounded-lg border px-3 py-2 ${a.severity==='critical'? 'bg-red-500/10 border-red-500/30 text-red-300': 'bg-yellow-500/10 border-yellow-500/30 text-yellow-200'}`}>
            <span>{icon(a.type)}</span>
            <span className="text-sm">{a.message}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
