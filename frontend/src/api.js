import axios from 'axios';

const API_BASE = '/api/v1';

const api = axios.create({
  baseURL: API_BASE,
});

// Attach JWT token to every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('checkit_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth
export const registerUser = (data) => api.post('/auth/register', data);
export const loginUser = (data) =>
  api.post('/auth/login', new URLSearchParams(data), {
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
  });

// User
export const getMe = () => api.get('/users/me');

// Detection
export const uploadMedia = (file, onProgress) => {
  const formData = new FormData();
  formData.append('file', file);
  return api.post('/detect/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
    onUploadProgress: onProgress,
  });
};

export const listJobs = () => api.get('/detect/jobs');
export const getJob = (jobId) => api.get(`/detect/jobs/${jobId}`);

// Reports
export const downloadReport = async (jobId) => {
  const response = await api.get(`/reports/${jobId}/pdf`, {
    responseType: 'blob',
  });
  const url = window.URL.createObjectURL(new Blob([response.data]));
  const link = document.createElement('a');
  link.href = url;
  link.download = `checkit_report_${jobId.slice(0, 8)}.pdf`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.URL.revokeObjectURL(url);
};

// Chatbot
export const sendChatMessage = (data) => api.post('/chatbot/message', data);
export const getChatHistory = (jobId) => api.get(`/chatbot/conversations/${jobId}`);

// Health
export const healthCheck = () => axios.get('http://localhost:8000/health');

export default api;
