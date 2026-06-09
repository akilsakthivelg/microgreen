"use client";

import { useQuery } from "@tanstack/react-query";
import { franchiseService } from "@/services/franchise-service";

export function useFranchises() {
  return useQuery({
    queryKey: ["franchises"],
    queryFn: franchiseService.getAll,
  });
}

export function useFranchise(id: string) {
  return useQuery({
    queryKey: ["franchises", id],
    queryFn: () => franchiseService.getById(id),
    enabled: !!id,
  });
}
