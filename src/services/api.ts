import axios, { AxiosInstance, AxiosResponse, AxiosError } from 'axios';
import { getApiConfig, API_ENDPOINTS } from '../config/api';

// Create axios instance
const createApiInstance = (): AxiosInstance => {
  const config = getApiConfig();
  
  const instance = axios.create({
    baseURL: config.BASE_URL,
    timeout: config.TIMEOUT,
    headers: {
      'Content-Type': 'application/json',
    },
  });

  // Request interceptor
  instance.interceptors.request.use(
    (config) => {
      const token = localStorage.getItem('token');
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    },
    (error) => {
      return Promise.reject(error);
    }
  );

  // Response interceptor
  instance.interceptors.response.use(
    (response: AxiosResponse) => {
      return response;
    },
    async (error: AxiosError) => {
      if (error.response?.status === 401) {
        // Token expired or invalid
        localStorage.removeItem('token');
        localStorage.removeItem('userEmail');
        window.location.href = '/login';
      }
      return Promise.reject(error);
    }
  );

  return instance;
};

// API instance
const api = createApiInstance();

// API response types
export interface ApiResponse<T = any> {
  success: boolean;
  message: string;
  data?: T;
  error?: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  token: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
  phoneNumber: string;
  name: string;
}

export interface RegisterResponse {
  message: string;
}

export interface UserProfile {
  email: string;
  phoneNumber: string;
  joinedDate: string;
}

// Auth API methods
export const authApi = {
  login: async (credentials: LoginRequest): Promise<LoginResponse> => {
    const response = await api.post<LoginResponse>(API_ENDPOINTS.AUTH.LOGIN, credentials);
    return response.data;
  },

  register: async (userData: RegisterRequest): Promise<RegisterResponse> => {
    const response = await api.post<RegisterResponse>(API_ENDPOINTS.AUTH.REGISTER, userData);
    return response.data;
  },

  logout: async (): Promise<void> => {
    await api.post(API_ENDPOINTS.AUTH.LOGOUT);
    localStorage.removeItem('token');
    localStorage.removeItem('userEmail');
  },

  refreshToken: async (): Promise<LoginResponse> => {
    const response = await api.post<LoginResponse>(API_ENDPOINTS.AUTH.REFRESH);
    return response.data;
  },

  getCurrentUser: async (): Promise<UserProfile> => {
    const response = await api.get<UserProfile>(API_ENDPOINTS.USER.PROFILE);
    return response.data;
  },
};

// User API methods
export const userApi = {
  getProfile: async (): Promise<UserProfile> => {
    const response = await api.get<UserProfile>(API_ENDPOINTS.USER.PROFILE);
    return response.data;
  },

  updateProfile: async (profileData: Partial<UserProfile>): Promise<UserProfile> => {
    const response = await api.put<UserProfile>(API_ENDPOINTS.USER.UPDATE, profileData);
    return response.data;
  },
};

// Products API methods
export const productsApi = {
  getProducts: async (): Promise<any[]> => {
    const response = await api.get<any[]>(API_ENDPOINTS.PRODUCTS.LIST);
    return response.data;
  },

  getProductDetails: async (productId: string): Promise<any> => {
    const response = await api.get<any>(`${API_ENDPOINTS.PRODUCTS.DETAILS}/${productId}`);
    return response.data;
  },
};

export default api;
