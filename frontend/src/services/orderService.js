import { apiClient, unwrapResponse } from './apiClient';

export const orderService = {
  createOrder: async ({ addressId, paymentMethod, deliveryMethod }) =>
    apiClient.post('/api/orders/create', { addressId, paymentMethod, deliveryMethod }).then(unwrapResponse),

  getUserOrders: async () => apiClient.get('/api/orders/user').then(unwrapResponse),

  getOrderHistory: async () => apiClient.get('/orders/history').then(unwrapResponse),

  getOrderTracking: async (orderId) => apiClient.get(`/orders/${orderId}/tracking`).then(unwrapResponse),

  cancelOrder: async (orderId) => apiClient.put(`/orders/${orderId}/cancel`).then(unwrapResponse),

  getSellerOrders: async () => apiClient.get('/seller/orders').then(unwrapResponse),

  updateSellerOrderStatus: async (orderId, status) =>
    apiClient.put(`/seller/orders/${orderId}/status`, { status }).then(unwrapResponse),

  getSellerOrderHistory: async () => apiClient.get('/seller/orders/history').then(unwrapResponse),

  downloadInvoice: async (orderId) =>
    apiClient.get(`/invoices/${orderId}`, { responseType: 'blob' }).then((response) => response.data),
};
