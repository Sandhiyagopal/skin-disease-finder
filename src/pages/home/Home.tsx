// pages/home/Home.tsx
import React from 'react';
import { Link } from 'react-router-dom';
import { Camera, FileText, Bot, TrendingUp, Shield, Clock, Award, ChevronRight } from 'lucide-react';

const Home: React.FC = () => {
  const steps = [
    { icon: Camera, title: 'Take a photo', description: 'of a skin concern' },
    { icon: Bot, title: 'AI analyzes', description: 'instantly' },
    { icon: FileText, title: 'Get PDF report', description: 'personalized results' },
    { icon: TrendingUp, title: 'AI Consultant', description: 'explains your result' },
  ];

  const features = [
    { icon: Award, title: '58+ Diseases', description: 'including melanoma and skin cancer' },
    { icon: Clock, title: 'Instant Screening', description: 'at-home analysis' },
    { icon: Bot, title: '24/7 AI Consultant', description: 'always available' },
    { icon: TrendingUp, title: '97% Accuracy', description: 'clinical database' },
  ];

  return (
    <div className="min-w-screen">
      {/* Hero Section */}
      <section className="bg-linear-to-br from-indigo-600 to-purple-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            AI Dermatologist
          </h1>
          <p className="text-xl md:text-2xl mb-4 text-indigo-100">
            Skin Scanner
          </p>
          <p className="text-lg mb-8 max-w-2xl mx-auto">
            Advanced AI-powered skin disease detection for instant, accurate screening
          </p>
          <Link
            to="/register"
            className="inline-flex items-center space-x-2 bg-white text-indigo-600 px-8 py-3 rounded-lg font-semibold hover:bg-indigo-50 transition shadow-lg"
          >
            <span>GET INSTANT RESULT</span>
            <ChevronRight className="w-5 h-5" />
          </Link>
          <p className="text-xs text-indigo-200 mt-4">
            The scan result is not a diagnosis. To obtain an accurate diagnosis and a treatment recommendation, consult your doctor.
          </p>
        </div>
      </section>

      {/* Steps Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
            Check your skin!
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <div key={index} className="text-center">
                <div className="w-20 h-20 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <step.icon className="w-10 h-10 text-indigo-600" />
                </div>
                <h3 className="font-semibold text-lg mb-1">STEP {index + 1}</h3>
                <p className="text-gray-600">{step.title}</p>
                <p className="text-sm text-gray-500">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-4">
            Why should you use AI Dermatologist?
          </h2>
          <p className="text-center text-gray-600 mb-12">
            Developed with dermatologists and powered by artificial intelligence
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-sm text-center">
                <feature.icon className="w-12 h-12 text-indigo-600 mx-auto mb-4" />
                <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                <p className="text-gray-600 text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 text-center">
            <div className="inline-flex items-center space-x-4 text-sm text-gray-500">
              <Shield className="w-5 h-5" />
              <span>CE Certified</span>
              <span>ISO 13485</span>
              <span>LL-C Certification</span>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-indigo-600 text-white">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Ready to check your skin?
          </h2>
          <p className="text-lg mb-8 text-indigo-100">
            Join thousands of users who trust AI Dermatologist for skin health screening
          </p>
          <Link
            to="/register"
            className="inline-block bg-white text-indigo-600 px-8 py-3 rounded-lg font-semibold hover:bg-indigo-50 transition"
          >
            Start Free Screening
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;