import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import {
  createAnalysis,
  deleteAnalysis,
  getAnalyses,
} from "@/services/analysis";

export function useAnalyses() {
  return useQuery({
    queryKey: ["analyses"],
    queryFn: getAnalyses,
  });
}

export function useCreateAnalysis() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createAnalysis,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["analyses"],
      });

      queryClient.invalidateQueries({
        queryKey: ["dashboard"],
      });
    },
  });
}

export function useDeleteAnalysis() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteAnalysis,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["analyses"],
      });

      queryClient.invalidateQueries({
        queryKey: ["dashboard"],
      });
    },
  });
}