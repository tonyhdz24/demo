import { api } from './axiosConfig';

export const authApi = {
  ping: async () => (await api.get('/auth/ping')).data,
};
