import { api } from "@/services/api";
import type { DashboardSummary } from "@/types/dashboard";

export async function getDashboardSummary(
  userId: number
): Promise<DashboardSummary> {
  const response = await api.get<DashboardSummary>(
    `/dashboard/user/${userId}`
  );

  return response.data;
}