// pages/dashboard/AccountInfo.tsx
import React, { useState } from 'react';
import { useAuthStore } from '../../stores/AuthStore';
import { User, Mail, Phone, MapPin, Calendar, Save, Edit2 } from 'lucide-react';

const AccountInfo: React.FC = () => {
  const { user } = useAuthStore();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.userName || '',
    email: user?.email || '',
    phone: '+1 234 567 8900',
    location: 'New York, USA',
    bio: 'Skin health enthusiast'
  });

  const handleSave = () => {
    setIsEditing(false);
    // API call to update profile
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-xl shadow-sm p-6">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-gray-800">Account Information</h1>
          <button
            onClick={() => isEditing ? handleSave() : setIsEditing(true)}
            className="flex items-center space-x-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
          >
            {isEditing ? <Save className="w-4 h-4" /> : <Edit2 className="w-4 h-4" />}
            <span>{isEditing ? 'Save Changes' : 'Edit Profile'}</span>
          </button>
        </div>

        <div className="space-y-6">
          <div className="flex items-center space-x-4 pb-4 border-b">
            <div className="w-20 h-20 bg-indigo-100 rounded-full flex items-center justify-center">
              <User className="w-10 h-10 text-indigo-600" />
            </div>
            <div>
              <h2 className="text-xl font-semibold">{user?.userName}</h2>
              <p className="text-gray-500">Member since January 2024</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
              <div className="flex items-center space-x-2">
                <User className="w-5 h-5 text-gray-400" />
                {isEditing ? (
                  <input
                    id="name"
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="flex-1 px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500"
                  />
                ) : (
                  <span className="text-gray-900">{formData.name}</span>
                )}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
              <div className="flex items-center space-x-2">
                <Mail className="w-5 h-5 text-gray-400" />
                <span className="text-gray-900">{formData.email}</span>
              </div>
            </div>

            <div>
              <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
              <div className="flex items-center space-x-2">
                <Phone className="w-5 h-5 text-gray-400" />
                {isEditing ? (
                  <input
                    id="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="flex-1 px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500"
                  />
                ) : (
                  <span className="text-gray-900">{formData.phone}</span>
                )}
              </div>
            </div>

            <div>
              <label htmlFor="location" className="block text-sm font-medium text-gray-700 mb-1">Location</label>
              <div className="flex items-center space-x-2">
                <MapPin className="w-5 h-5 text-gray-400" />
                {isEditing ? (
                  <input id="location"
                    type="text"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    className="flex-1 px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500"
                  />
                ) : (
                  <span className="text-gray-900">{formData.location}</span>
                )}
              </div>
            </div>
          </div>

          <div>
            <label htmlFor="bio" className="block text-sm font-medium text-gray-700 mb-1">Bio</label>
            {isEditing ? (
              <textarea id="bio"
                value={formData.bio}
                onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                rows={3}
                className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500"
              />
            ) : (
              <p className="text-gray-900">{formData.bio}</p>
            )}
          </div>

          <div className="bg-gray-50 rounded-lg p-4">
            <h3 className="font-semibold mb-2">Account Statistics</h3>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-gray-500">Total Analyses</p>
                <p className="text-2xl font-bold text-indigo-600">12</p>
              </div>
              <div>
                <p className="text-gray-500">Diseases Detected</p>
                <p className="text-2xl font-bold text-indigo-600">4</p>
              </div>
              <div>
                <p className="text-gray-500">Last Analysis</p>
                <p className="font-medium">Dec 15, 2024</p>
              </div>
              <div>
                <p className="text-gray-500">Reports Generated</p>
                <p className="font-medium">12 PDFs</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AccountInfo;