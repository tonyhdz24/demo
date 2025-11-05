import { api } from './axiosConfig';

export const webhooksApi = {
  ping: async () => (await api.get('/webhooks/ping')).data,
};
