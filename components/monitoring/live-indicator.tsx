"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export function LiveIndicator({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-1.5", className)}>
      <motion.span
        animate={{ scale: [1, 1.3, 1], opacity: [1, 0.5, 1] }}
        transition={{ repeat: Infinity, duration: 1.5 }}
        className="h-2 w-2 rounded-full bg-emerald-400"
      />
      <span className="text-[10px] font-semibold uppercase tracking-widest text-emerald-400">Live</span>
    </span>
  );
}
