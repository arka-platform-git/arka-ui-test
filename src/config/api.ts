// API Configuration for Arka UI
export const API_CONFIG = {
  // Development
  DEV: {
    BASE_URL: 'http://localhost:8080',
    TIMEOUT: 10000,
  },
  // Staging
  STAGING: {
    BASE_URL: 'http://arka-alb-staging.us-east-1.elb.amazonaws.com',
    TIMEOUT: 15000,
  },
  // Production
  PROD: {
    BASE_URL: 'http://arka-alb-1394942360.us-east-1.elb.amazonaws.com',
    TIMEOUT: 20000,
  },
};

// Get current environment
const getCurrentEnvironment = (): 'DEV' | 'STAGING' | 'PROD' => {
  const hostname = window.location.hostname;
  
  if (hostname === 'localhost' || hostname === '127.0.0.1') {
    return 'DEV';
  } else if (hostname.includes('staging')) {
    return 'STAGING';
  } else {
    return 'PROD';
  }
};

// Export current API configuration
export const getApiConfig = () => {
  const env = getCurrentEnvironment();
  return API_CONFIG[env];
};

// API Endpoints
export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/api/v1/auth/login',
    REGISTER: '/api/v1/auth/register',
    REFRESH: '/api/v1/auth/refresh',
    LOGOUT: '/api/v1/auth/logout',
    ME: '/api/v1/auth/me',
  },
  USER: {
    PROFILE: '/api/v1/customers/profileInfo',
    UPDATE: '/api/v1/customers/update',
  },
  PRODUCTS: {
    LIST: '/api/v1/products/list',
    DETAILS: '/api/v1/products/details',
  },
};

// Default export
export default getApiConfig;
