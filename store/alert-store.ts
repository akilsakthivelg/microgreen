import { create } from "zustand";
import { alerts as initialAlerts } from "@/mock-data/alerts";
import type { Alert } from "@/types";

interface AlertState {
  alerts: Alert[];
  acknowledge: (id: string) => void;
  getUnacknowledged: () => Alert[];
}

export const useAlertStore = create<AlertState>((set, get) => ({
  alerts: initialAlerts,
  acknowledge: (id) =>
    set((state) => ({
      alerts: state.alerts.map((a) =>
        a.id === id ? { ...a, acknowledged: true } : a
      ),
    })),
  getUnacknowledged: () => get().alerts.filter((a) => !a.acknowledged),
}));
