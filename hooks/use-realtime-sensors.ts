"use client";

import { useEffect } from "react";
import { useSensorStore } from "@/store/sensor-store";
import { useRackStore } from "@/store/rack-store";

export function useRealtimeSensors(intervalMs = 3000) {
  const tickSensors = useSensorStore((s) => s.tick);
  const tickRacks = useRackStore((s) => s.tickSensors);

  useEffect(() => {
    const id = setInterval(() => {
      tickSensors();
      tickRacks();
    }, intervalMs);
    return () => clearInterval(id);
  }, [intervalMs, tickSensors, tickRacks]);
}
