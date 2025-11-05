import axios from 'axios';

// Use the environment variable or fall back to a safe default
const API_BASE_URL =
  (import.meta.env?.VITE_API_BASE_URL?.trim?.() || 'http://localhost:10481');

console.log('🚀 Using API Base URL:', API_BASE_URL);

export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: { 'Content-Type': 'application/json' },
});

export default api;
