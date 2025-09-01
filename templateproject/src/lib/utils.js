import Cookies from 'js-cookie';

// Cookie Manager
export const cookieManager = {
  // Get a cookie
  get: (name) => {
    return Cookies.get(name);
  },

  // Get all cookies
  getAll: () => {
    return Cookies.get();
  },

  // Set a cookie with options
  set: (name, value, options = {}) => {
    Cookies.set(name, value, {
      ...options,
      secure: process.env.NODE_ENV === 'production', // Secure in production
      sameSite: 'Lax', // Protection against CSRF
    });
  },

  // Remove a cookie
  remove: (name, options = {}) => {
    Cookies.remove(name, options);
  },
};

// Function to formatDate
export function formatDate(date) {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(new Date(date));
}

export const formatTime = (seconds) => {
  const mins = Math.floor(seconds / 60);
  const hours = Math.floor(mins / 60);
  if (hours > 0) return `${hours}h ${mins % 60}m`;
  return `${mins}m`;
};