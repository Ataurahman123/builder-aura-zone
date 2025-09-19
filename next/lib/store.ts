'use client'

import create from 'zustand'

type Alert = { id: string; type: string; message: string; severity: 'warning'|'critical' }

type TrendPoint = { name: string; value: number; value2?: number }

type State = {
  voltage: number; current: number; fuel: number; temperature: number; rpm: number; load: number;
  alerts: Alert[];
  trend: TrendPoint[];
  tick: number;
  start: () => void;
  stop: () => void;
}

const genTrend = (n=24)=> Array.from({length:n}).map((_,i)=>({name:`${i}`, value:50+Math.sin(i/2)*15, value2:55+Math.cos(i/3)*10}))

export const useStore = create<State>((set, get)=>({
  voltage:220, current:12, fuel:68, temperature:42, rpm:1200, load:55,
  alerts: [], trend: genTrend(), tick:24,
  start(){
    // start interval
    if((window as any).__pwInterval) return;
    (window as any).__pwInterval = setInterval(()=>{
      const t = get()
      const tick = t.tick + 1
      const nextFuel = Math.max(0, t.fuel - (Math.random()*0.6))
      const nextTemp = Math.max(20, Math.min(120, t.temperature + (Math.random()-0.45)*2.8))
      const nextVolt = Math.max(200, Math.min(240, t.voltage + (Math.random()-0.5)*3))
      const nextCurr = Math.max(5, Math.min(20, t.current + (Math.random()-0.5)*1.5))
      const nextLoad = Math.max(0, Math.min(100, t.load + (Math.random()-0.5)*4))
      const nextRPM = Math.max(800, Math.min(3000, t.rpm + (Math.random()-0.5)*80))
      const nextTrend = [...t.trend.slice(1), { name:`${tick}`, value: Math.max(20, Math.min(100, t.trend[t.trend.length-1].value + (Math.random()-0.5)*4)), value2: Math.max(20, Math.min(100, t.trend[t.trend.length-1].value2! + (Math.random()-0.5)*4)) }]
      const alerts = [] as Alert[]
      if(nextFuel<20) alerts.push({id:`f${tick}`, type:'low_fuel', message:`Fuel low: ${Math.round(nextFuel)}%`, severity: nextFuel<10? 'critical':'warning'})
      if(nextTemp>95) alerts.push({id:`t${tick}`, type:'overheat', message:`Temp high: ${Math.round(nextTemp)}°C`, severity: nextTemp>110?'critical':'warning'})
      if(nextLoad>90) alerts.push({id:`l${tick}`, type:'overload', message:`Load ${Math.round(nextLoad)}%`, severity:'warning'})
      set({ voltage: nextVolt, current: nextCurr, fuel: Math.round(nextFuel*10)/10, temperature: Math.round(nextTemp*10)/10, load: Math.round(nextLoad*10)/10, rpm: Math.round(nextRPM), trend: nextTrend, alerts, tick })
    }, 1200)
  },
  stop(){
    if((window as any).__pwInterval){ clearInterval((window as any).__pwInterval); (window as any).__pwInterval = null }
  }
}))

export default useStore
