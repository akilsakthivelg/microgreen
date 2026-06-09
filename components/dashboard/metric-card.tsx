"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";
import { LucideIcon, TrendingUp } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { Area, AreaChart, ResponsiveContainer } from "recharts";

function sparklineFromTitle(title: string) {
  let seed = 0;
  for (let i = 0; i < title.length; i++) seed += title.charCodeAt(i);
  return Array.from({ length: 12 }, (_, i) => ({
    v: 20 + ((seed + i * 7) % 30),
  }));
}

interface MetricCardProps {
  title: string;
  value: string | number;
  change?: string;
  icon: LucideIcon;
  gradient: string;
  sparkline?: { v: number }[];
  delay?: number;
}

export function MetricCard({
  title,
  value,
  change,
  icon: Icon,
  gradient,
  sparkline,
  delay = 0,
}: MetricCardProps) {
  const data = useMemo(
    () => sparkline ?? sparklineFromTitle(title),
    [sparkline, title]
  );
  const gradientId = `grad-${title.replace(/\s+/g, "-").toLowerCase()}`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: delay * 0.05 }}
      whileHover={{ y: -2 }}
    >
      <Card className="group relative overflow-hidden border-white/10 bg-gradient-to-br from-white/[0.04] to-transparent hover:border-emerald-500/20 transition-all">
        <div className={cn("absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity bg-gradient-to-br", gradient)} />
        <CardContent className="relative p-5">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">{title}</p>
              <p className="mt-2 text-2xl font-bold tracking-tight">{value}</p>
              {change && (
                <p className="mt-1 flex items-center gap-1 text-xs text-emerald-400">
                  <TrendingUp className="h-3 w-3" /> {change}
                </p>
              )}
            </div>
            <div className={cn("rounded-xl p-2.5 bg-gradient-to-br", gradient)}>
              <Icon className="h-5 w-5 text-white" />
            </div>
          </div>
          <div className="mt-4 h-12">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#10b981" stopOpacity={0.3} />
                    <stop offset="100%" stopColor="#10b981" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <Area type="monotone" dataKey="v" stroke="#10b981" fill={`url(#${gradientId})`} strokeWidth={1.5} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
