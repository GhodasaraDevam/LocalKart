import { apiClient, unwrapResponse } from './apiClient';

export const adminService = {
  getUsers: async () => apiClient.get('/admin/users').then(unwrapResponse),
  getProducts: async () => apiClient.get('/admin/products').then(unwrapResponse),
  getOrders: async () => apiClient.get('/admin/orders').then(unwrapResponse),
  getStats: async () => apiClient.get('/admin/stats').then(unwrapResponse),
  getCategories: async () => apiClient.get('/admin/categories').then(unwrapResponse),

  deleteUser: async (userId) => apiClient.delete(`/admin/users/${userId}`).then(unwrapResponse),
  deleteProduct: async (productId) => apiClient.delete(`/admin/products/${productId}`).then(unwrapResponse),
  updateOrderStatus: async (orderId, status) =>
    apiClient.put(`/admin/orders/${orderId}/status`, { status }).then(unwrapResponse),

  logout: async () => apiClient.post('/logout').then(unwrapResponse),
};
