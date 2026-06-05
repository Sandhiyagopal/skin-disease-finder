import ApiService from './api.service';
import axiosInstance from '@/components/api-call/api-client';

export interface HistoryItem {
  id: string;
  disease_id: string;
  disease_name: string;
  confidence: number;
  urgency: 'low' | 'medium' | 'high';
  image_url?: string;
  recommendations?: string[];
  created_at: string;
}

export interface CreateHistoryRequest {
  id: string;
  userId: string;
  diseaseName: string;
  diseaseId: string;
  confidence: number;
  urgency: 'low' | 'medium' | 'high';
  imageUrl?: string;
  recommendations?: string[];
  symptoms?: string[];
  treatment?: string;
  severity?: 'mild' | 'moderate' | 'severe';
}

class HistoryService {
  async getHistory(): Promise<{ history: HistoryItem[] }> {
    return ApiService.get('/history');
  }

  async addHistory(data: CreateHistoryRequest): Promise<any> {
    return ApiService.post('/history', data);
  }

  async deleteHistoryItem(id: string): Promise<{ message: string }> {
    return ApiService.delete(`/history/${id}`);
  }

  async clearHistory(): Promise<{ message: string }> {
    return ApiService.delete('/history');
  }

  async downloadReport(id: string): Promise<Blob> {
    const response = await axiosInstance.get(
      `/history/${id}/report`,
      {
        responseType: 'blob',
      }
    );

    return response.data;
  }
}

export default new HistoryService();