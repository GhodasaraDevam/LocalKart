import { apiClient, unwrapResponse } from './apiClient';

export const authService = {
  login: async (payload) => {
    const data = await apiClient.post('/api/auth/login', payload).then(unwrapResponse);
    return data;
  },

  register: async ({ name, email, password, role = 'BUYER', shopName = '', phone = '' }) => {
    const userType = role.toUpperCase();
    const data = await apiClient
      .post('/api/auth/register', {
        name,
        email,
        password,
        userType,
        phone,
        ...(userType === 'SELLER' ? { shopName } : {}),
      })
      .then(unwrapResponse);
    return data;
  },

  forgotPassword: async ({ email }) => {
    const data = await apiClient
      .post('/forgot-password', { email })
      .then(unwrapResponse);
    return data;
  },

  resetPassword: async ({ token, password }) => {
    const data = await apiClient
      .post(`/reset-password/${token}`, { password })
      .then(unwrapResponse);
    return data;
  },
};
