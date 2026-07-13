import { api } from "@/services/api";

export type Resume = {
  id: number;
  user_id: number;
  filename: string;
  extracted_text?: string | null;
  created_at?: string;
};

export async function getResumes(): Promise<Resume[]> {
  const response = await api.get<Resume[]>("/resumes");
  return response.data;
}

export async function uploadResume(file: File): Promise<Resume> {
  const formData = new FormData();
  formData.append("file", file);

  const response = await api.post<Resume>("/resumes/upload", formData);

  return response.data;
}

export async function deleteResume(resumeId: number): Promise<Resume> {
  const response = await api.delete<Resume>(`/resumes/${resumeId}`);
  return response.data;
}