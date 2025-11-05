import axios from 'axios';

// Base url
const API_BASE_URL = 'http://localhost:8000';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// ============================================================================
// AUTH API
// ============================================================================
export const authAPI = {
  ping: async () => {
    const response = await api.get('/auth/ping');
    return response.data;
  },
};

// ============================================================================
// HEALTH API
// ============================================================================
export const healthAPI = {
  check: async () => {
    const response = await api.get('/health/health/check');
    return response.data;
  },
};

// ============================================================================
// USERS API
// ============================================================================
export const usersAPI = {
  // Ping users
  ping: async () => {
    const response = await api.get('/users/ping');
    return response.data;
  },

  // Get all users
  getAll: async () => {
    const response = await api.get('/users/');
    return response.data;
  },

  // Get single user by ID
  getById: async (userId: string) => {
    const response = await api.get(`/users/${userId}`);
    return response.data;
  },

  // Get user by email
  getByEmail: async (email: string) => {
    const response = await api.get(`/users/email/${email}`);
    return response.data;
  },

  // Create user
  create: async (userData: {
    email: string;
    username: string;
    full_name?: string;
    role?: string;
  }) => {
    const response = await api.post('/users/', userData);
    return response.data;
  },

  // Update user
  update: async (userId: string, userData: any) => {
    const response = await api.put(`/users/${userId}`, userData);
    return response.data;
  },

  // Delete user
  delete: async (userId: string) => {
    await api.delete(`/users/${userId}`);
  },
};

// ============================================================================
// JOBS API (Projects)
// ============================================================================
export const jobsAPI = {
  // Get all jobs
  getAll: async () => {
    const response = await api.get('/jobs/');
    return response.data; 
  },

  // Get single job by ID
  getById: async (jobId: string) => {
    const response = await api.get(`/jobs/${jobId}`);
    return response.data;
  },

   // Create job 
  create: async (jobData: {
    order_number: string;
    status: string;
    locked: boolean;
    company?: string;
    created_by: string | null;
    assigned_to: string | null;
  }) => {
    const response = await api.post('/jobs/', jobData);
    return response.data;
  },


  // Update job
  update: async (jobId: string, jobData: any) => {
    const response = await api.put(`/jobs/${jobId}`, jobData);
    return response.data;
  },

  // Delete job
  delete: async (jobId: string) => {
    await api.delete(`/jobs/${jobId}`);
  },

  // Assign job to user
  assign: async (jobId: string, userId: string) => {
    const response = await api.put(`/jobs/${jobId}/assign/${userId}`);
    return response.data;
  },
};

// ============================================================================
// COMMENTS API
// ============================================================================
export const commentsAPI = {
  // Get all comments
  getAll: async () => {
    const response = await api.get('/comments/');
    return response.data;
  },

  // Get single comment by ID
  getById: async (commentId: string) => {
    const response = await api.get(`/comments/${commentId}`);
    return response.data;
  },

  // Get comments for a specific job
  getForJob: async (jobId: string) => {
    const response = await api.get(`/comments/job/${jobId}`);
    return response.data;
  },

  // Create comment
  create: async (commentData: {
    job_id: string;
    user_id: string;
    content: string;
  }) => {
    const response = await api.post('/comments/', commentData);
    return response.data;
  },

  // Update comment
  update: async (commentId: string, commentData: { content: string }) => {
    const response = await api.put(`/comments/${commentId}`, commentData);
    return response.data;
  },

  // Delete comment
  delete: async (commentId: string) => {
    await api.delete(`/comments/${commentId}`);
  },
};

// ============================================================================
// APPROVALS API
// ============================================================================
export const approvalsAPI = {
  // Get all approvals
  getAll: async () => {
    const response = await api.get('/approvals/');
    return response.data;
  },

  // Get single approval by ID
  getById: async (approvalId: string) => {
    const response = await api.get(`/approvals/${approvalId}`);
    return response.data;
  },

  // Create approval
  create: async (approvalData: {
    job_id: string;
    status: string;
    notes?: string;
  }) => {
    const response = await api.post('/approvals/', approvalData);
    return response.data;
  },

  // Update approval
  update: async (approvalId: string, approvalData: any) => {
    const response = await api.put(`/approvals/${approvalId}`, approvalData);
    return response.data;
  },

  // Delete approval
  delete: async (approvalId: string) => {
    await api.delete(`/approvals/${approvalId}`);
  },
};

// ============================================================================
// AUDIT LOGS API
// ============================================================================
export const auditLogsAPI = {
  // Get all audit logs
  getAll: async () => {
    const response = await api.get('/audit-logs/');
    return response.data;
  },

  // Get single audit log by ID
  getById: async (logId: string) => {
    const response = await api.get(`/audit-logs/${logId}`);
    return response.data;
  },

  // Get logs by entity
  getByEntity: async (entityType: string, entityId: string) => {
    const response = await api.get(`/audit-logs/entity/${entityType}/${entityId}`);
    return response.data;
  },

  // Create audit log
  create: async (logData: {
    action: string;
    entity_type: string;
    entity_id: string;
    user_id?: string;
    changes?: any;
  }) => {
    const response = await api.post('/audit-logs/', logData);
    return response.data;
  },

  // Delete audit log
  delete: async (logId: string) => {
    await api.delete(`/audit-logs/${logId}`);
  },
};

// ============================================================================
// ORDER FILES API
// ============================================================================
export const orderFilesAPI = {
  // Get all order files
  getAll: async () => {
    const response = await api.get('/order-files/');
    return response.data;
  },

  // Get single order file by ID
  getById: async (fileId: string) => {
    const response = await api.get(`/order-files/${fileId}`);
    return response.data;
  },

  // Get order files by job
  getByJob: async (jobId: string) => {
    const response = await api.get(`/order-files/job/${jobId}`);
    return response.data;
  },

  // Create order file
  create: async (fileData: {
    job_id: string;
    file_name: string;
    file_path: string;
    file_type?: string;
  }) => {
    const response = await api.post('/order-files/', fileData);
    return response.data;
  },

  // Update order file
  update: async (fileId: string, fileData: any) => {
    const response = await api.put(`/order-files/${fileId}`, fileData);
    return response.data;
  },

  // Delete order file
  delete: async (fileId: string) => {
    await api.delete(`/order-files/${fileId}`);
  },
};

// ============================================================================
// WEBHOOKS API
// ============================================================================
export const webhooksAPI = {
  // Ping webhooks
  ping: async () => {
    const response = await api.get('/webhooks/ping');
    return response.data;
  },
};

export default api;