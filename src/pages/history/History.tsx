import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../stores/AuthStore';
import { 
  History, 
  Calendar, 
  Activity, 
  TrendingUp, 
  Download, 
  Trash2, 
  Eye, 
  Clock,
  AlertCircle,
  CheckCircle,
  XCircle,
  Search,
  Filter,
  ChevronDown,
  FileText,
  Image as ImageIcon,
  Loader2
} from 'lucide-react';
import { AnalysisResult, useHistoryStore } from '@/stores/HistoryStore';

const HistoryPage: React.FC = () => {
  const { history, isLoading, error, fetchHistory, deleteFromHistory, downloadReport, clearHistory } = useHistoryStore();
  const { token } = useAuthStore();
  const navigate = useNavigate();
  
  const [searchTerm, setSearchTerm] = useState('');
  const [filterUrgency, setFilterUrgency] = useState<string>('all');
  const [selectedAnalysis, setSelectedAnalysis] = useState<AnalysisResult | null>(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  useEffect(() => {
    if (token) {
      fetchHistory(token);
    }
  }, [token]);

  // Filter history based on search and filters
  const filteredHistory = history.filter(item => {
    const matchesSearch = item.diseaseName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesUrgency = filterUrgency === 'all' || item.urgency === filterUrgency;
    return matchesSearch && matchesUrgency;
  });

  // Statistics
  const stats = {
    total: history.length,
    avgConfidence: history.reduce((acc, curr) => acc + curr.confidence, 0) / (history.length || 1),
    highUrgency: history.filter(h => h.urgency === 'high').length,
    thisMonth: history.filter(h => new Date(h.createdAt).getMonth() === new Date().getMonth()).length
  };

  const getUrgencyBadge = (urgency: string) => {
    switch (urgency) {
      case 'high':
        return { color: 'bg-red-100 text-red-800', icon: AlertCircle, text: 'High Urgency' };
      case 'medium':
        return { color: 'bg-yellow-100 text-yellow-800', icon: Clock, text: 'Medium Urgency' };
      default:
        return { color: 'bg-green-100 text-green-800', icon: CheckCircle, text: 'Low Urgency' };
    }
  };

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 0.9) return 'text-green-600';
    if (confidence >= 0.7) return 'text-yellow-600';
    return 'text-red-600';
  };

  const handleDelete = async () => {
    if (deleteId && token) {
      await deleteFromHistory(deleteId, token);
      setShowDeleteModal(false);
      setDeleteId(null);
    }
  };

  const handleClearAll = async () => {
    if (window.confirm('Are you sure you want to clear all history? This action cannot be undone.')) {
      await clearHistory(token!);
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-96">
        <Loader2 className="w-8 h-8 text-indigo-600 animate-spin" />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Analysis History</h1>
        <p className="text-gray-600">View and manage all your past skin analyses</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">Total Analyses</p>
              <p className="text-3xl font-bold text-gray-800">{stats.total}</p>
            </div>
            <History className="w-10 h-10 text-indigo-500" />
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">Avg. Confidence</p>
              <p className="text-3xl font-bold text-gray-800">{(stats.avgConfidence * 100).toFixed(1)}%</p>
            </div>
            <TrendingUp className="w-10 h-10 text-green-500" />
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">High Urgency Cases</p>
              <p className="text-3xl font-bold text-red-600">{stats.highUrgency}</p>
            </div>
            <AlertCircle className="w-10 h-10 text-red-500" />
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">This Month</p>
              <p className="text-3xl font-bold text-gray-800">{stats.thisMonth}</p>
            </div>
            <Calendar className="w-10 h-10 text-purple-500" />
          </div>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
        <div className="flex flex-col md:flex-row gap-4 justify-between">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search by disease name..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          
          <div className="flex gap-3">
            <select aria-label="filter-urgency"
              value={filterUrgency}
              onChange={(e) => setFilterUrgency(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
            >
              <option value="all">All Urgency</option>
              <option value="high">High Urgency</option>
              <option value="medium">Medium Urgency</option>
              <option value="low">Low Urgency</option>
            </select>
            
            {history.length > 0 && (
              <button
                onClick={handleClearAll}
                className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition flex items-center gap-2"
              >
                <Trash2 className="w-4 h-4" />
                Clear All
              </button>
            )}
          </div>
        </div>
      </div>

      {/* History List */}
      {filteredHistory.length === 0 ? (
        <div className="bg-white rounded-xl shadow-sm p-12 text-center">
          <History className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-600 mb-2">No Analysis History</h3>
          <p className="text-gray-500 mb-4">You haven't performed any skin analysis yet</p>
          <button
            onClick={() => navigate('/analyze')}
            className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
          >
            Start Your First Analysis
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredHistory.map((analysis) => {
            const urgencyBadge = getUrgencyBadge(analysis.urgency);
            const UrgencyIcon = urgencyBadge.icon;
            
            return (
              <div key={analysis.id} className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition">
                <div className="flex flex-col md:flex-row gap-4">
                  {/* Image Preview */}
                  <div className="md:w-32 h-32 bg-gray-100 rounded-lg overflow-hidden">
                    {analysis.imageUrl ? (
                      <img 
                        src={analysis.imageUrl} 
                        alt={analysis.diseaseName}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <ImageIcon className="w-8 h-8 text-gray-400" />
                      </div>
                    )}
                  </div>

                  {/* Details */}
                  <div className="flex-1">
                    <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                      <div>
                        <h3 className="text-xl font-semibold text-gray-800">
                          {analysis.diseaseName}
                        </h3>
                        <div className="flex items-center gap-2 mt-1">
                          <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs ${urgencyBadge.color}`}>
                            <UrgencyIcon className="w-3 h-3" />
                            {urgencyBadge.text}
                          </span>
                          <span className={`font-semibold text-sm ${getConfidenceColor(analysis.confidence)}`}>
                            {(analysis.confidence * 100).toFixed(1)}% confidence
                          </span>
                        </div>
                      </div>
                      <div className="text-sm text-gray-500 flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {new Date(analysis.createdAt).toLocaleDateString()}
                      </div>
                    </div>

                    <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                      {analysis.recommendations[0]}
                    </p>

                    {/* Symptoms Tags */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {analysis.symptoms.slice(0, 3).map((symptom, idx) => (
                        <span key={idx} className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                          {symptom}
                        </span>
                      ))}
                      {analysis.symptoms.length > 3 && (
                        <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                          +{analysis.symptoms.length - 3} more
                        </span>
                      )}
                    </div>

                    {/* Actions */}
                    <div className="flex flex-wrap gap-3">
                      <button
                        onClick={() => setSelectedAnalysis(analysis)}
                        className="flex items-center gap-1 px-3 py-1 text-indigo-600 hover:bg-indigo-50 rounded-lg transition"
                      >
                        <Eye className="w-4 h-4" />
                        View Details
                      </button>
                      <button
                        onClick={() => downloadReport(analysis.id, token!)}
                        className="flex items-center gap-1 px-3 py-1 text-green-600 hover:bg-green-50 rounded-lg transition"
                      >
                        <Download className="w-4 h-4" />
                        Download Report
                      </button>
                      <button
                        onClick={() => {
                          setDeleteId(analysis.id);
                          setShowDeleteModal(true);
                        }}
                        className="flex items-center gap-1 px-3 py-1 text-red-600 hover:bg-red-50 rounded-lg transition"
                      >
                        <Trash2 className="w-4 h-4" />
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Details Modal */}
      {selectedAnalysis && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b p-4 flex justify-between items-center">
              <h2 className="text-2xl font-bold text-gray-800">Analysis Details</h2>
              <button type="button" aria-label="Close"
                onClick={() => setSelectedAnalysis(null)}
                className="p-1 hover:bg-gray-100 rounded-lg"
              >
                <XCircle className="w-6 h-6" />
              </button>
            </div>
            
            <div className="p-6 space-y-6">
              {/* Image */}
              {selectedAnalysis.imageUrl && (
                <img 
                  src={selectedAnalysis.imageUrl} 
                  alt={selectedAnalysis.diseaseName}
                  className="w-full rounded-lg max-h-96 object-contain bg-gray-100"
                />
              )}

              {/* Disease Info */}
              <div>
                <h3 className="font-semibold text-lg mb-2">Disease Information</h3>
                <p className="text-gray-700">{selectedAnalysis.diseaseName}</p>
                <div className="mt-2 flex gap-2">
                  <span className={`px-2 py-1 rounded-full text-xs ${
                    selectedAnalysis.urgency === 'high' ? 'bg-red-100 text-red-800' :
                    selectedAnalysis.urgency === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-green-100 text-green-800'
                  }`}>
                    Confidence: {(selectedAnalysis.confidence * 100).toFixed(1)}%
                  </span>
                </div>
              </div>

              {/* Symptoms */}
              <div>
                <h3 className="font-semibold text-lg mb-2">Symptoms</h3>
                <ul className="list-disc list-inside space-y-1">
                  {selectedAnalysis.symptoms.map((symptom, idx) => (
                    <li key={idx} className="text-gray-700">{symptom}</li>
                  ))}
                </ul>
              </div>

              {/* Treatment */}
              <div>
                <h3 className="font-semibold text-lg mb-2">Recommended Treatment</h3>
                <ul className="list-disc list-inside space-y-1">
                  {selectedAnalysis.treatment.map((treatment, idx) => (
                    <li key={idx} className="text-gray-700">{treatment}</li>
                  ))}
                </ul>
              </div>

              {/* Recommendations */}
              <div>
                <h3 className="font-semibold text-lg mb-2">Recommendations</h3>
                <ul className="list-disc list-inside space-y-1">
                  {selectedAnalysis.recommendations.map((rec, idx) => (
                    <li key={idx} className="text-gray-700">{rec}</li>
                  ))}
                </ul>
              </div>

              {/* Metadata */}
              <div className="text-sm text-gray-500 border-t pt-4">
                <p>Analysis ID: {selectedAnalysis.id}</p>
                <p>Date: {new Date(selectedAnalysis.createdAt).toLocaleString()}</p>
              </div>
            </div>

            <div className="sticky bottom-0 bg-white border-t p-4 flex justify-end gap-3">
              <button
                onClick={() => setSelectedAnalysis(null)}
                className="px-4 py-2 border rounded-lg hover:bg-gray-50"
              >
                Close
              </button>
              <button
                onClick={() => downloadReport(selectedAnalysis.id, token!)}
                className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 flex items-center gap-2"
              >
                <Download className="w-4 h-4" />
                Download Report
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl max-w-md w-full p-6">
            <h3 className="text-xl font-semibold mb-4">Delete Analysis</h3>
            <p className="text-gray-600 mb-6">
              Are you sure you want to delete this analysis? This action cannot be undone.
            </p>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setShowDeleteModal(false)}
                className="px-4 py-2 border rounded-lg hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default HistoryPage;