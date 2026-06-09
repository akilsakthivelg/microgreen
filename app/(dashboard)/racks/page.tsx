"use client";

import { motion } from "framer-motion";
import { Thermometer, Droplets, Layers } from "lucide-react";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { LiveIndicator } from "@/components/monitoring/live-indicator";
import { StatusIndicator } from "@/components/monitoring/status-indicator";
import { useRackStore } from "@/store/rack-store";
import { cn } from "@/lib/utils";
import type { RackPhase } from "@/types";

const phaseColor: Record<RackPhase, string> = {
  Seeding: "bg-slate-500",
  Blackout: "bg-gray-600",
  "Light Phase": "bg-emerald-500",
  "Harvest Ready": "bg-amber-500",
  "Issue Detected": "bg-red-500",
};

const healthColor = (status: string) => {
  if (status === "online") return "border-emerald-500/40";
  if (status === "degraded") return "border-amber-500/40";
  return "border-red-500/40";
};

export default function RacksPage() {
  const racks = useRackStore((s) => s.racks);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold">Rack Monitoring</h1>
          <p className="text-sm text-muted-foreground">Industrial grow rack control dashboard</p>
        </div>
        <LiveIndicator />
      </div>

      {/* Health map summary */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
        {(["Seeding", "Blackout", "Light Phase", "Harvest Ready", "Issue Detected"] as RackPhase[]).map((phase) => {
          const count = racks.filter((r) => r.phase === phase).length;
          return (
            <Card key={phase} className="border-white/10">
              <CardContent className="flex items-center gap-3 p-4">
                <div className={cn("h-3 w-3 rounded-full", phaseColor[phase])} />
                <div>
                  <p className="text-lg font-bold">{count}</p>
                  <p className="text-[10px] text-muted-foreground">{phase}</p>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {racks.map((rack, i) => (
          <motion.div
            key={rack.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: i * 0.02 }}
          >
            <Link href={`/racks/${rack.id}`}>
              <Card
                className={cn(
                  "cursor-pointer transition-all hover:scale-[1.02] hover:border-emerald-500/30",
                  healthColor(rack.deviceStatus)
                )}
              >
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Layers className="h-4 w-4 text-emerald-400" />
                      <span className="font-mono font-bold text-sm">{rack.id.toUpperCase()}</span>
                    </div>
                    <StatusIndicator status={rack.deviceStatus} />
                  </div>

                  <p className="mt-1 text-xs text-muted-foreground truncate">{rack.franchiseName}</p>

                  <div className="mt-3 flex gap-4">
                    <div className="flex items-center gap-1 text-sm">
                      <Thermometer className="h-4 w-4 text-orange-400" />
                      <motion.span key={rack.temperature}>{rack.temperature.toFixed(1)}°</motion.span>
                    </div>
                    <div className="flex items-center gap-1 text-sm">
                      <Droplets className="h-4 w-4 text-blue-400" />
                      <motion.span key={rack.humidity}>{rack.humidity.toFixed(0)}%</motion.span>
                    </div>
                  </div>

                  <div className="mt-3 flex items-center justify-between">
                    <Badge variant={rack.phase === "Issue Detected" ? "destructive" : "default"}>
                      {rack.phase}
                    </Badge>
                    <span className="text-xs text-muted-foreground">{rack.trayCount} trays</span>
                  </div>

                  <div className="mt-3">
                    <Progress value={rack.progress} />
                    <p className="mt-1 text-right text-xs text-muted-foreground">{rack.progress}% lifecycle</p>
                  </div>
                </CardContent>
              </Card>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
