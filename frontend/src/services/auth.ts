import { api } from "@/services/api";
import type { LoginRequest, LoginResponse, RegisterRequest, AuthUser } from "@/types/auth";

export async function registerUser(data: RegisterRequest): Promise<AuthUser> {
  const response = await api.post<AuthUser>("/auth/register", data);
  return response.data;
}

export async function loginUser(data: LoginRequest): Promise<LoginResponse> {
  const response = await api.post<LoginResponse>("/auth/login", data);
  return response.data;
}

export async function getCurrentUser(): Promise<AuthUser> {
  const response = await api.get<AuthUser>("/auth/me");
  return response.data;
}