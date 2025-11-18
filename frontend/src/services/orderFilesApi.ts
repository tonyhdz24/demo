import { api } from './axiosConfig';

export const orderFilesApi = {
  // List all files (metadata only)
  getAll: async () => (await api.get('/order-files/')).data,

  // Get metadata for a single file
  getById: async (fileId: string) =>
    (await api.get(`/order-files/${fileId}`)).data,

  // Get all files associated with a job
  getByJob: async (jobId: string) =>
    (await api.get(`/order-files/job/${jobId}`)).data,

  // Upload a binary file for a job
  upload: async (jobId: string, file: File) => {
    const formData = new FormData();
    formData.append('job_id', jobId);
    formData.append('file', file);

    return (
      await api.post('/order-files/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      })
    ).data;
  },

  // Download raw binary — frontend usually uses <img src="...download">
  getDownloadUrl: (fileId: string) =>
    `${import.meta.env.VITE_API_BASE_URL}/order-files/${fileId}/download`,

  // Delete a file
  delete: async (fileId: string) => {
    await api.delete(`/order-files/${fileId}`);
  },
};
