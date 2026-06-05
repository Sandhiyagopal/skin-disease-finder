export interface SkinDisease {
  id: string;
  name: string;
  description: string;
  symptoms: string[];
  causes: string[];
  treatment: string[];
  prevention: string[];
  severity: 'mild' | 'moderate' | 'severe';
  confidence?: number;
  imageUrl?: string;
}

export interface AnalysisResult {
  disease: SkinDisease;
  confidence: number;
  recommendations: string[];
  urgency: 'low' | 'medium' | 'high';
}