"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface GaugeProps {
  value: number;
  max?: number;
  label: string;
  unit?: string;
  color?: string;
  size?: "sm" | "md" | "lg";
}

export function Gauge({ value, max = 100, label, unit = "", color = "#10b981", size = "md" }: GaugeProps) {
  const pct = Math.min(100, (value / max) * 100);
  const sizes = { sm: 80, md: 120, lg: 160 };
  const dim = sizes[size];
  const r = (dim - 16) / 2;
  const circumference = 2 * Math.PI * r;
  const offset = circumference - (pct / 100) * circumference * 0.75;

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative" style={{ width: dim, height: dim }}>
        <svg width={dim} height={dim} className="-rotate-[135deg]">
          <circle cx={dim / 2} cy={dim / 2} r={r} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="8" strokeDasharray={`${circumference * 0.75} ${circumference}`} />
          <motion.circle
            cx={dim / 2}
            cy={dim / 2}
            r={r}
            fill="none"
            stroke={color}
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={`${circumference * 0.75} ${circumference}`}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: offset }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            style={{ filter: `drop-shadow(0 0 6px ${color}66)` }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <motion.span
            key={value}
            initial={{ scale: 0.9, opacity: 0.5 }}
            animate={{ scale: 1, opacity: 1 }}
            className={cn("font-mono font-bold", size === "lg" ? "text-2xl" : size === "md" ? "text-xl" : "text-lg")}
          >
            {typeof value === "number" ? value.toFixed(1) : value}
            {unit && <span className="text-sm text-muted-foreground ml-0.5">{unit}</span>}
          </motion.span>
        </div>
      </div>
      <span className="text-xs text-muted-foreground uppercase tracking-wider">{label}</span>
    </div>
  );
}
