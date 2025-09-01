import { API_URL, COOKIES_LABELS } from '@/lib/config';
import { cookieManager } from '@/lib/utils';
import axios from 'axios';

const BASE_URL = API_URL;

/**
 * Returns an Axios instance configured for optional authentication.
 *
 * @param {boolean} requiresAuth - Indicates if the request needs an auth token.
 * @param {boolean} affiliateApi - Indicates if this is an affiliate API request.
 * @param {boolean} isFormData - Indicates if the request contains FormData (for file uploads).
 * @returns {AxiosInstance} - Configured Axios instance.
 */
export default function apiClient(requiresAuth = false, isFormData = false) {
  // Basic Axios config
  const config = {
    baseURL: BASE_URL,
    headers: {
      // Don't set Content-Type for FormData, let Axios do it automatically
      ...(!isFormData && { 'Content-Type': 'application/json' }),
    },
  };

  // If the request requires auth, attach the token from cookies
  if (requiresAuth) {
    let token = cookieManager.get(COOKIES_LABELS.AUTH_TOKEN);
    if (token) {
      config.headers.Authorization = `Token ${token}`;
    }
  }

  // Create and return a new Axios instance
  return axios.create(config);
}
