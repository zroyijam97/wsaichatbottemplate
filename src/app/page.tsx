'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import chatbotData from '@/data/chatbot-template.json';

interface ChatbotItem {
  name: string;
  keywords: string;
  type_search: string;
  template: string;
  type: string;
  caption: string;
  media: string | null;
  run: string;
  sent: string | null;
  send_to: string;
  status: string;
  presenceTime: string;
  presenceType: string;
  nextBot: string;
  description: string;
  inputname: string;
  save_data: string;
  get_api_data: string;
  api_url: string;
  api_config: string;
  use_ai: string;
  is_default: string;
}

interface Template {
  id: string;
  name: string;
  businessName: string;
  businessType: string;
  description: string;
  createdAt: string;
  downloads: number;
  isPublic: boolean;
}

interface ChatbotTemplate {
  version: string;
  chatbots: ChatbotItem[];
  templates: Template[];
}

type ViewMode = 'home';

export default function Home() {
  const router = useRouter();
  
  const data: ChatbotTemplate = chatbotData;

  // Home page view
  const renderHomePage = () => (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center p-4">
      <div className="max-w-6xl mx-auto text-center">
        <div className="bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl p-8 md:p-16 border border-white/20">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Ai Chatbot Template Builder
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Build powerful AI chatbot templates for your business. Create custom templates tailored to your specific needs and share them with the community.
          </p>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
             <div className="bg-gradient-to-br from-blue-500 via-blue-600 to-blue-700 rounded-2xl p-8 text-white hover:shadow-2xl transition-all duration-300 hover:scale-105 hover:-translate-y-2">
               <div className="text-5xl mb-6">🚀</div>
               <h3 className="text-3xl font-bold mb-4">Create Template</h3>
               <p className="text-blue-100 mb-8 text-lg leading-relaxed">
                 Build a custom AI chatbot template specifically designed for your business requirements and industry needs.
               </p>
               <button
                 onClick={() => router.push('/createtemplate')}
                 className="bg-white text-blue-600 px-8 py-4 rounded-xl font-bold hover:bg-blue-50 transition-all duration-200 w-full text-lg shadow-lg hover:shadow-xl"
               >
                 Start Building
               </button>
             </div>
             
             <div className="bg-gradient-to-br from-purple-500 via-purple-600 to-purple-700 rounded-2xl p-8 text-white hover:shadow-2xl transition-all duration-300 hover:scale-105 hover:-translate-y-2">
               <div className="text-5xl mb-6">🗂️</div>
               <h3 className="text-3xl font-bold mb-4">Browse Templates</h3>
               <p className="text-purple-100 mb-8 text-lg leading-relaxed">
                 Discover and download chatbot templates shared by the community. Find inspiration for your next project.
               </p>
               <button
                 onClick={() => router.push('/templateshare')}
                 className="bg-white text-purple-600 px-8 py-4 rounded-xl font-bold hover:bg-purple-50 transition-all duration-200 w-full text-lg shadow-lg hover:shadow-xl"
               >
                 Explore Now
               </button>
             </div>
             
             <div className="bg-gradient-to-br from-emerald-500 via-emerald-600 to-emerald-700 rounded-2xl p-8 text-white hover:shadow-2xl transition-all duration-300 hover:scale-105 hover:-translate-y-2">
               <div className="text-5xl mb-6">🤖</div>
               <h3 className="text-3xl font-bold mb-4">AI Powered</h3>
               <p className="text-emerald-100 mb-8 text-lg leading-relaxed">
                 Leverage advanced AI capabilities to create intelligent chatbots that understand and respond naturally.
               </p>
               <button
                 onClick={() => router.push('/createtemplate')}
                 className="bg-white text-emerald-600 px-8 py-4 rounded-xl font-bold hover:bg-emerald-50 transition-all duration-200 w-full text-lg shadow-lg hover:shadow-xl"
               >
                 Get Started
               </button>
             </div>
             

           </div>
          
          <div className="mt-16 pt-8 border-t border-gray-200">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <p className="text-gray-500 text-sm">
                Template Version: {data.version} | Powered by Next.js & Tailwind CSS
              </p>
              <div className="flex items-center gap-2 text-gray-400">
                <span className="text-2xl">⚡</span>
                <span className="text-sm font-medium">Fast • Secure • Scalable</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );







   return renderHomePage();
}
