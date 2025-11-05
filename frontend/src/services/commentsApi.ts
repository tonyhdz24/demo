import { api } from './axiosConfig';

export const commentsApi = {
  getAll: async () => (await api.get('/comments/')).data,
  getById: async (commentId: string) => (await api.get(`/comments/${commentId}`)).data,
  getForJob: async (jobId: string) => (await api.get(`/comments/job/${jobId}`)).data,
  create: async (commentData: { job_id: string; user_id: string; content: string }) =>
    (await api.post('/comments/', commentData)).data,
  update: async (commentId: string, commentData: { content: string }) =>
    (await api.put(`/comments/${commentId}`, commentData)).data,
  delete: async (commentId: string) => {
    await api.delete(`/comments/${commentId}`);
  },
};
