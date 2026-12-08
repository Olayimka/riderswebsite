import apiClient from './apiClient';

export const authService = {
  async adminLogin(payload) {
    return apiClient.post('/auth/admin/login', payload);
  },

  async adminRegister(payload) {
    return apiClient.post('/auth/admin/register', payload);
  },

  async forgotPassword(payload) {
    return apiClient.post('/auth/forgot-password', payload);
  },

  async getMe() {
    return apiClient.get('/auth/me');
  },

  async updateProfile(payload) {
    return apiClient.put('/auth/profile', payload);
  },
};

export default authService;
