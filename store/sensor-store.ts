import { create } from "zustand";

interface GlobalSensors {
  temperature: number;
  humidity: number;
  moisture: number;
  lightStatus: boolean;
  wateringStatus: boolean;
  deviceHealth: number;
  lastUpdated: string;
}

interface SensorState {
  sensors: GlobalSensors;
  tick: () => void;
}

export const useSensorStore = create<SensorState>((set) => ({
  sensors: {
    temperature: 22.4,
    humidity: 68,
    moisture: 52,
    lightStatus: true,
    wateringStatus: true,
    deviceHealth: 96,
    lastUpdated: new Date().toISOString(),
  },
  tick: () =>
    set((state) => ({
      sensors: {
        temperature: Math.round((state.sensors.temperature + (Math.random() - 0.5) * 0.3) * 10) / 10,
        humidity: Math.round((state.sensors.humidity + (Math.random() - 0.5) * 0.8) * 10) / 10,
        moisture: Math.round((state.sensors.moisture + (Math.random() - 0.5) * 0.5) * 10) / 10,
        lightStatus: state.sensors.lightStatus,
        wateringStatus: Math.random() > 0.05 ? state.sensors.wateringStatus : !state.sensors.wateringStatus,
        deviceHealth: Math.min(100, Math.max(85, state.sensors.deviceHealth + (Math.random() - 0.5) * 0.2)),
        lastUpdated: new Date().toISOString(),
      },
    })),
}));
