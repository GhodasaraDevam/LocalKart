import { apiClient, unwrapResponse } from './apiClient';

export const profileService = {
  getUserProfile: async (userId) => apiClient.get(`/profile/${userId}`).then(unwrapResponse),

  updateUserProfile: async (userId, data) => {
    const dataToUpdate = { ...data };
    if (!dataToUpdate.password || dataToUpdate.password === '') {
      delete dataToUpdate.password;
    }
    return apiClient.put(`/profile/${userId}`, dataToUpdate).then(unwrapResponse);
  },
};
