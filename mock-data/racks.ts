import type { Rack, RackPhase } from "@/types";
import { franchises } from "./franchises";

const phases: RackPhase[] = [
  "Seeding",
  "Blackout",
  "Light Phase",
  "Harvest Ready",
  "Issue Detected",
];

function createRack(
  id: string,
  franchiseId: string,
  franchiseName: string,
  index: number
): Rack {
  const phase = phases[index % phases.length];
  const progress =
    phase === "Seeding"
      ? 15
      : phase === "Blackout"
        ? 35
        : phase === "Light Phase"
          ? 65
          : phase === "Harvest Ready"
            ? 95
            : 40;

  return {
    id,
    franchiseId,
    franchiseName,
    name: `Rack ${id.split("-")[1]?.toUpperCase() ?? id}`,
    phase,
    trayCount: 12,
    temperature: 20 + Math.random() * 6,
    humidity: 55 + Math.random() * 20,
    moisture: 40 + Math.random() * 30,
    deviceStatus: index % 7 === 0 ? "offline" : index % 11 === 0 ? "degraded" : "online",
    progress,
    alerts:
      phase === "Issue Detected"
        ? ["Temperature spike detected"]
        : phase === "Harvest Ready"
          ? ["Ready for harvest"]
          : [],
    lightStatus: phase !== "Blackout" && phase !== "Seeding",
    wateringStatus: index % 3 !== 0,
    sowingTimestamp: new Date(Date.now() - index * 86400000 * 2).toISOString(),
    blackoutEnd: new Date(Date.now() + index * 86400000).toISOString(),
    harvestEstimate: new Date(Date.now() + (7 - (index % 7)) * 86400000).toISOString(),
    devices: {
      humidifier: true,
      lights: phase === "Light Phase" || phase === "Harvest Ready",
      fans: true,
      watering: index % 3 !== 0,
      exhaust: true,
    },
  };
}

const rackList: Rack[] = [];

const franchiseRacks: Record<string, number> = {
  "fr-admin": 8,
  "fr-001": 6,
  "fr-002": 5,
  "fr-003": 4,
  "fr-004": 3,
  "fr-005": 2,
  "fr-006": 4,
  "fr-008": 3,
};

let rackIndex = 0;
for (const franchise of franchises) {
  const count = franchiseRacks[franchise.id] ?? 0;
  for (let i = 0; i < count; i++) {
    rackIndex++;
    rackList.push(
      createRack(
        `rack-${String(rackIndex).padStart(3, "0")}`,
        franchise.id,
        franchise.name,
        rackIndex
      )
    );
  }
}

export const racks: Rack[] = rackList;

export function getRackById(id: string): Rack | undefined {
  return racks.find((r) => r.id === id);
}

export function getRacksByFranchise(franchiseId: string): Rack[] {
  return racks.filter((r) => r.franchiseId === franchiseId);
}
