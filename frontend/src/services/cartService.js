import { apiClient, unwrapResponse } from './apiClient';

export const cartService = {
  getCart: async () => apiClient.get('/api/cart').then(unwrapResponse),

  addToCart: async ({ productId, quantity = 1 }) =>
    apiClient.post('/api/cart/add', { productId, quantity }).then(unwrapResponse),

  updateCart: async ({ productId, cartItemId, quantity }) =>
    apiClient.put('/api/cart/update', { productId, cartItemId, quantity }).then(unwrapResponse),

  removeFromCart: async ({ productId }) =>
    apiClient.delete('/api/cart/remove', { data: { productId } }).then(unwrapResponse),
};
