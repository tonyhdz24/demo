import axios from "axios";

const API_BASE_URL =
  (import.meta.env?.VITE_API_BASE_URL?.trim?.() || "http://localhost:8000");

export const api = axios.create({
  baseURL: API_BASE_URL,
});

// Axios v1 requires using mutation, not reassignment
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("auth_token");

  // Make sure config.headers exists AND is AxiosHeaders
  if (!config.headers) {
    config.headers = new axios.AxiosHeaders();
  }

  // Add token if exists
  if (token) {
    config.headers.set("Authorization", `Bearer ${token}`);
  }

  // Ensure content type
  if (!config.headers.has("Content-Type")) {
    config.headers.set("Content-Type", "application/json");
  }

  return config;
});

export default api;
