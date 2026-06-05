import React, { useEffect, useState } from 'react';
import { User, History, Camera, Activity, Calendar, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuthStore } from '@/stores/AuthStore';
import { useHistoryStore } from '@/stores/HistoryStore';

interface AnalysisHistory {
  id: string;
  userId: string;
  imageUrl: string;
  diseaseName: string;
  confidence: number;
  recommendation: string;
  createdAt: Date;
}

const Dashboard: React.FC = () => {
  const { user } = useAuthStore();
  // const { getUserHistory } = useHistoryStore();
  const [history, setHistory] = useState<AnalysisHistory[]>([]);

  useEffect(() => {
    if (user) {
      // setHistory(getUserHistory(user.userId));
    }
  }, [user]);

  const stats = {
    totalAnalyses: history.length,
    avgConfidence: history.reduce((acc, curr) => acc + curr.confidence, 0) / (history.length || 1),
    lastAnalysis: history[0]?.createdAt || new Date(),
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-linear-to-r from-indigo-600 to-purple-600 text-white p-6">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="text-indigo-100 mt-2">Welcome back, {user?.userName}</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-6">
        {/* User Details Card */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
          <div className="flex items-center space-x-4">
            <div className="bg-indigo-100 p-3 rounded-full">
              <User className="w-8 h-8 text-indigo-600" />
            </div>
            <div className="flex-1">
              <h2 className="text-xl font-semibold">{user?.userName}</h2>
              <p className="text-gray-600">{user?.email}</p>
              <div className="flex items-center space-x-4 mt-2 text-sm text-gray-500">
                <span className="flex items-center">
                  <Calendar className="w-4 h-4 mr-1" />
                  Member since {new Date().toLocaleDateString()}
                </span>
                <span className="flex items-center">
                  <Activity className="w-4 h-4 mr-1" />
                  {history.length} analyses completed
                </span>
              </div>
            </div>
            <Link
              to="/analyze"
              className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition"
            >
              New Analysis
            </Link>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm">Total Analyses</p>
                <p className="text-3xl font-bold">{stats.totalAnalyses}</p>
              </div>
              <History className="w-10 h-10 text-indigo-500" />
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm">Avg. Confidence</p>
                <p className="text-3xl font-bold">{(stats.avgConfidence * 100).toFixed(1)}%</p>
              </div>
              <TrendingUp className="w-10 h-10 text-green-500" />
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm">Last Analysis</p>
                <p className="text-sm font-medium">
                  {new Date(stats.lastAnalysis).toLocaleDateString()}
                </p>
              </div>
              <Camera className="w-10 h-10 text-purple-500" />
            </div>
          </div>
        </div>

        {/* History Section */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold">Analysis History</h2>
            <History className="w-5 h-5 text-gray-500" />
          </div>

          {history.length === 0 ? (
            <div className="text-center py-12">
              <Camera className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500">No analyses yet</p>
              <Link
                to="/analyze"
                className="inline-block mt-4 text-indigo-600 hover:underline"
              >
                Start your first analysis →
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {history.map((item) => (
                <div key={item.id} className="border rounded-lg p-4 hover:shadow-md transition">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg">{item.diseaseName}</h3>
                      <p className="text-sm text-gray-500">
                        {new Date(item.createdAt).toLocaleString()}
                      </p>
                      <div className="mt-2">
                        <span className="inline-block px-2 py-1 bg-green-100 text-green-700 rounded text-xs">
                          Confidence: {(item.confidence * 100).toFixed(1)}%
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 mt-2">{item.recommendation}</p>
                    </div>
                    <Link
                      to={`/results/${item.id}`}
                      className="text-indigo-600 hover:underline text-sm"
                    >
                      View Details →
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;