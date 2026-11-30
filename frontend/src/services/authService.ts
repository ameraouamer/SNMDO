import { apiRequest } from './api';
import { AuthResponse, User, Service } from '../types/user';

export const authService = {
  login: async (email: string, password: string): Promise<AuthResponse> => {
    return apiRequest<AuthResponse>('/users/login-json', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
  },

  getProfile: async (): Promise<User> => {
    return apiRequest<User>('/users/me');
  },

  getServices: async (): Promise<Service[]> => {
    return apiRequest<Service[]>('/services');
  },

  createService: async (name: string): Promise<Service> => {
    return apiRequest<Service>('/services', {
      method: 'POST',
      body: JSON.stringify({ name, is_active: true }),
    });
  },

  getUsers: async (): Promise<User[]> => {
    return apiRequest<User[]>('/users');
  },

  createUser: async (userData: {
    email: string;
    full_name: string;
    password: string;
    role: string;
    service_id?: number | null;
  }): Promise<User> => {
    return apiRequest<User>('/users/register', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
  },
};
