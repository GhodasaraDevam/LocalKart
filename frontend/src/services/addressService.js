import { apiClient, unwrapResponse } from './apiClient';

export const addressService = {
  getAddresses: async () => apiClient.get('/addresses').then(unwrapResponse),
  addAddress: async (payload) => apiClient.post('/address', payload).then(unwrapResponse),
};
