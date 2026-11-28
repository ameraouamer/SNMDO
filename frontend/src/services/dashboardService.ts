import { apiRequest } from './api';
import {
  ServiceDashboardStats,
  HygienistDashboardStats,
  DirectorDashboardStats,
  AdminDashboardStats,
} from '../types/dashboard';

export const dashboardService = {
  getServiceStats: async (serviceId?: number): Promise<ServiceDashboardStats> => {
    const url = serviceId ? `/dashboard/service?service_id=${serviceId}` : '/dashboard/service';
    return apiRequest<ServiceDashboardStats>(url);
  },

  getHygienistStats: async (): Promise<HygienistDashboardStats> => {
    return apiRequest<HygienistDashboardStats>('/dashboard/hygienist');
  },

  getDirectorStats: async (): Promise<DirectorDashboardStats> => {
    return apiRequest<DirectorDashboardStats>('/dashboard/director');
  },

  getAdminStats: async (): Promise<AdminDashboardStats> => {
    return apiRequest<AdminDashboardStats>('/dashboard/admin');
  },
};
