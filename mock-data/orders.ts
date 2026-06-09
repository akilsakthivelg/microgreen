import type { Order, Subscription } from "@/types";
import { franchises } from "./franchises";

const customers = [
  "Aarav Foods Pvt Ltd",
  "Bloom Restaurant",
  "Green Kitchen Co",
  "Farm-to-Table Bistro",
  "Wellness Cafe",
  "Organic Mart",
  "Chef's Table",
  "Health Hub",
];

export const orders: Order[] = Array.from({ length: 40 }, (_, i) => {
  const franchise = franchises[i % (franchises.length - 1) + 1];
  const status = (["Pending", "Processing", "Shipped", "Delivered", "Cancelled"] as const)[
    i % 5
  ];
  const paymentStatus = (["Paid", "Pending", "Failed", "Paid", "Refunded"] as const)[i % 5];
  const type = (["subscription", "direct", "bulk"] as const)[i % 3];

  return {
    id: `ORD-${String(1000 + i).padStart(4, "0")}`,
    customerId: `cust-${i}`,
    customerName: customers[i % customers.length],
    franchiseId: franchise.id,
    franchiseName: franchise.name,
    type,
    status,
    paymentStatus,
    items: [
      { name: "Mixed Microgreens Box", quantity: 2 + (i % 3), price: 450 },
      { name: "Sunflower Shoots", quantity: 1, price: 320 },
    ],
    total: 1200 + i * 150,
    deliveryDate: new Date(Date.now() + (i % 10) * 86400000).toISOString(),
    createdAt: new Date(Date.now() - i * 43200000).toISOString(),
    trackingSteps: [
      { label: "Order Placed", completed: true, timestamp: new Date(Date.now() - i * 43200000).toISOString() },
      { label: "Harvested", completed: status !== "Pending", timestamp: status !== "Pending" ? new Date().toISOString() : undefined },
      { label: "Packed", completed: ["Processing", "Shipped", "Delivered"].includes(status) },
      { label: "Out for Delivery", completed: ["Shipped", "Delivered"].includes(status) },
      { label: "Delivered", completed: status === "Delivered" },
    ],
  };
});

export const subscriptions: Subscription[] = Array.from({ length: 25 }, (_, i) => {
  const franchise = franchises[i % (franchises.length - 1) + 1];
  return {
    id: `SUB-${String(100 + i).padStart(3, "0")}`,
    customerName: customers[i % customers.length],
    franchiseId: franchise.id,
    plan: ["Weekly Fresh", "Bi-Weekly Mix", "Premium Greens"][i % 3],
    frequency: (["weekly", "biweekly", "monthly"] as const)[i % 3],
    status: (["active", "paused", "cancelled"] as const)[i % 5 === 0 ? 2 : i % 7 === 0 ? 1 : 0],
    nextDelivery: new Date(Date.now() + (i % 14) * 86400000).toISOString(),
    amount: 2500 + i * 200,
  };
});
