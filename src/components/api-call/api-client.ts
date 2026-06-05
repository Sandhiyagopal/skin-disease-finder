// services/axios.config.ts
import { useAuthStore } from '@/stores/AuthStore';
import axios, { AxiosInstance, AxiosRequestConfig, AxiosResponse, AxiosError } from 'axios';

// API base URL
const API_BASE_URL = (import.meta as any).env.VITE_API_URL || 'http://localhost:8000/api';

// Create axios instance
const axiosInstance: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
});

// Request interceptor
axiosInstance.interceptors.request.use(
  (config) => {
    // Get token from store
    const token = useAuthStore.getState().token;
    
    // If token exists, add to headers
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    
    // Log request in development
    if ((import.meta as any).env.DEV) {
      console.log(`🚀 API Request: ${config.method?.toUpperCase()} ${config.url}`, config.data);
    }
    
    return config;
  },
  (error: AxiosError) => {
    console.error('❌ Request Error:', error);
    return Promise.reject(error);
  }
);

// Response interceptor
axiosInstance.interceptors.response.use(
  (response: AxiosResponse) => {
    // Log response in development
    if ((import.meta as any).env.DEV) {
      console.log(`✅ API Response: ${response.config.url}`, response.data);
    }
    return response;
  },
  async (error: AxiosError) => {
    const originalRequest = error.config as any;
    
    // Handle 401 Unauthorized errors
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      
      // Check if we have a token
      const token = useAuthStore.getState().token;
      
      if (token) {
        try {
          // Try to refresh token (implement if you have refresh token endpoint)
          // const refreshToken = useAuthStore.getState().refreshToken;
          // const response = await axios.post(`${API_BASE_URL}/refresh-token`, { refreshToken });
          // useAuthStore.getState().setToken(response.data.token);
          // originalRequest.headers.Authorization = `Bearer ${response.data.token}`;
          // return axiosInstance(originalRequest);
          
          // If no refresh token, logout
          useAuthStore.getState().logout();
          window.location.href = '/login';
        } catch (refreshError) {
          useAuthStore.getState().logout();
          window.location.href = '/login';
          return Promise.reject(refreshError);
        }
      } else {
        // No token, redirect to login
        window.location.href = '/login';
      }
    }
    
    // Handle other errors
    let errorMessage = 'An error occurred';
    
    if (error.response) {
      // Server responded with error status
      switch (error.response.status) {
        case 400:
          errorMessage = (error.response.data as any)?.detail || 'Bad request';
          break;
        case 403:
          errorMessage = 'You don\'t have permission to access this resource';
          break;
        case 404:
          errorMessage = 'Resource not found';
          break;
        case 500:
          errorMessage = 'Internal server error';
          break;
        default:
          errorMessage = (error.response.data as any)?.detail || error.message;
      }
    } else if (error.request) {
      // Request made but no response
      errorMessage = 'Unable to connect to server. Please check your internet connection.';
    } else {
      // Something else happened
      errorMessage = error.message;
    }
    
    console.error('❌ API Error:', errorMessage);
    
    // Create custom error object
    const customError: any = new Error(errorMessage);
    customError.status = error.response?.status;
    customError.originalError = error;
    
    return Promise.reject(customError);
  }
);

// Utility function for handling file uploads
export const uploadFile = async (url: string, file: File, onProgress?: (progress: number) => void) => {
  const formData = new FormData();
  formData.append('file', file);
  
  return axiosInstance.post(url, formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
    onUploadProgress: (progressEvent) => {
      if (onProgress && progressEvent.total) {
        const progress = (progressEvent.loaded / progressEvent.total) * 100;
        onProgress(progress);
      }
    },
  });
};

export default axiosInstance;