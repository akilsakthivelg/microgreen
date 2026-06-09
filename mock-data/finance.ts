import type { Transaction } from "@/types";

export const transactions: Transaction[] = [
  { id: "txn-001", type: "revenue", description: "Weekly subscription batch — Mumbai", amount: 45200, franchiseId: "fr-001", franchiseName: "GreenSprout Mumbai", status: "Paid", date: "2025-05-28" },
  { id: "txn-002", type: "subscription", description: "Premium Greens Plan — Bloom Restaurant", amount: 8500, franchiseId: "fr-002", franchiseName: "UrbanHarvest Bangalore", status: "Paid", date: "2025-05-28" },
  { id: "txn-003", type: "settlement", description: "Franchise profit share — Q2", amount: 125000, franchiseId: "fr-001", franchiseName: "GreenSprout Mumbai", status: "Pending", date: "2025-05-27" },
  { id: "txn-004", type: "expense", description: "IoT sensor batch procurement", amount: 89000, status: "Paid", date: "2025-05-26" },
  { id: "txn-005", type: "revenue", description: "Bulk order — Farm-to-Table Bistro", amount: 28400, franchiseId: "fr-003", franchiseName: "FreshLeaf Delhi", status: "Paid", date: "2025-05-26" },
  { id: "txn-006", type: "expense", description: "Seed inventory restock", amount: 34500, status: "Paid", date: "2025-05-25" },
  { id: "txn-007", type: "subscription", description: "Weekly Fresh — Wellness Cafe", amount: 4200, franchiseId: "fr-admin", franchiseName: "MicroGreen HQ", status: "Paid", date: "2025-05-25" },
  { id: "txn-008", type: "settlement", description: "Pending franchise settlement", amount: 67800, franchiseId: "fr-002", franchiseName: "UrbanHarvest Bangalore", status: "Pending", date: "2025-05-24" },
  { id: "txn-009", type: "revenue", description: "Direct purchase — Organic Mart", amount: 15600, franchiseId: "fr-004", franchiseName: "EcoGrow Pune", status: "Paid", date: "2025-05-24" },
  { id: "txn-010", type: "expense", description: "Packaging materials", amount: 12300, status: "Paid", date: "2025-05-23" },
  { id: "txn-011", type: "revenue", description: "Subscription renewals batch", amount: 98400, franchiseId: "fr-admin", franchiseName: "MicroGreen HQ", status: "Paid", date: "2025-05-22" },
  { id: "txn-012", type: "settlement", description: "Franchise profit share — April", amount: 89000, franchiseId: "fr-003", franchiseName: "FreshLeaf Delhi", status: "Paid", date: "2025-05-21" },
  { id: "txn-013", type: "subscription", description: "Bi-Weekly Mix — Health Hub", amount: 6200, franchiseId: "fr-006", franchiseName: "LeafLab Hyderabad", status: "Pending", date: "2025-05-21" },
  { id: "txn-014", type: "expense", description: "Delivery fleet maintenance", amount: 28000, status: "Paid", date: "2025-05-20" },
  { id: "txn-015", type: "revenue", description: "Corporate catering order", amount: 52000, franchiseId: "fr-001", franchiseName: "GreenSprout Mumbai", status: "Paid", date: "2025-05-19" },
];

export const financeSummary = {
  totalRevenue: 2847500,
  franchiseProfitShare: 892000,
  expenditures: 456800,
  pendingSettlements: 192800,
  activeSubscriptions: 156,
  onlinePayments: 1843200,
};
