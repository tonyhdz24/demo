import { api } from './axiosConfig';

export const approvalsApi = {
  getAll: async () => (await api.get('/approvals/')).data,
  getById: async (approvalId: string) => (await api.get(`/approvals/${approvalId}`)).data,
  create: async (approvalData: { job_id: string; status: string; notes?: string }) =>
    (await api.post('/approvals/', approvalData)).data,
  update: async (approvalId: string, approvalData: any) =>
    (await api.put(`/approvals/${approvalId}`, approvalData)).data,
  delete: async (approvalId: string) => {
    await api.delete(`/approvals/${approvalId}`);
  },
};
