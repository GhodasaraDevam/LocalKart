import { apiClient, unwrapResponse } from './apiClient';

export const categoryService = {
  getCategories: async () => apiClient.get('/categories').then(unwrapResponse),
};
