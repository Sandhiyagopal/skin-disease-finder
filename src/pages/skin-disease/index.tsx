import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { 
  Search, 
  Filter, 
  X, 
  ChevronRight, 
  AlertCircle, 
  CheckCircle, 
  Activity,
  BookOpen,
  User,
  Calendar,
  TrendingUp,
  Shield,
  Droplets,
  Thermometer,
  Microscope,
  Pill,
  Heart,
  Users,
  Clock,
  MapPin,
  FileText,
  Share2,
  Bookmark,
  ChevronLeft,
  Grid,
  List,
  Zap
} from 'lucide-react';
import { skinDiseases, diseaseCategories, severityLevels, Disease } from '../../data/diseases';

const SkinDiseases: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedSeverity, setSelectedSeverity] = useState('All');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showFilters, setShowFilters] = useState(false);
  const [bookmarked, setBookmarked] = useState<string[]>([]);

  // Load bookmarks from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('bookmarkedDiseases');
    if (saved) {
      setBookmarked(JSON.parse(saved));
    }
  }, []);

  // Save bookmarks
  const toggleBookmark = (diseaseId: string) => {
    const newBookmarks = bookmarked.includes(diseaseId)
      ? bookmarked.filter(id => id !== diseaseId)
      : [...bookmarked, diseaseId];
    setBookmarked(newBookmarks);
    localStorage.setItem('bookmarkedDiseases', JSON.stringify(newBookmarks));
  };

  // Filter diseases
  const filteredDiseases = skinDiseases.filter(disease => {
    const matchesSearch = disease.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          disease.scientificName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          disease.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || disease.category === selectedCategory;
    const matchesSeverity = selectedSeverity === 'All' || disease.severity === selectedSeverity;
    return matchesSearch && matchesCategory && matchesSeverity;
  });

  // If viewing specific disease
  if (id) {
    const disease = skinDiseases.find(d => d.id === id);
    if (!disease) {
      return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Disease Not Found</h2>
            <p className="text-gray-600 mb-4">The skin condition you're looking for doesn't exist.</p>
            <Link to="/skin-diseases" className="text-indigo-600 hover:underline">
              Back to Disease Dictionary
            </Link>
          </div>
        </div>
      );
    }

    return <DiseaseDetailPage disease={disease} onBack={() => navigate('/skin-diseases')} />;
  }

  return (
    <div className="min-h-screen min-w-screen bg-linear-to-br from-blue-50 via-white to-indigo-50">
      {/* Hero Section */}
      <div className="bg-linear-to-r from-indigo-600 to-purple-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Skin Disease Dictionary</h1>
          <p className="text-xl text-indigo-100 mb-6">
            Comprehensive guide to 58+ skin conditions • Evidence-based information
          </p>
          <div className="flex flex-wrap gap-4 text-sm">
            <div className="flex items-center gap-1">
              <BookOpen className="w-4 h-4" />
              <span>58+ Conditions</span>
            </div>
            <div className="flex items-center gap-1">
              <CheckCircle className="w-4 h-4" />
              <span>Medically Reviewed</span>
            </div>
            <div className="flex items-center gap-1">
              <TrendingUp className="w-4 h-4" />
              <span>Regularly Updated</span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Search and Filters Bar */}
        <div className="bg-white rounded-xl shadow-sm p-4 mb-6 sticky top-16 z-10">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search by disease name, symptoms, or description..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            {/* View Toggle */}
            <div className="flex gap-2">
              <button aria-label="Grid view"
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded-lg transition ${
                  viewMode === 'grid' ? 'bg-indigo-100 text-indigo-600' : 'text-gray-400 hover:text-gray-600'
                }`}
              >
                <Grid className="w-5 h-5" />
              </button>
              <button aria-label="List view"
                onClick={() => setViewMode('list')}
                className={`p-2 rounded-lg transition ${
                  viewMode === 'list' ? 'bg-indigo-100 text-indigo-600' : 'text-gray-400 hover:text-gray-600'
                }`}
              >
                <List className="w-5 h-5" />
              </button> 
              <button aria-label="Toggle filters"
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
              >
                <Filter className="w-4 h-4" />
                Filters
              </button>
            </div>
          </div>

          {/* Expandable Filters */}
          {showFilters && (
            <div className="mt-4 pt-4 border-t">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="category-select" className="block text-sm font-medium text-gray-700 mb-2">Category</label>
                  <select id="category-select"
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                  >
                    {diseaseCategories.map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor='severity-select' className="block text-sm font-medium text-gray-700 mb-2">Severity</label>
                  <select id="severity-select"
                    value={selectedSeverity}
                    onChange={(e) => setSelectedSeverity(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                  >
                    {severityLevels.map(sev => (
                      <option key={sev} value={sev}>{sev.charAt(0).toUpperCase() + sev.slice(1)}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="mt-4 flex justify-end">
                <button
                  onClick={() => {
                    setSelectedCategory('All');
                    setSelectedSeverity('All');
                    setSearchTerm('');
                  }}
                  className="text-sm text-indigo-600 hover:underline"
                >
                  Clear all filters
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Results Count */}
        <div className="mb-4 flex justify-between items-center">
          <p className="text-gray-600">
            Found <span className="font-semibold">{filteredDiseases.length}</span> skin conditions
          </p>
          {bookmarked.length > 0 && (
            <button
              onClick={() => setBookmarked([])}
              className="text-sm text-red-600 hover:underline"
            >
              Clear bookmarks ({bookmarked.length})
            </button>
          )}
        </div>

        {/* Disease Grid/List View */}
        {filteredDiseases.length === 0 ? (
          <div className="bg-white rounded-xl shadow-sm p-12 text-center">
            <Search className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-600 mb-2">No diseases found</h3>
            <p className="text-gray-500">Try adjusting your search or filters</p>
          </div>
        ) : viewMode === 'grid' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredDiseases.map((disease) => (
              <DiseaseCard 
                key={disease.id} 
                disease={disease} 
                isBookmarked={bookmarked.includes(disease.id)}
                onBookmark={() => toggleBookmark(disease.id)}
              />
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            {filteredDiseases.map((disease) => (
              <DiseaseListItem 
                key={disease.id} 
                disease={disease}
                isBookmarked={bookmarked.includes(disease.id)}
                onBookmark={() => toggleBookmark(disease.id)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

// Disease Card Component (Grid View)
const DiseaseCard: React.FC<{ disease: Disease; isBookmarked: boolean; onBookmark: () => void }> = ({ 
  disease, 
  isBookmarked, 
  onBookmark 
}) => {
  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'severe': return 'bg-red-100 text-red-800';
      case 'moderate': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-green-100 text-green-800';
    }
  };

  const getContagiousIcon = (contagious: boolean) => {
    return contagious ? '🦠 Contagious' : '✓ Not contagious';
  };

  return (
    <Link to={`/skin-diseases/${disease.id}`} className="block">
      <div className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden group">
        <div className="p-6">
          <div className="flex justify-between items-start mb-3">
            <div>
              <h3 className="text-xl font-semibold text-gray-800 group-hover:text-indigo-600 transition">
                {disease.name}
              </h3>
              <p className="text-sm text-gray-500 italic">{disease.scientificName}</p>
            </div>
            <button aria-label="bookmark-button"
              onClick={(e) => {
                e.preventDefault();
                onBookmark();
              }}
              className="text-gray-400 hover:text-yellow-500 transition"
            >
              <Bookmark className={`w-5 h-5 ${isBookmarked ? 'fill-yellow-500 text-yellow-500' : ''}`} />
            </button>
          </div>

          <div className="flex flex-wrap gap-2 mb-3">
            <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
              {disease.category}
            </span>
            <span className={`px-2 py-1 text-xs rounded-full ${getSeverityColor(disease.severity)}`}>
              {disease.severity.charAt(0).toUpperCase() + disease.severity.slice(1)}
            </span>
            <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
              {getContagiousIcon(disease.contagious)}
            </span>
          </div>

          <p className="text-gray-600 text-sm line-clamp-3 mb-4">
            {disease.description}
          </p>

          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-1 text-gray-500">
              <Activity className="w-4 h-4" />
              <span>{disease.symptoms.length} symptoms</span>
            </div>
            <div className="flex items-center gap-1 text-indigo-600 group-hover:translate-x-1 transition">
              <span>Learn more</span>
              <ChevronRight className="w-4 h-4" />
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};

// Disease List Item Component (List View)
const DiseaseListItem: React.FC<{ disease: Disease; isBookmarked: boolean; onBookmark: () => void }> = ({ 
  disease, 
  isBookmarked, 
  onBookmark 
}) => {
  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'severe': return 'bg-red-100 text-red-800';
      case 'moderate': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-green-100 text-green-800';
    }
  };

  return (
    <Link to={`/skin-diseases/${disease.id}`} className="block">
      <div className="bg-white rounded-xl shadow-sm hover:shadow-md transition p-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex-1">
            <div className="flex items-start gap-3">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2 flex-wrap">
                  <h3 className="text-lg font-semibold text-gray-800">{disease.name}</h3>
                  <span className="text-sm text-gray-500 italic">({disease.scientificName})</span>
                </div>
                <div className="flex flex-wrap gap-2 mb-2">
                  <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                    {disease.category}
                  </span>
                  <span className={`px-2 py-1 text-xs rounded-full ${getSeverityColor(disease.severity)}`}>
                    {disease.severity}
                  </span>
                </div>
                <p className="text-gray-600 text-sm line-clamp-2">{disease.description}</p>
              </div>
              <button aria-label="bookmark-button"
                onClick={(e) => {
                  e.preventDefault();
                  onBookmark();
                }}
                className="text-gray-400 hover:text-yellow-500 transition"
              >
                <Bookmark className={`w-5 h-5 ${isBookmarked ? 'fill-yellow-500 text-yellow-500' : ''}`} />
              </button>
            </div>
          </div>
          <div className="flex items-center gap-4 text-sm">
            <div className="text-gray-500">
              <span className="font-medium">{disease.symptoms.length}</span> symptoms
            </div>
            <div className="text-indigo-600">
              View details <ChevronRight className="w-4 h-4 inline" />
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};

// Disease Detail Page
const DiseaseDetailPage: React.FC<{ disease: Disease; onBack: () => void }> = ({ disease, onBack }) => {
  const [activeTab, setActiveTab] = useState('overview');
  
  const tabs = [
    { id: 'overview', label: 'Overview', icon: FileText },
    { id: 'symptoms', label: 'Symptoms & Causes', icon: Activity },
    { id: 'treatment', label: 'Treatment', icon: Pill },
    { id: 'prevention', label: 'Prevention', icon: Shield },
  ];

  const getSeverityBadge = () => {
    const colors = {
      mild: 'bg-green-100 text-green-800',
      moderate: 'bg-yellow-100 text-yellow-800',
      severe: 'bg-red-100 text-red-800'
    };
    return colors[disease.severity];
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Back Button */}
      <div className="bg-white border-b sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 py-4">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-gray-600 hover:text-indigo-600 transition"
          >
            <ChevronLeft className="w-5 h-5" />
            Back to Disease Dictionary
          </button>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
          <div className="flex flex-wrap justify-between items-start gap-4">
            <div className="flex-1">
              <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">{disease.name}</h1>
              <p className="text-gray-500 italic mb-3">{disease.scientificName}</p>
              <div className="flex flex-wrap gap-2 mb-4">
                <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">
                  {disease.category}
                </span>
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${getSeverityBadge()}`}>
                  {disease.severity.charAt(0).toUpperCase() + disease.severity.slice(1)} Severity
                </span>
                <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm">
                  {disease.contagious ? '⚠️ Contagious' : '✓ Not Contagious'}
                </span>
              </div>
            </div>
            <div className="flex gap-2">
              <button aria-label='share-button' className="p-2 text-gray-500 hover:text-indigo-600 transition">
                <Share2 className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-white rounded-lg p-4 text-center">
            <Users className="w-6 h-6 text-indigo-600 mx-auto mb-2" />
            <p className="text-sm text-gray-500">Prevalence</p>
            <p className="font-semibold text-sm">{disease.prevalence}</p>
          </div>
          <div className="bg-white rounded-lg p-4 text-center">
            <Calendar className="w-6 h-6 text-indigo-600 mx-auto mb-2" />
            <p className="text-sm text-gray-500">Common Age</p>
            <p className="font-semibold text-sm">{disease.commonAgeGroups[0]}</p>
          </div>
          <div className="bg-white rounded-lg p-4 text-center">
            <Activity className="w-6 h-6 text-indigo-600 mx-auto mb-2" />
            <p className="text-sm text-gray-500">Symptoms</p>
            <p className="font-semibold text-sm">{disease.symptoms.length} identified</p>
          </div>
          <div className="bg-white rounded-lg p-4 text-center">
            <Pill className="w-6 h-6 text-indigo-600 mx-auto mb-2" />
            <p className="text-sm text-gray-500">Treatments</p>
            <p className="font-semibold text-sm">{disease.treatment.length} options</p>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <div className="border-b">
            <div className="flex overflow-x-auto">
              {tabs.map(tab => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-2 px-6 py-4 text-sm font-medium transition ${
                      activeTab === tab.id
                        ? 'text-indigo-600 border-b-2 border-indigo-600'
                        : 'text-gray-500 hover:text-gray-700'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="p-6">
            {activeTab === 'overview' && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-xl font-semibold mb-3 flex items-center gap-2">
                    <BookOpen className="w-5 h-5 text-indigo-600" />
                    Overview
                  </h2>
                  <p className="text-gray-700 leading-relaxed">{disease.description}</p>
                </div>

                <div>
                  <h2 className="text-xl font-semibold mb-3 flex items-center gap-2">
                    <AlertCircle className="w-5 h-5 text-red-600" />
                    When to See a Doctor
                  </h2>
                  <ul className="list-disc list-inside space-y-2 text-gray-700">
                    {disease.whenToSeeDoctor.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                  <p className="text-sm text-yellow-800">
                    ⚠️ <strong>Medical Disclaimer:</strong> This information is for educational purposes only. 
                    Always consult a qualified healthcare provider for medical advice, diagnosis, or treatment.
                  </p>
                </div>
              </div>
            )}

            {activeTab === 'symptoms' && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-xl font-semibold mb-3 flex items-center gap-2">
                    <Activity className="w-5 h-5 text-orange-600" />
                    Symptoms
                  </h2>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    {disease.symptoms.map((symptom, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-gray-700">
                        <div className="w-1.5 h-1.5 bg-orange-500 rounded-full"></div>
                        {symptom}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h2 className="text-xl font-semibold mb-3 flex items-center gap-2">
                    <Microscope className="w-5 h-5 text-purple-600" />
                    Causes
                  </h2>
                  <ul className="list-disc list-inside space-y-2 text-gray-700">
                    {disease.causes.map((cause, idx) => (
                      <li key={idx}>{cause}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h2 className="text-xl font-semibold mb-3 flex items-center gap-2">
                    <Users className="w-5 h-5 text-blue-600" />
                    Risk Factors
                  </h2>
                  <ul className="list-disc list-inside space-y-2 text-gray-700">
                    {disease.riskFactors.map((factor, idx) => (
                      <li key={idx}>{factor}</li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {activeTab === 'treatment' && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-xl font-semibold mb-3 flex items-center gap-2">
                    <Pill className="w-5 h-5 text-green-600" />
                    Treatment Options
                  </h2>
                  <ul className="list-disc list-inside space-y-2 text-gray-700">
                    {disease.treatment.map((treatment, idx) => (
                      <li key={idx}>{treatment}</li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {activeTab === 'prevention' && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-xl font-semibold mb-3 flex items-center gap-2">
                    <Shield className="w-5 h-5 text-blue-600" />
                    Prevention Tips
                  </h2>
                  <ul className="list-disc list-inside space-y-2 text-gray-700">
                    {disease.prevention.map((tip, idx) => (
                      <li key={idx}>{tip}</li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Related Content */}
        <div className="mt-6 bg-linear-to-r from-indigo-50 to-purple-50 rounded-xl p-6">
          <h3 className="text-lg font-semibold mb-3">Need Medical Advice?</h3>
          <p className="text-gray-700 mb-4">
            If you're experiencing symptoms or concerned about your skin, please consult a healthcare professional.
          </p>
          <div className="flex flex-wrap gap-3">
            <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">
              Find a Dermatologist
            </button>
            <button className="px-4 py-2 border border-indigo-600 text-indigo-600 rounded-lg hover:bg-indigo-50">
              Book Telehealth Consultation
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SkinDiseases;