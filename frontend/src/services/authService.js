import api from './api';

const authService = {
  login: async (credentials) => {
    const response = await api.post('/auth/login', credentials);
    return response.data; // Returns AuthResponse (token & user info)
  },

  register: async (userData) => {
    const response = await api.post('/auth/register', userData);
    return response.data; // Returns AuthResponse
  },

  forgotPassword: async (emailData) => {
    const response = await api.post('/auth/forgot-password', emailData);
    return response.data;
  },

  resetPassword: async (resetData) => {
    const response = await api.post('/auth/reset-password', resetData);
    return response.data;
  },

  getCurrentUser: async () => {
    const response = await api.get('/auth/me');
    return response.data; // Returns UserResponse
  }
};

export default authService;
