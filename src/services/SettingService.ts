import axiosInstance from '@/components/api-call/api-client';
import ApiService from './api.service';

export interface UserSettings {
  notifications_email: boolean;
  notifications_push: boolean;
  notifications_sms: boolean;
  notifications_marketing: boolean;
  privacy_share_data: boolean;
  privacy_anonymous_analytics: boolean;
  appearance_theme: 'light' | 'dark' | 'system';
  appearance_font_size: 'small' | 'medium' | 'large';
  language: string;
  two_factor_enabled: boolean;
}

class SettingsService {
  async getSettings(): Promise<{ settings: UserSettings }> {
    return ApiService.get('/user/settings');
  }
  
  async updateSettings(settings: Partial<UserSettings>): Promise<{ message: string }> {
    return ApiService.put('/user/settings', settings);
  }
  
  async exportData(): Promise<Blob> {
    const response = await axiosInstance.get('/user/export-data', {
      responseType: 'blob',
    });
    return response.data;
  }
  
  async deleteAccount(): Promise<{ message: string }> {
    return ApiService.delete('/user/account');
  }
}

export default new SettingsService();