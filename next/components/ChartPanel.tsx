'use client'

import { LineChart, Line, CartesianGrid, XAxis, YAxis, Tooltip, ResponsiveContainer, AreaChart, Area, BarChart, Bar } from 'recharts'

export default function ChartPanel({ title, data, variant='line', color='#00E6FF', subtitle }: { title:string; data:{name:string; value:number; value2?:number}[]; variant?: 'line'|'area'|'bar'; color?:string; subtitle?:string }){
  return (
    <div className="rounded-xl border bg-card/30 p-4">
      <div className="mb-3">
        <h3 className="text-sm font-medium text-muted-foreground">{title}</h3>
        {subtitle && <p className="text-xs text-muted-foreground">{subtitle}</p>}
      </div>
      <div className="h-52">
        <ResponsiveContainer width="100%" height="100%">
          {variant==='bar' ? (
            <BarChart data={data}><CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--muted))" /><XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" /><YAxis stroke="hsl(var(--muted-foreground))" /><Tooltip contentStyle={{background:'#07111a'}} /><Bar dataKey="value" fill={color} radius={[4,4,0,0]} /></BarChart>
          ) : variant==='area' ? (
            <AreaChart data={data}><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor={color} stopOpacity={0.6}/><stop offset="95%" stopColor={color} stopOpacity={0.05}/></linearGradient></defs><CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--muted))" /><XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" /><YAxis stroke="hsl(var(--muted-foreground))" /><Tooltip contentStyle={{background:'#07111a'}} /><Area dataKey="value" stroke={color} fill="url(#g)" strokeWidth={2} /></AreaChart>
          ) : (
            <LineChart data={data}><CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--muted))" /><XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" /><YAxis stroke="hsl(var(--muted-foreground))" /><Tooltip contentStyle={{background:'#07111a'}} /><Line type="monotone" dataKey="value" stroke={color} strokeWidth={2} dot={false} /><Line type="monotone" dataKey="value2" stroke="#7c3aed" strokeWidth={2} dot={false} /></LineChart>
          )}
        </ResponsiveContainer>
      </div>
    </div>
  )
}
