import apiClient from './apiClient';

export const rideApiService = {
  async getAdminOverview() {
    return apiClient.get('/admin/overview');
  },

  async getAdminUsers(params = {}) {
    const query = new URLSearchParams();
    if (params.role) query.append('role', params.role);
    if (params.status) query.append('status', params.status);
    if (params.search) query.append('search', params.search);
    const queryString = query.toString();
    const url = queryString ? `/admin/users?${queryString}` : '/admin/users';
    return apiClient.get(url);
  },

  async getAdminRides(limit = 25) {
    return apiClient.get(`/admin/rides?limit=${limit}`);
  },

  async getAdminSettings() {
    return apiClient.get('/admin/settings');
  },

  async updateAdminSettings(settings) {
    return apiClient.put('/admin/settings', settings);
  },

  async getAdminDriverApplications() {
    return apiClient.get('/admin/drivers/applications');
  },

  async verifyDriver(driverId, status) {
    return apiClient.post('/admin/drivers/verify', { driverId, status });
  },

  async getAdminSupportTickets() {
    return apiClient.get('/admin/support');
  },

  async updateAdminSupportTicket(ticketId, payload) {
    return apiClient.patch(`/admin/support/${ticketId}`, payload);
  },
};

export default rideApiService;
