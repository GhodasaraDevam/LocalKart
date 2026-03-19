import { apiClient, unwrapResponse } from './apiClient';

export const sellerService = {
  getSellerShop: async () => apiClient.get('/seller/shop').then(unwrapResponse),

  createShop: async (shopData) => apiClient.post('/shop', shopData).then(unwrapResponse),

  updateShop: async (shopData) => apiClient.put('/shop', shopData).then(unwrapResponse),

  getCategories: async () => apiClient.get('/categories').then(unwrapResponse),

  addCategory: async (categoryFormData) => apiClient.post('/category', categoryFormData).then(unwrapResponse),

  getSellerProducts: async () => apiClient.get('/seller/products').then(unwrapResponse),

  addProduct: async (productFormData) => apiClient.post('/product', productFormData).then(unwrapResponse),

  updateProduct: async (productId, productFormData) =>
    apiClient.put(`/product/${productId}`, productFormData).then(unwrapResponse),

  deleteProduct: async (productId) => apiClient.delete(`/product/${productId}`).then(unwrapResponse),

  getSellerOrders: async () => apiClient.get('/seller/orders').then(unwrapResponse),

  getSellerOrderHistory: async () => apiClient.get('/seller/orders/history').then(unwrapResponse),
};
