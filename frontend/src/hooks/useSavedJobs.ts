import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import {
  createSavedJob,
  deleteSavedJob,
  getSavedJobs,
} from "@/services/savedJobs";

export function useSavedJobs() {
  return useQuery({
    queryKey: ["saved-jobs"],
    queryFn: getSavedJobs,
  });
}

export function useCreateSavedJob() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createSavedJob,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["saved-jobs"],
      });

      queryClient.invalidateQueries({
        queryKey: ["dashboard"],
      });
    },
  });
}

export function useDeleteSavedJob() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteSavedJob,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["saved-jobs"],
      });

      queryClient.invalidateQueries({
        queryKey: ["dashboard"],
      });
    },
  });
}