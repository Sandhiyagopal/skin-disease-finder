import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const faqs = [
  {
    category: "General",
    question: "How accurate is the skin disease analyzer?",
    answer: "Our AI model has been trained on over 100,000 medical images and achieves approximately 85-90% accuracy for common skin conditions. However, it should not replace professional medical diagnosis."
  },
  {
    category: "General",
    question: "Is my data secure and private?",
    answer: "Yes, we take privacy seriously. Your images are encrypted and only used for analysis. You can delete your history at any time, and we never share your data with third parties."
  },
  {
    category: "Usage",
    question: "What types of skin conditions can be detected?",
    answer: "Our analyzer can detect over 20 common skin conditions including acne, eczema, psoriasis, rosacea, fungal infections, and potential warning signs of melanoma."
  },
  {
    category: "Usage",
    question: "How should I take the photo for best results?",
    answer: "Take a clear, well-lit photo from about 6-8 inches away. Make sure the affected area is in focus and avoid shadows. Multiple angles can help, but start with one clear image."
  },
  {
    category: "Medical",
    question: "Should I trust the AI diagnosis over a doctor?",
    answer: "No. This tool is for informational and educational purposes only. Always consult a qualified healthcare provider for medical advice, diagnosis, or treatment."
  },
  {
    category: "Medical",
    question: "What should I do if the analysis shows a severe condition?",
    answer: "If our system flags a potentially serious condition (like melanoma), you'll receive an urgent recommendation to consult a dermatologist immediately."
  },
  {
    category: "Technical",
    question: "What image formats are supported?",
    answer: "We support JPG, PNG, and WEBP formats with a maximum file size of 10MB per image."
  },
  {
    category: "Technical",
    question: "How long does the analysis take?",
    answer: "Analysis typically completes within 10-30 seconds depending on image size and server load."
  }
];

const FAQPage = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  
  const categories = ["All", ...new Set(faqs.map(f => f.category))];
  
  const filteredFaqs = selectedCategory === "All" 
    ? faqs 
    : faqs.filter(f => f.category === selectedCategory);

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 to-indigo-50 p-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            Frequently Asked Questions
          </h1>
          <p className="text-xl text-gray-600">
            Find answers to common questions about our skin disease analyzer
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-2 mb-8 justify-center">
          {categories.map(category => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-full transition ${
                selectedCategory === category
                  ? 'bg-indigo-600 text-white'
                  : 'bg-white  hover:bg-gray-100'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* FAQ List */}
        <div className="space-y-4">
          {filteredFaqs.map((faq, index) => (
            <div key={index} className="bg-white rounded-lg shadow-sm overflow-hidden">
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-gray-50 transition"
              >
                <span className="font-semibold ">{faq.question}</span>
                {openIndex === index ? (
                  <ChevronUp className="w-5 h-5 text-gray-500" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-gray-500" />
                )}
              </button>
              {openIndex === index && (
                <div className="px-6 py-4 bg-gray-50 border-t">
                  <p className="text-gray-600">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Contact Section */}
        <div className="mt-12 bg-indigo-50 rounded-lg p-8 text-center">
          <h3 className="text-xl font-semibold text-gray-800 mb-2">
            Still have questions?
          </h3>
          <p className="text-gray-600 mb-4">
            Our support team is here to help you
          </p>
          <a
            href="mailto:support@skindiseaseanalyzer.com"
            className="inline-block bg-indigo-600 text-white! px-6 py-2 rounded-lg hover:bg-indigo-700 transition"
          >
            Contact Support
          </a>
        </div>
      </div>
    </div>
  );
};

export default FAQPage;