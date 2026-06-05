import axiosInstance from '@/components/api-call/api-client';
import ApiService from './api.service';

export interface Disease {
  id: string;
  name: string;
  scientificName: string;
  category: string;
  description: string;
  symptoms: string[];
  causes: string[];
  riskFactors: string[];
  treatment: string[];
  prevention: string[];
  whenToSeeDoctor: string[];
  severity: 'mild' | 'moderate' | 'severe';
  contagious: boolean;
  prevalence: string;
  commonAgeGroups: string[];
}

export interface AnalysisResult {
  disease: Disease;
  predicted_class: string;
  confidence: number;
  urgency: 'low' | 'medium' | 'high';
  recommendations: string[];
  timestamp: string;
  disclaimer: string;
}

class DiseaseService {
  async getAllDiseases(): Promise<{ diseases: Disease[] }> {
    return ApiService.get('/diseases');
  }
  
  async getDiseaseById(id: string): Promise<{ disease: Disease }> {
    return ApiService.get(`/diseases/${id}`);
  }
  
  async analyzeSkinImage(file: File, onProgress?: (progress: number) => void): Promise<AnalysisResult> {
    const formData = new FormData();
    formData.append('file', file);
    
    return ApiService.upload('/analyze', file, onProgress);
  }
  
  async getHistory(): Promise<{ history: any[] }> {
    return ApiService.get('/history');
  }
  
  async deleteHistoryItem(id: string): Promise<{ message: string }> {
    return ApiService.delete(`/history/${id}`);
  }
  
  async clearHistory(): Promise<{ message: string }> {
    return ApiService.delete('/history');
  }
  
  async downloadReport(id: string): Promise<Blob> {
    const response = await axiosInstance.get(`/history/${id}/report`, {
      responseType: 'blob',
    });
    return response.data;
  }
}

export default new DiseaseService();