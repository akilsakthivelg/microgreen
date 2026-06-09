"use client";

import { motion } from "framer-motion";
import { AlertTriangle, Droplets, Thermometer, WifiOff, Leaf, CreditCard } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import type { Alert } from "@/types";
import { formatDateTime } from "@/lib/utils";
import { cn } from "@/lib/utils";

const iconMap: Record<string, React.ElementType> = {
  temperature: Thermometer,
  humidity: Droplets,
  watering: Droplets,
  device: WifiOff,
  harvest: Leaf,
  payment: CreditCard,
};

const severityStyles: Record<string, string> = {
  critical: "border-red-500/30 bg-red-500/5",
  warning: "border-amber-500/30 bg-amber-500/5",
  info: "border-blue-500/30 bg-blue-500/5",
  success: "border-emerald-500/30 bg-emerald-500/5",
};

interface AlertCardProps {
  alert: Alert;
  index?: number;
}

export function AlertCard({ alert, index = 0 }: AlertCardProps) {
  const Icon = iconMap[alert.type] ?? AlertTriangle;

  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.05 }}
    >
      <Card className={cn("border", severityStyles[alert.severity])}>
        <CardContent className="flex gap-3 p-4">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/5">
            <Icon className="h-4 w-4" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-medium leading-snug">{alert.message}</p>
            <p className="mt-1 text-xs text-muted-foreground">{formatDateTime(alert.timestamp)}</p>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
