import { api } from './axiosConfig';
import type { OrderFileUpdate } from '../types/orderFile';

export const orderFilesApi = {
  getAll: async () => (await api.get('/order-files/')).data,
  getById: async (fileId: string) => (await api.get(`/order-files/${fileId}`)).data,
  getByJob: async (jobId: string) => (await api.get(`/order-files/job/${jobId}`)).data,
  create: async (fileData: {
    job_id: string;
    file_name: string;
    file_path: string;
    file_type?: string;
  }) => (await api.post('/order-files/', fileData)).data,
  update: async (fileId: string, fileData: OrderFileUpdate) =>
    (await api.put(`/order-files/${fileId}`, fileData)).data,
  delete: async (fileId: string) => {
    await api.delete(`/order-files/${fileId}`);
  },
};
