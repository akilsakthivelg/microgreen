"use client";

import { use, useMemo } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowLeft, Fan, Lightbulb, Droplets, Wind, CloudRain } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Gauge } from "@/components/monitoring/gauge";
import { LiveIndicator } from "@/components/monitoring/live-indicator";
import { StatusIndicator } from "@/components/monitoring/status-indicator";
import { useRackStore } from "@/store/rack-store";
import { getTraysByRack } from "@/mock-data/trays";
import { formatDate } from "@/lib/utils";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import type { DeviceControl } from "@/types";

const deviceIcons: Record<keyof DeviceControl, React.ElementType> = {
  humidifier: CloudRain,
  lights: Lightbulb,
  fans: Fan,
  watering: Droplets,
  exhaust: Wind,
};

export default function RackDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const rack = useRackStore((s) => s.racks.find((r) => r.id === id));
  const updateDevice = useRackStore((s) => s.updateDeviceControl);

  if (!rack) notFound();

  const trays = getTraysByRack(id);

  const chartData = useMemo(
    () =>
      Array.from({ length: 24 }, (_, i) => ({
        time: `${i}:00`,
        temp: rack.temperature + Math.sin(i / 3) * 2,
        humidity: rack.humidity + Math.cos(i / 4) * 5,
      })),
    [rack.temperature, rack.humidity]
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/racks">
          <Button variant="ghost" size="icon">
            <ArrowLeft className="h-5 w-5" />
          </Button>
        </Link>
        <div className="flex-1">
          <div className="flex items-center gap-3">
            <h1 className="font-mono text-2xl font-bold">{rack.id.toUpperCase()}</h1>
            <Badge>{rack.phase}</Badge>
            <LiveIndicator />
          </div>
          <p className="text-sm text-muted-foreground">{rack.franchiseName}</p>
        </div>
        <StatusIndicator status={rack.deviceStatus} label={rack.deviceStatus} />
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="border-white/10">
          <CardHeader>
            <CardTitle className="text-base">Rack Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm">
            <div className="flex justify-between"><span className="text-muted-foreground">Stage</span><span>{rack.phase}</span></div>
            <div className="flex justify-between"><span className="text-muted-foreground">Sowing</span><span>{formatDate(rack.sowingTimestamp)}</span></div>
            <div className="flex justify-between"><span className="text-muted-foreground">Blackout End</span><span>{formatDate(rack.blackoutEnd)}</span></div>
            <div className="flex justify-between"><span className="text-muted-foreground">Harvest Est.</span><span className="text-emerald-400">{formatDate(rack.harvestEstimate)}</span></div>
            <div className="flex justify-between"><span className="text-muted-foreground">Trays</span><span>{rack.trayCount}</span></div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2 border-white/10">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-base">Live Sensor Data</CardTitle>
            <LiveIndicator />
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap justify-around gap-4">
              <Gauge value={rack.temperature} max={35} label="Temperature" unit="°C" color="#f97316" size="lg" />
              <Gauge value={rack.humidity} max={100} label="Humidity" unit="%" color="#3b82f6" size="lg" />
              <Gauge value={rack.moisture} max={100} label="Moisture" unit="%" color="#06b6d4" size="lg" />
              <Gauge value={rack.lightStatus ? 85 : 0} max={100} label="Light" unit="%" color="#eab308" size="md" />
            </div>
            <div className="mt-6 h-48">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
                  <XAxis dataKey="time" stroke="rgba(255,255,255,0.3)" fontSize={10} />
                  <YAxis stroke="rgba(255,255,255,0.3)" fontSize={10} />
                  <Tooltip contentStyle={{ background: "#0d1117", border: "1px solid rgba(255,255,255,0.1)" }} />
                  <Line type="monotone" dataKey="temp" stroke="#f97316" dot={false} strokeWidth={2} />
                  <Line type="monotone" dataKey="humidity" stroke="#3b82f6" dot={false} strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2 border-white/10">
          <CardHeader>
            <CardTitle className="text-base">Tray Grid — Mission Control</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2">
              {trays.map((tray) => (
                <motion.div
                  key={tray.id}
                  whileHover={{ scale: 1.05 }}
                  className={`rounded-lg border p-2 text-center text-xs ${
                    tray.stage === "Issue"
                      ? "border-red-500/40 bg-red-500/10"
                      : tray.stage === "Harvest Ready"
                        ? "border-amber-500/40 bg-amber-500/10"
                        : "border-white/10 bg-white/5"
                  }`}
                >
                  <p className="font-mono font-bold">T{tray.position}</p>
                  <p className="mt-1 truncate text-muted-foreground">{tray.variety}</p>
                  <Badge variant="secondary" className="mt-1 text-[9px] px-1 py-0">
                    {tray.stage}
                  </Badge>
                  <p className="mt-1 text-emerald-400">{tray.health}%</p>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="border-white/10">
          <CardHeader>
            <CardTitle className="text-base">Device Controls</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {(Object.keys(rack.devices) as (keyof DeviceControl)[]).map((device) => {
              const Icon = deviceIcons[device];
              return (
                <div key={device} className="flex items-center justify-between rounded-lg border border-white/10 bg-white/5 p-3">
                  <div className="flex items-center gap-3">
                    <Icon className="h-4 w-4 text-emerald-400" />
                    <Label className="capitalize">{device}</Label>
                  </div>
                  <Switch
                    checked={rack.devices[device]}
                    onCheckedChange={(v) => updateDevice(rack.id, device, v)}
                  />
                </div>
              );
            })}
            <p className="text-[10px] text-muted-foreground text-center">Simulated controls — no hardware connected</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
