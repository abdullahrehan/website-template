import { API_ROUTES, COOKIES_LABELS } from '@/lib/config';
import { cookieManager } from '@/lib/utils';
import apiClient from '@/lib/apiClient';

export const authApi = {
  login: async (credentials) => {
    const response = await apiClient(false).post(API_ROUTES.AUTH.LOGIN, credentials);
    console.log(response?.data?.data?.token,response, 'response')
    if (response?.data?.data?.token) { cookieManager.set(COOKIES_LABELS.AUTH_TOKEN, response?.data?.data?.token, { expires: 7 })}
    return response.data;
  },

  signup: async (userData) => {
    const response = await apiClient(false).post(API_ROUTES.AUTH.SIGNUP, userData);
    return response.data;
  },

  verify_email: async (token) => {
    const response = await apiClient(false).post(API_ROUTES.AUTH.VERIFY_EMAIL, token);
    return response.data;
  },

  forgot_password: async (body) => {
    const response = await apiClient(false).post(API_ROUTES.AUTH.FORGOT_PASSWORD, body);
    return response.data;
  },
  verify_forgot_token: async (token) => {
    const response = await apiClient(false).get(`${API_ROUTES.AUTH.FORGOT_PASSWORD}?token=${token}`);
    return response.data;
  },
  forgot_new_password: async (body) => {
    const response = await apiClient(false).patch(API_ROUTES.AUTH.FORGOT_PASSWORD, body);
    return response.data;
  },

  logout: () => {
    cookieManager.remove(COOKIES_LABELS.AUTH_TOKEN);
  },
};
