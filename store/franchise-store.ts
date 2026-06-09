import { create } from "zustand";
import { franchises as initialFranchises } from "@/mock-data/franchises";
import type { Franchise } from "@/types";

interface FranchiseState {
  franchises: Franchise[];
  searchQuery: string;
  statusFilter: string;
  setSearchQuery: (q: string) => void;
  setStatusFilter: (s: string) => void;
  getFiltered: () => Franchise[];
}

export const useFranchiseStore = create<FranchiseState>((set, get) => ({
  franchises: initialFranchises,
  searchQuery: "",
  statusFilter: "all",
  setSearchQuery: (q) => set({ searchQuery: q }),
  setStatusFilter: (s) => set({ statusFilter: s }),
  getFiltered: () => {
    const { franchises, searchQuery, statusFilter } = get();
    return franchises.filter((f) => {
      const matchesSearch =
        !searchQuery ||
        f.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        f.owner.toLowerCase().includes(searchQuery.toLowerCase()) ||
        f.city.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesStatus = statusFilter === "all" || f.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  },
}));
