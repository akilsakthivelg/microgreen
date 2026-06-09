"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { AlertTriangle, Thermometer, Droplets } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { StatusIndicator } from "@/components/monitoring/status-indicator";
import type { Rack } from "@/types";
import { cn } from "@/lib/utils";

const phaseColors: Record<string, string> = {
  Seeding: "secondary",
  Blackout: "secondary",
  "Light Phase": "default",
  "Harvest Ready": "success",
  "Issue Detected": "destructive",
};

interface RackCardProps {
  rack: Rack;
  index?: number;
}

export function RackCard({ rack, index = 0 }: RackCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: index * 0.03 }}
    >
      <Link href={`/racks/${rack.id}`}>
        <Card
          className={cn(
            "cursor-pointer transition-all hover:border-emerald-500/30 hover:shadow-lg hover:shadow-emerald-500/5",
            rack.phase === "Issue Detected" && "border-red-500/30"
          )}
        >
          <CardContent className="p-4">
            <div className="flex items-start justify-between">
              <div>
                <p className="font-mono text-sm font-bold">{rack.id.toUpperCase()}</p>
                <p className="text-xs text-muted-foreground truncate max-w-[140px]">{rack.franchiseName}</p>
              </div>
              <StatusIndicator status={rack.deviceStatus} />
            </div>

            <div className="mt-3 flex items-center gap-3 text-xs">
              <span className="flex items-center gap-1">
                <Thermometer className="h-3.5 w-3.5 text-orange-400" />
                {rack.temperature.toFixed(1)}°C
              </span>
              <span className="flex items-center gap-1">
                <Droplets className="h-3.5 w-3.5 text-blue-400" />
                {rack.humidity.toFixed(0)}%
              </span>
            </div>

            <div className="mt-3 flex items-center justify-between">
              <Badge variant={phaseColors[rack.phase] as "default" | "destructive" | "success" | "secondary"}>
                {rack.phase}
              </Badge>
              <span className="text-xs text-muted-foreground">{rack.trayCount} trays</span>
            </div>

            <div className="mt-3">
              <div className="flex justify-between text-xs mb-1">
                <span className="text-muted-foreground">Progress</span>
                <span>{rack.progress}%</span>
              </div>
              <Progress value={rack.progress} />
            </div>

            {rack.alerts.length > 0 && (
              <div className="mt-2 flex items-center gap-1 text-xs text-amber-400">
                <AlertTriangle className="h-3 w-3" />
                {rack.alerts[0]}
              </div>
            )}
          </CardContent>
        </Card>
      </Link>
    </motion.div>
  );
}
