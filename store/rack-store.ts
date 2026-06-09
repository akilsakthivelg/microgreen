import { create } from "zustand";
import { racks as initialRacks } from "@/mock-data/racks";
import type { Rack, DeviceControl } from "@/types";

interface RackState {
  racks: Rack[];
  selectedRackId: string | null;
  setSelectedRack: (id: string | null) => void;
  updateRackSensors: (id: string, data: Partial<Pick<Rack, "temperature" | "humidity" | "moisture">>) => void;
  updateDeviceControl: (rackId: string, device: keyof DeviceControl, value: boolean) => void;
  tickSensors: () => void;
}

export const useRackStore = create<RackState>((set) => ({
  racks: initialRacks,
  selectedRackId: null,
  setSelectedRack: (id) => set({ selectedRackId: id }),
  updateRackSensors: (id, data) =>
    set((state) => ({
      racks: state.racks.map((r) => (r.id === id ? { ...r, ...data } : r)),
    })),
  updateDeviceControl: (rackId, device, value) =>
    set((state) => ({
      racks: state.racks.map((r) =>
        r.id === rackId ? { ...r, devices: { ...r.devices, [device]: value } } : r
      ),
    })),
  tickSensors: () =>
    set((state) => ({
      racks: state.racks.map((r) => ({
        ...r,
        temperature: Math.round((r.temperature + (Math.random() - 0.5) * 0.4) * 10) / 10,
        humidity: Math.round((r.humidity + (Math.random() - 0.5) * 1.2) * 10) / 10,
        moisture: Math.round((r.moisture + (Math.random() - 0.5) * 0.8) * 10) / 10,
      })),
    })),
}));
