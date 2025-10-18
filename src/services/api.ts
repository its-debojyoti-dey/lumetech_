import axios from 'axios';

const API_BASE_URL = 'http://toptenbazar.in:8000';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle token expiration
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export const authAPI = {
  login: (username: string, otp: string) =>
    api.post('/auth/login', { username, otp }),
  
  getProfile: () =>
    api.get('/auth/me'),
  
  getDeliveryPartners: (page: number = 1, length: number = 1) =>
    api.get(`/auth/get_deliverypatner_list?page=${page}&length=${length}`),
};

export default api;
