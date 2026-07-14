import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import {
  createJobDescription,
  deleteJobDescription,
  getJobDescriptions,
} from "@/services/jobDescription";

export function useJobDescriptions() {
  return useQuery({
    queryKey: ["job-descriptions"],
    queryFn: getJobDescriptions,
  });
}

export function useCreateJobDescription() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createJobDescription,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["job-descriptions"],
      });

      queryClient.invalidateQueries({
        queryKey: ["dashboard"],
      });
    },
  });
}

export function useDeleteJobDescription() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteJobDescription,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["job-descriptions"],
      });

      queryClient.invalidateQueries({
        queryKey: ["dashboard"],
      });
    },
  });
}