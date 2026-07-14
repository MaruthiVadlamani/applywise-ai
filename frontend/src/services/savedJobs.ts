import { api } from "@/services/api";

export type SavedJob = {
  id: number;
  user_id: number;
  company_name: string;
  job_title: string;
  job_url: string | null;
  location: string | null;
  notes: string | null;
};

export type CreateSavedJobRequest = {
  company_name: string;
  job_title: string;
  job_url?: string;
  location?: string;
  notes?: string;
};

export async function getSavedJobs(): Promise<SavedJob[]> {
  const response = await api.get<SavedJob[]>("/saved-jobs");
  return response.data;
}

export async function createSavedJob(
  data: CreateSavedJobRequest
): Promise<SavedJob> {
  const response = await api.post<SavedJob>("/saved-jobs", data);
  return response.data;
}

export async function deleteSavedJob(
  savedJobId: number
): Promise<SavedJob> {
  const response = await api.delete<SavedJob>(
    `/saved-jobs/${savedJobId}`
  );

  return response.data;
}