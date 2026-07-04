import { useQuery } from "@tanstack/react-query";

import { getDashboardSummary } from "@/services/dashboard";

export function useDashboard(userId: number) {
  return useQuery({
    queryKey: ["dashboard", userId],
    queryFn: () => getDashboardSummary(userId),
  });
}