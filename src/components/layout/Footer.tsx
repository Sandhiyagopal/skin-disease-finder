import React from 'react';
import { Link } from 'react-router-dom';
import { Activity, Shield, Award, Clock } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white mt-auto">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <Activity className="w-8 h-8 text-indigo-400" />
              <span className="text-xl font-bold">AI Dermatologist</span>
            </div>
            <p className="text-gray-400 text-sm">
              Advanced AI-powered skin disease detection and analysis
            </p>
            <div className="flex items-center space-x-2 mt-4">
              <Shield className="w-5 h-5 text-green-400" />
              <span className="text-xs text-gray-400">ISO 13485 Certified</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link to="/" className="hover:text-white">Home</Link></li>
              <li><Link to="/skin-diseases" className="hover:text-white">Disease Dictionary</Link></li>
              <li><Link to="/faq" className="hover:text-white">FAQ</Link></li>
              <li><Link to="/login" className="hover:text-white">Login</Link></li>
              <li><Link to="/register" className="hover:text-white">Register</Link></li>
            </ul>
          </div>

          {/* Features */}
          <div>
            <h3 className="font-semibold mb-4">Features</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li className="flex items-center space-x-2">
                <Award className="w-4 h-4 text-indigo-400" />
                <span>97% Accuracy</span>
              </li>
              <li className="flex items-center space-x-2">
                <Clock className="w-4 h-4 text-indigo-400" />
                <span>Results in 1 minute</span>
              </li>
              <li>58+ Diseases Detected</li>
              <li>24/7 AI Consultant</li>
              <li>Instant PDF Reports</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold mb-4">Contact</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>Email: support@aidermatologist.com</li>
              <li>Emergency: Consult a doctor immediately</li>
            </ul>
            <div className="mt-4 p-3 bg-gray-800 rounded-lg">
              <p className="text-xs text-gray-400">
                The scan result is not a diagnosis. To obtain an accurate diagnosis and treatment recommendation, consult your doctor.
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
          <p>&copy; 2024 AI Dermatologist. All rights reserved.</p>
          <p className="mt-2">CE Certified | LL-C Certified</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;