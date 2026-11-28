import { apiRequest } from './api';
import {
  Declaration,
  DeclarationCreateInput,
  DeclarationHistory,
  DeclarationStatus,
} from '../types/declaration';

export const declarationService = {
  create: async (data: DeclarationCreateInput): Promise<Declaration> => {
    return apiRequest<Declaration>('/declarations/', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  list: async (params?: {
    status?: DeclarationStatus;
    disease_code?: string;
    service_id?: number;
    search?: string;
    skip?: number;
    limit?: number;
  }): Promise<Declaration[]> => {
    const query = new URLSearchParams();
    if (params?.status) query.set('status', params.status);
    if (params?.disease_code) query.set('disease_code', params.disease_code);
    if (params?.service_id) query.set('service_id', params.service_id.toString());
    if (params?.search) query.set('search', params.search);
    if (params?.skip !== undefined) query.set('skip', params.skip.toString());
    if (params?.limit !== undefined) query.set('limit', params.limit.toString());

    const queryString = query.toString() ? `?${query.toString()}` : '';
    return apiRequest<Declaration[]>(`/declarations/${queryString}`);
  },

  getById: async (id: number): Promise<Declaration> => {
    return apiRequest<Declaration>(`/declarations/${id}`);
  },

  update: async (
    id: number,
    data: Partial<DeclarationCreateInput>
  ): Promise<Declaration> => {
    return apiRequest<Declaration>(`/declarations/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  },

  submit: async (id: number): Promise<Declaration> => {
    return apiRequest<Declaration>(`/declarations/${id}/submit`, {
      method: 'POST',
    });
  },

  delete: async (id: number): Promise<void> => {
    return apiRequest<void>(`/declarations/${id}`, {
      method: 'DELETE',
    });
  },

  getHistory: async (id: number): Promise<DeclarationHistory[]> => {
    return apiRequest<DeclarationHistory[]>(`/declarations/${id}/history`);
  },
};
