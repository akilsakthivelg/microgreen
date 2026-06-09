import type { Tray, TrayStage } from "@/types";
import { racks } from "./racks";

const varieties = [
  "Sunflower",
  "Pea Shoots",
  "Radish",
  "Broccoli",
  "Mustard",
  "Amaranth",
  "Wheatgrass",
  "Kale",
];

const stages: TrayStage[] = [
  "Seeding",
  "Germination",
  "Blackout",
  "Light Phase",
  "Harvest Ready",
  "Harvested",
  "Issue",
];

export const trays: Tray[] = racks.flatMap((rack) =>
  Array.from({ length: 12 }, (_, i) => {
    const stage = stages[(i + rack.id.length) % stages.length];
    return {
      id: `${rack.id}-tray-${i + 1}`,
      rackId: rack.id,
      position: i + 1,
      variety: varieties[i % varieties.length],
      stage,
      health: stage === "Issue" ? 45 : 75 + Math.floor(Math.random() * 25),
      expectedHarvest: new Date(
        Date.now() + (3 + (i % 5)) * 86400000
      ).toISOString(),
      sownAt: new Date(Date.now() - (5 + i) * 86400000).toISOString(),
      alerts:
        stage === "Issue"
          ? ["Moisture below threshold"]
          : stage === "Harvest Ready"
            ? ["Harvest window open"]
            : [],
    };
  })
);

export function getTraysByRack(rackId: string): Tray[] {
  return trays.filter((t) => t.rackId === rackId);
}
