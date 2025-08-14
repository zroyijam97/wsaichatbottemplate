'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

interface TemplateData {
  // Basic Business Info
  businessName: string;
  businessType: string;
  website: string;
  email: string;
  phone: string;
  whatsapp: string;
  operatingHours: string;
  location: string;
  
  // Business Details
  companyDescription: string;
  mission: string;
  usp: string;
  whyBuy: string;
  howToBuy: string;
  productDetails: string;
  
  // FAQs (up to 5)
  faq1Question: string;
  faq1Answer: string;
  faq2Question: string;
  faq2Answer: string;
  faq3Question: string;
  faq3Answer: string;
  faq4Question: string;
  faq4Answer: string;
  faq5Question: string;
  faq5Answer: string;
  
  // Products/Services
  mainProducts: string;
  customServices: string;
  productCategories: string;
  priceRange: string;
  
  // Purchase & Shipping
  purchaseSteps: string;
  paymentMethods: string;
  shippingOptions: string;
  orderTrackingUrl: string;
  shippingInfo: string;
  returnPolicy: string;
  
  // Customer Support
  commonIssues: string;
  escalationProcess: string;
  supportHours: string;
  supportContact: string;
  
  // Template Settings
  language: 'bahasa' | 'english' | 'chinese';
  tone: 'professional' | 'friendly' | 'casual' | 'enthusiastic';
  customPrompts: string;
}

export default function CreateTemplatePage() {
  const router = useRouter();
  const [formData, setFormData] = useState<TemplateData>({
    // Basic Business Info
    businessName: '',
    businessType: '',
    website: '',
    email: '',
    phone: '',
    whatsapp: '',
    operatingHours: '',
    location: '',
    
    // Business Details
    companyDescription: '',
    mission: '',
    usp: '',
    whyBuy: '',
    howToBuy: '',
    productDetails: '',
    
    // FAQs (up to 5)
    faq1Question: '',
    faq1Answer: '',
    faq2Question: '',
    faq2Answer: '',
    faq3Question: '',
    faq3Answer: '',
    faq4Question: '',
    faq4Answer: '',
    faq5Question: '',
    faq5Answer: '',
    
    // Products/Services
    mainProducts: '',
    customServices: '',
    productCategories: '',
    priceRange: '',
    
    // Purchase & Shipping
    purchaseSteps: '',
    paymentMethods: '',
    shippingOptions: '',
    orderTrackingUrl: '',
    shippingInfo: '',
    returnPolicy: '',
    
    // Customer Support
    commonIssues: '',
    escalationProcess: '',
    supportHours: '',
    supportContact: '',
    
    // Template Settings
    language: 'english',
    tone: 'professional',
    customPrompts: ''
  });


  const handleInputChange = (field: keyof TemplateData, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const [isLoading, setIsLoading] = useState(false);

  const generateTemplate = async () => {
    console.log('Generate template button clicked!');
    console.log('Form data:', formData);
    
    // Optional validation - only check for business name as minimum requirement
    if (!formData.businessName.trim()) {
      console.log('Validation failed - business name is required');
      alert('Please enter your business name to generate the template.');
      return;
    }

    console.log('Validation passed, starting generation...');
    setIsLoading(true);
    
    try {
      // Here we would typically call an API to generate the template
      // For now, we'll simulate the process
      console.log('Simulating template generation...');
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Store the template data in localStorage for now
      console.log('Storing template data in localStorage...');
      localStorage.setItem('generatedTemplate', JSON.stringify(formData));
      
      console.log('Template generated successfully, navigating to preview...');
      alert('Template generated successfully!');
      router.push('/template-preview');
    } catch (error) {
      console.error('Error generating template:', error);
      alert('Failed to generate template. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };



  const languageOptions = [
    { value: 'english', label: 'English' },
    { value: 'bahasa', label: 'Bahasa Malaysia' },
    { value: 'chinese', label: 'Chinese (中文)' }
  ];

  const toneOptions = [
    { value: 'professional', label: 'Professional' },
    { value: 'friendly', label: 'Friendly' },
    { value: 'casual', label: 'Casual' },
    { value: 'enthusiastic', label: 'Enthusiastic' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-4xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            🤖 Create Your Chatbot Template
          </h1>
          <p className="text-lg text-gray-600">
            Tell us about your business and we&apos;ll create a personalized chatbot template for you
          </p>
        </header>

        <div className="bg-white rounded-2xl shadow-xl p-8">
          <form className="space-y-6">
            {/* Business Information Section */}
            <div className="border-b border-gray-200 pb-6">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4 flex items-center">
                <span className="text-2xl mr-2">🏢</span>
                Business Information
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Business Name *
                  </label>
                  <input
                    type="text"
                    value={formData.businessName}
                    onChange={(e) => handleInputChange('businessName', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter your business name"
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Business Type/Industry
                  </label>
                  <input
                    type="text"
                    value={formData.businessType}
                    onChange={(e) => handleInputChange('businessType', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="e.g., E-commerce, Restaurant, Consulting"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Website
                  </label>
                  <input
                    type="url"
                    value={formData.website}
                    onChange={(e) => handleInputChange('website', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="https://yourwebsite.com"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="contact@yourbusiness.com"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => handleInputChange('phone', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="+1 (555) 123-4567"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    WhatsApp Number
                  </label>
                  <input
                    type="tel"
                    value={formData.whatsapp}
                    onChange={(e) => handleInputChange('whatsapp', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="+1 (555) 987-6543"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Operating Hours
                  </label>
                  <input
                    type="text"
                    value={formData.operatingHours}
                    onChange={(e) => handleInputChange('operatingHours', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Monday to Friday, 9:00 AM to 6:00 PM"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Location
                  </label>
                  <input
                    type="text"
                    value={formData.location}
                    onChange={(e) => handleInputChange('location', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="City, Country"
                  />
                </div>
              </div>
              
              <div className="mt-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Unique Selling Proposition (USP)
                </label>
                <textarea
                  value={formData.usp}
                  onChange={(e) => handleInputChange('usp', e.target.value)}
                  rows={3}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="What makes your business unique? What sets you apart from competitors?"
                />
              </div>
            </div>

            {/* Business Details Section */}
            <div className="border-b border-gray-200 pb-6">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4 flex items-center">
                <span className="text-2xl mr-2">📋</span>
                Business Details
              </h2>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Company Description
                  </label>
                  <textarea
                    value={formData.companyDescription}
                    onChange={(e) => handleInputChange('companyDescription', e.target.value)}
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Provide a detailed description of your company, what you do, and your background..."
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Mission Statement
                  </label>
                  <textarea
                    value={formData.mission}
                    onChange={(e) => handleInputChange('mission', e.target.value)}
                    rows={3}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="What is your company's mission and vision?"
                  />
                </div>
              </div>
            </div>

            {/* Products/Services Section */}
            <div className="border-b border-gray-200 pb-6">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4 flex items-center">
                <span className="text-2xl mr-2">📦</span>
                Products & Services
              </h2>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Product/Service Details
                  </label>
                  <textarea
                    value={formData.productDetails}
                    onChange={(e) => handleInputChange('productDetails', e.target.value)}
                    rows={6}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Describe your products or services in detail..."
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Product Categories
                  </label>
                  <input
                    type="text"
                    value={formData.productCategories}
                    onChange={(e) => handleInputChange('productCategories', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="e.g., Electronics, Clothing, Food & Beverage"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Price Range
                  </label>
                  <input
                    type="text"
                    value={formData.priceRange}
                    onChange={(e) => handleInputChange('priceRange', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="e.g., $10 - $500, Budget-friendly, Premium"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Why should people buy your product?
                  </label>
                  <textarea
                    value={formData.whyBuy}
                    onChange={(e) => handleInputChange('whyBuy', e.target.value)}
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Explain the benefits and value proposition..."
                  />
                </div>
              </div>
            </div>
            
            {/* Purchase & Shipping Section */}
            <div className="border-b border-gray-200 pb-6">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4 flex items-center">
                <span className="text-2xl mr-2">🛒</span>
                Purchase & Shipping
              </h2>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    How can customers buy your product?
                  </label>
                  <textarea
                    value={formData.howToBuy}
                    onChange={(e) => handleInputChange('howToBuy', e.target.value)}
                    rows={3}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Describe the purchasing process, contact information, etc..."
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Payment Methods
                  </label>
                  <input
                    type="text"
                    value={formData.paymentMethods}
                    onChange={(e) => handleInputChange('paymentMethods', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="e.g., Credit Card, PayPal, Bank Transfer, Cash on Delivery"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Shipping Information
                  </label>
                  <textarea
                    value={formData.shippingInfo}
                    onChange={(e) => handleInputChange('shippingInfo', e.target.value)}
                    rows={3}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Shipping options, delivery time, shipping costs, coverage areas..."
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Return/Refund Policy
                  </label>
                  <textarea
                    value={formData.returnPolicy}
                    onChange={(e) => handleInputChange('returnPolicy', e.target.value)}
                    rows={3}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Your return and refund policy details..."
                  />
                </div>
              </div>
            </div>
            
            {/* Customer Support Section */}
            <div className="border-b border-gray-200 pb-6">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4 flex items-center">
                <span className="text-2xl mr-2">🎧</span>
                Customer Support
              </h2>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Support Hours
                  </label>
                  <input
                    type="text"
                    value={formData.supportHours}
                    onChange={(e) => handleInputChange('supportHours', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="e.g., 24/7, Monday to Friday 9AM-6PM"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Support Contact
                  </label>
                  <input
                    type="text"
                    value={formData.supportContact}
                    onChange={(e) => handleInputChange('supportContact', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Support email, phone, or WhatsApp number"
                  />
                </div>
              </div>
            </div>

            {/* FAQ Section */}
            <div className="border-b border-gray-200 pb-6">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4 flex items-center">
                <span className="text-2xl mr-2">❓</span>
                Frequently Asked Questions
              </h2>
              
              <div className="space-y-6">
                {[1, 2, 3, 4, 5].map((num) => (
                  <div key={num} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        FAQ {num} - Question
                      </label>
                      <input
                        type="text"
                        value={formData[`faq${num}Question` as keyof TemplateData] as string}
                        onChange={(e) => handleInputChange(`faq${num}Question` as keyof TemplateData, e.target.value)}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder={`Enter FAQ ${num} question`}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        FAQ {num} - Answer
                      </label>
                      <textarea
                        value={formData[`faq${num}Answer` as keyof TemplateData] as string}
                        onChange={(e) => handleInputChange(`faq${num}Answer` as keyof TemplateData, e.target.value)}
                        rows={3}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder={`Enter FAQ ${num} answer`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* AI Configuration Section */}
            <div className="border-b border-gray-200 pb-6">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4 flex items-center">
                <span className="text-2xl mr-2">🎯</span>
                AI Configuration
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Template Language
                  </label>
                  <select
                    value={formData.language}
                    onChange={(e) => handleInputChange('language', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    {languageOptions.map(option => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    AI Response Tone
                  </label>
                  <select
                    value={formData.tone}
                    onChange={(e) => handleInputChange('tone', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    {toneOptions.map(option => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              
              <div className="mt-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Additional Custom Prompts (Optional)
                </label>
                <textarea
                  value={formData.customPrompts}
                  onChange={(e) => handleInputChange('customPrompts', e.target.value)}
                  rows={3}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Add any specific instructions or prompts for the AI..."
                />
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col gap-4 pt-6">


              {/* Regular Template Generation */}
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  type="button"
                  onClick={() => router.push('/')}
                  className="flex-1 bg-gray-600 text-white py-3 px-6 rounded-lg hover:bg-gray-700 transition-colors font-medium"
                >
                  ← Back to Home
                </button>
                
                <button
                  type="button"
                  onClick={() => {
                    console.log('Button clicked - direct handler');
                    generateTemplate();
                  }}
                  disabled={isLoading}
                  className="flex-1 bg-blue-600 text-white py-3 px-6 rounded-lg hover:bg-blue-700 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                >
                  {isLoading ? (
                    <>
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Generating Template...
                    </>
                  ) : (
                    '🚀 Generate Chatbot Template'
                  )}
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}