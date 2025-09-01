export const API_URL = process.env.NEXT_PUBLIC_API_URL;
export const API_ROUTES = {
  AUTH: {
    LOGIN: '/auth/login/',
    SIGNUP: '/auth/signup/',
    VERIFY_EMAIL: '/auth/verify_email/',
    FORGOT_PASSWORD: '/auth/forgot_password/',
    CHANGE_PASSWORD: '/auth/change_password/',
    GOOGLE_AUTH: '/auth/google-oauth/',
    GOOGLE_CALLBACK: '/auth/callback/',
  },

  FINANCE: {
   CARD: '/auth/card/'
 },

  API: {

  },
};

export const COOKIES_LABELS = {
  AUTH_TOKEN: 'authToken',
  REFRESH_TOKEN: 'refreshToken',
  AFFILIATE_TOKEN: 'affiliateToken',
};
