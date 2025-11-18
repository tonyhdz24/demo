import { api } from './axiosConfig';

export type CommentCreatePayload = {
  job_id: string;
  content: string;
};

export type CommentUpdatePayload = {
  content: string;
};

export const commentsApi = {
  getAll: async () =>
    (await api.get('/comments/')).data,

  getById: async (commentId: string) =>
    (await api.get(`/comments/${commentId}`)).data,

  getForJob: async (jobId: string) =>
    (await api.get(`/comments/job/${jobId}`)).data,

  create: async (payload: CommentCreatePayload) =>
    (await api.post('/comments/', payload)).data,

  update: async (commentId: string, payload: CommentUpdatePayload) =>
    (await api.put(`/comments/${commentId}`, payload)).data,

  delete: async (commentId: string) => {
    await api.delete(`/comments/${commentId}`);
  },
};
