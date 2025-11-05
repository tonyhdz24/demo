import { api } from './axiosConfig';

export const auditLogsApi = {
  getAll: async () => (await api.get('/audit-logs/')).data,
  getById: async (logId: string) => (await api.get(`/audit-logs/${logId}`)).data,
  getByEntity: async (entityType: string, entityId: string) =>
    (await api.get(`/audit-logs/entity/${entityType}/${entityId}`)).data,
  create: async (logData: {
    action: string;
    entity_type: string;
    entity_id: string;
    user_id?: string;
    changes?: Record<string, unknown>;
  }) => (await api.post('/audit-logs/', logData)).data,
  delete: async (logId: string) => {
    await api.delete(`/audit-logs/${logId}`);
  },
};
