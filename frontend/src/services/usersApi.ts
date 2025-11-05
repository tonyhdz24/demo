import { api } from './axiosConfig';

export const usersApi = {
  ping: async () => (await api.get('/users/ping')).data,
  getAll: async () => (await api.get('/users/')).data,
  getById: async (userId: string) => (await api.get(`/users/${userId}`)).data,
  getByEmail: async (email: string) => (await api.get(`/users/email/${email}`)).data,
  create: async (userData: {
    email: string;
    username: string;
    full_name?: string;
    role?: string;
  }) => (await api.post('/users/', userData)).data,
  update: async (userId: string, userData: {
    email: string;
    full_name: string;
    role: 'admin' | 'design' | 'fulfillment' | 'client';
    shopify_customer_id?: string;
  }) =>
    (await api.put(`/users/${userId}`, userData)).data,
  delete: async (userId: string) => {
    await api.delete(`/users/${userId}`);
  },
};
