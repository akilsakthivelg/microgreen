import { racks, getRackById, getRacksByFranchise } from "@/mock-data/racks";
import type { Rack } from "@/types";

export const rackService = {
  getAll: async (): Promise<Rack[]> => racks,
  getById: async (id: string): Promise<Rack | undefined> => getRackById(id),
  getByFranchise: async (franchiseId: string): Promise<Rack[]> =>
    getRacksByFranchise(franchiseId),
};
