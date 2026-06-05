import React, { useState } from 'react';
import { Camera, Upload, Loader2, AlertCircle } from 'lucide-react';
import { useAuthStore } from '@/stores/AuthStore';
import { useHistoryStore } from '@/stores/HistoryStore';

const Analyzer: React.FC = () => {
  const [image, setImage] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);
  const { user, token } = useAuthStore();
  const { addToHistory } = useHistoryStore();

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Validate file type
      if (!file.type.startsWith('image/')) {
        setError('Please upload an image file');
        return;
      }
      
      // Validate file size (max 10MB)
      if (file.size > 10 * 1024 * 1024) {
        setError('File size must be less than 10MB');
        return;
      }
      
      setImage(file);
      setError(null);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
      setResult(null);
    }
  };

  const analyzeImage = async () => {
    if (!image) {
      setError('Please select an image first');
      return;
    }

    setAnalyzing(true);
    setError(null);
    
    const formData = new FormData();
    // IMPORTANT: Use 'file' instead of 'image' to match backend
    formData.append('file', image);

    try {
      const response = await fetch('http://localhost:8000/api/analyze', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
        body: formData,
      });

      // Check if response is ok
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.detail || `HTTP ${response.status}`);
      }

      const data = await response.json();
      console.log('Analysis result:', data);
      setResult(data);

      // Save to history
      if (user && data) {
        addToHistory({
          id: Date.now().toString(),
          userId: user?.id,
          imageUrl: preview!,
          diseaseName: data.disease.name,
          diseaseId: data.disease.id,
          confidence: data.confidence,
          symptoms: data.disease.symptoms || [],
          recommendations: data.recommendations?.[0] || 'Consult a doctor',
          treatment: data.treatment || 'No specific treatment information available',
          urgency: data.urgency || 'medium',
          severity: data.severity || 'moderate',
        });
      }

    } catch (error: any) {
      console.error('Analysis failed:', error);
      setError(error.message || 'Failed to analyze image. Please try again.');
    } finally {
      setAnalyzing(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Skin Disease Analyzer</h1>
          <p className="text-gray-600 mb-6">
            Upload a clear image of the affected area for AI analysis
          </p>

          {/* Error Display */}
          {error && (
            <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
              <AlertCircle className="w-5 h-5 inline mr-2" />
              {error}
            </div>
          )}

          {/* Upload Area */}
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
            {!preview ? (
              <label className="cursor-pointer block">
                <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600">Click or drag to upload an image</p>
                <p className="text-sm text-gray-500 mt-1">JPG, PNG, or WEBP (Max 10MB)</p>
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={handleImageUpload}
                  className="hidden"
                />
              </label>
            ) : (
              <div className="space-y-4">
                <img src={preview} alt="Preview" className="max-h-96 mx-auto rounded-lg" />
                <div className="flex space-x-4 justify-center">
                  <label className="cursor-pointer bg-gray-700 px-4 py-2 rounded-lg hover:bg-gray-600 transition">
                    Change Image
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      onChange={handleImageUpload}
                      className="hidden"
                    />
                  </label>
                  <button
                    onClick={analyzeImage}
                    disabled={analyzing}
                    className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50 transition flex items-center gap-2"
                  >
                    {analyzing ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        Analyzing...
                      </>
                    ) : (
                      'Analyze Image'
                    )}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Results */}
          {result && (
            <div className="mt-8 space-y-6">
              <div className="bg-green-50 border border-green-200 rounded-lg p-6">
                <h2 className="text-2xl font-bold text-green-800 mb-2">
                  {result?.disease?.name}
                </h2>
                <div className="flex items-center space-x-2 mb-4 flex-wrap gap-2">
                  <span className="px-3 py-1 bg-green-200 text-green-800 rounded-full text-sm">
                    Confidence: {(result?.confidence * 100).toFixed(1)}%
                  </span>
                  <span className={`px-3 py-1 rounded-full text-sm ${
                    result.urgency === 'high' ? 'bg-red-200 text-red-800' :
                    result.urgency === 'medium' ? 'bg-yellow-200 text-yellow-800' :
                    'bg-blue-200 text-blue-800'
                  }`}>
                    Urgency: {result?.urgency}
                  </span>
                </div>
                <p className="text-gray-700">{result?.disease?.description}</p>
                <p className="text-xs text-gray-500 mt-2 italic">{result?.disclaimer}</p>
              </div>

              {result?.disease?.symptoms && result.disease.symptoms.length > 0 && (
                <div className="bg-white border rounded-lg p-6">
                  <h3 className="text-xl font-semibold mb-3">Symptoms</h3>
                  <ul className="list-disc list-inside space-y-1">
                    {result.disease.symptoms.map((symptom: string, idx: number) => (
                      <li key={idx} className="text-gray-700">{symptom}</li>
                    ))}
                  </ul>
                </div>
              )}

              {result?.recommendations && result.recommendations.length > 0 && (
                <div className="bg-white border rounded-lg p-6">
                  <h3 className="text-xl font-semibold mb-3">Recommendations</h3>
                  <ul className="space-y-2">
                    {result.recommendations.map((rec: string, idx: number) => (
                      <li key={idx} className="flex items-start space-x-2">
                        <span className="text-green-600">•</span>
                        <span className="text-gray-700">{rec}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {result.urgency === 'high' && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-start space-x-3">
                  <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-red-800">Consult a Dermatologist</p>
                    <p className="text-sm text-red-700">
                      This condition requires professional medical attention. Please consult a dermatologist immediately.
                    </p>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Analyzer;