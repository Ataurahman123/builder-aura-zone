import { AlertTriangle, Flame, Battery, Activity } from "lucide-react";

export interface AlertItem {
  id: string;
  type: "low_fuel" | "overheat" | "overload" | "offline";
  message: string;
  severity: "warning" | "critical";
}

export default function AlertBox({ alerts }: { alerts: AlertItem[] }) {
  const icon = (type: AlertItem["type"]) => {
    switch (type) {
      case "low_fuel":
        return <Battery className="h-4 w-4" />;
      case "overheat":
        return <Flame className="h-4 w-4" />;
      case "overload":
        return <Activity className="h-4 w-4" />;
      default:
        return <AlertTriangle className="h-4 w-4" />;
    }
  };

  return (
    <div className="rounded-xl border bg-card/50 backdrop-blur p-4">
      <h3 className="text-sm font-medium mb-3 text-muted-foreground">Alerts</h3>
      <div className="space-y-2">
        {alerts.length === 0 && (
          <div className="text-sm text-muted-foreground">No alerts</div>
        )}
        {alerts.map((a) => (
          <div key={a.id} className={`flex items-center gap-3 rounded-lg border px-3 py-2 ${a.severity === "critical" ? "bg-red-500/10 border-red-500/30 text-red-300" : "bg-yellow-500/10 border-yellow-500/30 text-yellow-200"}`}>
            <span>{icon(a.type)}</span>
            <span className="text-sm">{a.message}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
