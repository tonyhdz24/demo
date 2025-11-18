import { api } from './axiosConfig';

export const notesApi = {
  // GET /jobs/{job_id}/notes/
  getForJob: async (jobId: string) =>
    (await api.get(`/jobs/${jobId}/notes/`)).data,

  // POST /jobs/{job_id}/notes/
  create: async (jobId: string, text: string, author: string) =>
    (
      await api.post(`/jobs/${jobId}/notes/`, {
        text,
        author,
      })
    ).data,

  // DELETE /jobs/{job_id}/notes/{note_id}
  delete: async (jobId: string, noteId: string) =>
    await api.delete(`/jobs/${jobId}/notes/${noteId}`),
};
