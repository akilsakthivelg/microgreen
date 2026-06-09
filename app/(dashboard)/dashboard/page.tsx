"use client";

import {
  Building2,
  Layers,
  ShoppingCart,
  Repeat,
  IndianRupee,
  Wifi,
  Thermometer,
  Truck,
} from "lucide-react";
import { MetricCard } from "@/components/dashboard/metric-card";
import { RackCard } from "@/components/dashboard/rack-card";
import { AlertCard } from "@/components/dashboard/alert-card";
import { AnalyticsCharts } from "@/components/charts/analytics-charts";
import { Gauge } from "@/components/monitoring/gauge";
import { LiveIndicator } from "@/components/monitoring/live-indicator";
import { StatusIndicator } from "@/components/monitoring/status-indicator";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useSensorStore } from "@/store/sensor-store";
import { useRackStore } from "@/store/rack-store";
import { useAlertStore } from "@/store/alert-store";
import { franchises } from "@/mock-data/franchises";
import { orders, subscriptions } from "@/mock-data/orders";
import { formatCurrency } from "@/lib/utils";

export default function DashboardPage() {
  const sensors = useSensorStore((s) => s.sensors);
  const racks = useRackStore((s) => s.racks);
  const alerts = useAlertStore((s) => s.alerts).filter((a) => !a.acknowledged);

  const metrics = [
    { title: "Total Franchises", value: franchises.filter((f) => f.status === "active").length, icon: Building2, gradient: "from-emerald-600/30 to-emerald-900/10", change: "+2 this month" },
    { title: "Active Racks", value: racks.length, icon: Layers, gradient: "from-teal-600/30 to-teal-900/10", change: "35 online" },
    { title: "Current Orders", value: orders.filter((o) => o.status !== "Delivered" && o.status !== "Cancelled").length, icon: ShoppingCart, gradient: "from-cyan-600/30 to-cyan-900/10" },
    { title: "Active Subscriptions", value: subscriptions.filter((s) => s.status === "active").length, icon: Repeat, gradient: "from-violet-600/30 to-violet-900/10" },
    { title: "Current Revenue", value: formatCurrency(2847500), icon: IndianRupee, gradient: "from-amber-600/30 to-amber-900/10", change: "+12.4%" },
    { title: "Devices Online", value: `${racks.filter((r) => r.deviceStatus === "online").length}/${racks.length}`, icon: Wifi, gradient: "from-blue-600/30 to-blue-900/10" },
    { title: "Temp Alerts", value: alerts.filter((a) => a.type === "temperature").length, icon: Thermometer, gradient: "from-orange-600/30 to-orange-900/10" },
    { title: "Pending Deliveries", value: orders.filter((o) => o.status === "Shipped" || o.status === "Processing").length, icon: Truck, gradient: "from-pink-600/30 to-pink-900/10" },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Command Center</h1>
          <p className="text-sm text-muted-foreground">Real-time franchise & grow monitoring</p>
        </div>
        <LiveIndicator />
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {metrics.map((m, i) => (
          <MetricCard key={m.title} {...m} delay={i} />
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2 border-white/10">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-base">Live Environmental Monitoring</CardTitle>
            <LiveIndicator />
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-6">
              <Gauge value={sensors.temperature} max={35} label="Temperature" unit="°C" color="#f97316" />
              <Gauge value={sensors.humidity} max={100} label="Humidity" unit="%" color="#3b82f6" />
              <Gauge value={sensors.moisture} max={100} label="Moisture" unit="%" color="#06b6d4" />
              <div className="flex flex-col items-center gap-2">
                <StatusIndicator status={sensors.lightStatus} label={sensors.lightStatus ? "Lights ON" : "Lights OFF"} />
                <span className="text-xs text-muted-foreground uppercase tracking-wider">Light Status</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <StatusIndicator status={sensors.wateringStatus} label={sensors.wateringStatus ? "Active" : "Idle"} />
                <span className="text-xs text-muted-foreground uppercase tracking-wider">Watering</span>
              </div>
              <Gauge value={sensors.deviceHealth} max={100} label="Device Health" unit="%" color="#10b981" size="sm" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-white/10">
          <CardHeader>
            <CardTitle className="text-base">Alerts</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <ScrollArea className="h-[280px] px-4 pb-4">
              <div className="space-y-2">
                {alerts.slice(0, 6).map((alert, i) => (
                  <AlertCard key={alert.id} alert={alert} index={i} />
                ))}
              </div>
            </ScrollArea>
          </CardContent>
        </Card>
      </div>

      <div>
        <h2 className="mb-4 text-lg font-semibold">Rack Overview</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {racks.slice(0, 12).map((rack, i) => (
            <RackCard key={rack.id} rack={rack} index={i} />
          ))}
        </div>
      </div>

      <div>
        <h2 className="mb-4 text-lg font-semibold">Analytics</h2>
        <AnalyticsCharts />
      </div>
    </div>
  );
}
