import { franchises, getFranchiseById } from "@/mock-data/franchises";
import type { Franchise } from "@/types";

/** Franchise service — swap mock implementations with API calls later. */
export const franchiseService = {
  getAll: async (): Promise<Franchise[]> => franchises,
  getById: async (id: string): Promise<Franchise | undefined> => getFranchiseById(id),
};
