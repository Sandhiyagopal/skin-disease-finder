import { userDetails } from '@/types/AuthType';
import ApiService from './api.service';

export interface LoginData {
  email: string;
  password: string;
}

export interface RegisterData {
  name: string;
  email: string;
  password: string;
}

export interface AuthResponse {
  user: userDetails;
  token: string;
  expires_in: number;
}

class AuthService {
  async login(data: LoginData): Promise<AuthResponse> {
    return ApiService.post<AuthResponse>('/login', data);
  }
  
  async register(data: RegisterData): Promise<AuthResponse> {
    return ApiService.post<AuthResponse>('/register', data);
  }
  
  async logout(): Promise<{ message: string }> {
    return ApiService.post<{ message: string }>('/logout');
  }
  
  async getProfile(): Promise<{ profile: userDetails }> {
    return ApiService.get<{ profile: userDetails }>('/user/profile');
  }
  
  async updateProfile(data: Partial<userDetails>): Promise<{ message: string }> {
    return ApiService.put('/user/profile', data);
  }
  
  async changePassword(currentPassword: string, newPassword: string): Promise<{ message: string }> {
    return ApiService.put('/user/password', { currentPassword, newPassword });
  }
}

export default new AuthService();