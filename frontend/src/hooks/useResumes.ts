import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import {
  deleteResume,
  getResumes,
  uploadResume,
} from "@/services/resume";

export function useResumes() {
  return useQuery({
    queryKey: ["resumes"],
    queryFn: getResumes,
  });
}

export function useUploadResume() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: uploadResume,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["resumes"],
      });

      queryClient.invalidateQueries({
        queryKey: ["dashboard"],
      });
    },
  });
}

export function useDeleteResume() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteResume,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["resumes"],
      });

      queryClient.invalidateQueries({
        queryKey: ["dashboard"],
      });
    },
  });
}