export type AuthUser = {
  id: number;
  full_name: string;
  email: string;
};

export type RegisterRequest = {
  full_name: string;
  email: string;
  password: string;
};

export type LoginRequest = {
  email: string;
  password: string;
};

export type LoginResponse = {
  access_token: string;
  token_type: string;
  user: AuthUser;
};