import { apiClient, unwrapResponse } from './apiClient';

export const productService = {
  getProducts: async () => apiClient.get('/api/products').then(unwrapResponse),
  getProductById: async (id) => apiClient.get(`/api/products/${id}`).then(unwrapResponse),
};
