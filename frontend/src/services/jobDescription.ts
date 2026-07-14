import { api } from "@/services/api";

export type JobDescription = {
  id: number;
  user_id: number;
  company_name: string;
  job_title: string;
  description_text: string;
};

export type CreateJobDescriptionRequest = {
  company_name: string;
  job_title: string;
  description_text: string;
};

export async function getJobDescriptions(): Promise<JobDescription[]> {
  const response = await api.get<JobDescription[]>("/job-descriptions");
  return response.data;
}

export async function createJobDescription(
  data: CreateJobDescriptionRequest
): Promise<JobDescription> {
  const response = await api.post<JobDescription>(
    "/job-descriptions",
    data
  );

  return response.data;
}

export async function deleteJobDescription(
  jobDescriptionId: number
): Promise<JobDescription> {
  const response = await api.delete<JobDescription>(
    `/job-descriptions/${jobDescriptionId}`
  );

  return response.data;
}