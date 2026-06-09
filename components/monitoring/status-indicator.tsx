import { cn } from "@/lib/utils";

interface StatusIndicatorProps {
  status: "online" | "offline" | "degraded" | boolean;
  label?: string;
}

export function StatusIndicator({ status, label }: StatusIndicatorProps) {
  const isOnline = status === "online" || status === true;
  const isDegraded = status === "degraded";

  return (
    <div className="flex items-center gap-2">
      <span
        className={cn(
          "h-2 w-2 rounded-full",
          isOnline && "bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]",
          isDegraded && "bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.8)]",
          !isOnline && !isDegraded && "bg-red-400 shadow-[0_0_8px_rgba(248,113,113,0.8)]"
        )}
      />
      {label && <span className="text-xs text-muted-foreground">{label}</span>}
    </div>
  );
}
