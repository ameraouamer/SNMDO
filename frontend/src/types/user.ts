export type UserRole = 'service' | 'hygienist' | 'director' | 'admin';

export interface Service {
  id: number;
  name: string;
  is_active: boolean;
  created_at: string;
}

export interface User {
  id: number;
  full_name: string;
  email: string;
  role: UserRole;
  service_id?: number | null;
  service?: Service | null;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface AuthResponse {
  access_token: string;
  token_type: string;
  user?: User;
}
