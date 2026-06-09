import type { InventoryItem } from "@/types";

export const inventory: InventoryItem[] = [
  { id: "inv-001", name: "Sunflower Seeds (Organic)", category: "seeds", sku: "SD-SUN-001", quantity: 45, minStock: 20, unit: "kg", location: "Warehouse A", lastRestocked: "2025-05-20" },
  { id: "inv-002", name: "Pea Shoot Seeds", category: "seeds", sku: "SD-PEA-002", quantity: 32, minStock: 15, unit: "kg", location: "Warehouse A", lastRestocked: "2025-05-18" },
  { id: "inv-003", name: "Radish Seeds", category: "seeds", sku: "SD-RAD-003", quantity: 8, minStock: 10, unit: "kg", location: "Warehouse A", lastRestocked: "2025-05-10" },
  { id: "inv-004", name: "Coco Coir Grow Medium", category: "medium", sku: "MD-COCO-001", quantity: 120, minStock: 50, unit: "blocks", location: "Warehouse B", lastRestocked: "2025-05-22" },
  { id: "inv-005", name: "Hemp Grow Mats", category: "medium", sku: "MD-HEMP-002", quantity: 85, minStock: 40, unit: "sheets", location: "Warehouse B", lastRestocked: "2025-05-15" },
  { id: "inv-006", name: "Standard Grow Trays (10x20)", category: "trays", sku: "TR-STD-001", quantity: 240, minStock: 100, unit: "units", location: "Warehouse C", lastRestocked: "2025-05-25" },
  { id: "inv-007", name: "Deep Grow Trays (10x20)", category: "trays", sku: "TR-DEP-002", quantity: 56, minStock: 80, unit: "units", location: "Warehouse C", lastRestocked: "2025-05-12" },
  { id: "inv-008", name: "Temp/Humidity Sensor v2", category: "devices", sku: "DV-TH-002", quantity: 18, minStock: 10, unit: "units", location: "IoT Storage", lastRestocked: "2025-05-08" },
  { id: "inv-009", name: "Smart Humidifier Controller", category: "devices", sku: "DV-HUM-001", quantity: 6, minStock: 8, unit: "units", location: "IoT Storage", lastRestocked: "2025-05-01" },
  { id: "inv-010", name: "LED Grow Light Panel 48W", category: "devices", sku: "DV-LED-048", quantity: 22, minStock: 15, unit: "units", location: "IoT Storage", lastRestocked: "2025-05-20" },
  { id: "inv-011", name: "Eco Packaging Box (Small)", category: "packaging", sku: "PK-ECO-S", quantity: 500, minStock: 200, unit: "units", location: "Warehouse D", lastRestocked: "2025-05-24" },
  { id: "inv-012", name: "Insulated Delivery Bag", category: "packaging", sku: "PK-INS-001", quantity: 45, minStock: 60, unit: "units", location: "Warehouse D", lastRestocked: "2025-05-14" },
  { id: "inv-013", name: "Broccoli Seeds", category: "seeds", sku: "SD-BRO-004", quantity: 22, minStock: 10, unit: "kg", location: "Warehouse A", lastRestocked: "2025-05-19" },
  { id: "inv-014", name: "Moisture Sensor Probe", category: "devices", sku: "DV-MOIST-01", quantity: 14, minStock: 10, unit: "units", location: "IoT Storage", lastRestocked: "2025-05-17" },
  { id: "inv-015", name: "Branded Sticker Pack", category: "packaging", sku: "PK-STK-001", quantity: 1200, minStock: 500, unit: "units", location: "Warehouse D", lastRestocked: "2025-05-23" },
];
