import { api } from './axiosConfig';
import type { JobUpdate } from '../types/job';

export const jobsApi = {
  getAll: async () => (await api.get('/jobs/')).data,
  getById: async (jobId: string) => (await api.get(`/jobs/${jobId}`)).data,
  create: async (jobData: {
    order_number: string;
    status: string;
    locked: boolean;
    company?: string;
    created_by: string | null;
    assigned_to: string | null;
  }) => (await api.post('/jobs/', jobData)).data,
  update: async (jobId: string, jobData: JobUpdate) =>
    (await api.put(`/jobs/${jobId}`, jobData)).data,
  delete: async (jobId: string) => {
    await api.delete(`/jobs/${jobId}`);
  },
  assign: async (jobId: string, userId: string) =>
    (await api.put(`/jobs/${jobId}/assign/${userId}`)).data,
};
