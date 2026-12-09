import axios from 'axios';

// Instance Axios dengan base URL dari env
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  headers: {
    'Accept': 'application/json',
  },
});

// Request Interceptor: sisipkan token Bearer otomatis jika ada
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Response Interceptor: tangani error global
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Jika 401 (token expired/invalid) dan bukan dari endpoint login, redirect ke login
    if (error.response?.status === 401 && !error.config.url.includes('/login')) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      if (!window.location.pathname.startsWith('/admin/login')) {
        window.location.href = '/admin/login';
      }
    }
    return Promise.reject(error);
  }
);

export default api;