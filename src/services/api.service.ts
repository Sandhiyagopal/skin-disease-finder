// services/api.service.ts
import axiosInstance from '@/components/api-call/api-client';
import { AxiosResponse } from 'axios';

// Generic API Service
class ApiService {
  // GET request
  static async get<T>(url: string, params?: any): Promise<T> {
    const response: AxiosResponse<T> = await axiosInstance.get(url, { params });
    return response.data;
  }
  
  // POST request
  static async post<T>(url: string, data?: any): Promise<T> {
    const response: AxiosResponse<T> = await axiosInstance.post(url, data);
    return response.data;
  }
  
  // PUT request
  static async put<T>(url: string, data?: any): Promise<T> {
    const response: AxiosResponse<T> = await axiosInstance.put(url, data);
    return response.data;
  }
  
  // PATCH request
  static async patch<T>(url: string, data?: any): Promise<T> {
    const response: AxiosResponse<T> = await axiosInstance.patch(url, data);
    return response.data;
  }
  
  // DELETE request
  static async delete<T>(url: string): Promise<T> {
    const response: AxiosResponse<T> = await axiosInstance.delete(url);
    return response.data;
  }
  
  // File upload
  static async upload<T>(url: string, file: File, onProgress?: (progress: number) => void): Promise<T> {
    const formData = new FormData();
    formData.append('file', file);
    
    const response: AxiosResponse<T> = await axiosInstance.post(url, formData, {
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
    
    return response.data;
  }
}

export default ApiService;