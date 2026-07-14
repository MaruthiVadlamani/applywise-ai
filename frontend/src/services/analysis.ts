import { api } from "@/services/api";

export type Analysis = {
  id: number;
  user_id: number;
  resume_id: number;
  job_description_id: number;
  match_score: number;
  ats_score: number;
  missing_skills: string;
  strengths: string;
  weaknesses: string;
  learning_roadmap: string;
  interview_questions: string;
  cover_letter: string;
};

export type CreateAnalysisRequest = {
  resume_id: number;
  job_description_id: number;
};

export async function getAnalyses(): Promise<Analysis[]> {
  const response = await api.get<Analysis[]>("/analyses");
  return response.data;
}

export async function createAnalysis(
  data: CreateAnalysisRequest
): Promise<Analysis> {
  const response = await api.post<Analysis>("/analyses", data);
  return response.data;
}

export async function deleteAnalysis(
  analysisId: number
): Promise<Analysis> {
  const response = await api.delete<Analysis>(
    `/analyses/${analysisId}`
  );

  return response.data;
}