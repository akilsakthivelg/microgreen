import type { Lead, LeadStatus } from "@/types";

const statuses: LeadStatus[] = [
  "New",
  "Contacted",
  "Interested",
  "Converted",
  "Closed",
];

const names = [
  "Rajesh Kumar",
  "Sneha Patel",
  "Mohit Agarwal",
  "Kavita Nair",
  "Arun Thomas",
  "Pooja Desai",
  "Kiran Joshi",
  "Neha Gupta",
  "Sanjay Mehta",
  "Divya Rao",
  "Imran Khan",
  "Lakshmi Iyer",
  "Gaurav Singh",
  "Ritu Malhotra",
  "Farhan Ali",
  "Anjali Reddy",
  "Vivek Chopra",
  "Shreya Das",
  "Nitin Shah",
  "Pallavi Kulkarni",
];

const franchises = [
  { id: "fr-001", name: "GreenSprout Mumbai" },
  { id: "fr-002", name: "UrbanHarvest Bangalore" },
  { id: "fr-003", name: "FreshLeaf Delhi" },
  { id: undefined, name: undefined },
];

export const leads: Lead[] = names.map((name, i) => {
  const status = statuses[i % statuses.length];
  const franchise = franchises[i % franchises.length];
  const type = i % 3 === 0 ? "franchise" : i % 3 === 1 ? "customer" : "inquiry";

  return {
    id: `lead-${String(i + 1).padStart(3, "0")}`,
    name,
    email: `${name.toLowerCase().replace(" ", ".")}@email.com`,
    phone: `+91 98${String(10000000 + i * 1234567).slice(0, 8)}`,
    type,
    status,
    franchiseId: franchise.id,
    franchiseName: franchise.name,
    assignedTo: ["Akash Verma", "Priya Sharma", "Rahul Menon"][i % 3],
    source: ["Website", "Referral", "Instagram", "Trade Show", "Cold Call"][i % 5],
    notes: `Follow up regarding ${type} opportunity. Priority ${i % 3 === 0 ? "high" : "medium"}.`,
    createdAt: new Date(Date.now() - i * 86400000 * 2).toISOString(),
    followUpAt: new Date(Date.now() + (i % 7) * 86400000).toISOString(),
    value: 5000 + i * 2500,
  };
});
