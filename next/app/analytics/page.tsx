import ChartPanel from '../../components/ChartPanel'
import { useStore } from '../../lib/store'

export default function Analytics(){
  const { trend } = useStore()
  return (
    <section className="container mx-auto py-16">
      <h1 className="text-3xl font-semibold">Analytics</h1>
      <p className="text-muted-foreground mt-2">Fuel consumption vs. prediction and generator health trends.</p>
      <div className="grid gap-6 md:grid-cols-2 mt-6">
        <ChartPanel title="Fuel Consumption vs Prediction" data={trend} variant="line" />
        <ChartPanel title="Health Over Time" data={trend} variant="area" />
      </div>
      <div className="mt-6 rounded-xl border bg-card/30 p-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-semibold">AI-Generated Reports</h3>
            <p className="text-sm text-muted-foreground">Generate PDF reports summarizing trends and insights.</p>
          </div>
          <button className="inline-flex items-center px-4 h-10 rounded-md bg-primary text-primary-foreground">Generate Report</button>
        </div>
      </div>
    </section>
  )
}
