'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

interface SharedTemplate {
  id: string;
  name: string;
  businessName: string;
  businessType: string;
  description: string;
  createdAt: string;
  downloads: number;
  isPublic: boolean;
  source?: string;
}

export default function TemplateSharePage() {
  const [templates, setTemplates] = useState<SharedTemplate[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [uploadTemplateName, setUploadTemplateName] = useState('');
  const [uploadDescription, setUploadDescription] = useState('');
  const [uploadFile, setUploadFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [firestoreStatus, setFirestoreStatus] = useState<'checking' | 'connected' | 'disconnected'>('checking');

  useEffect(() => {
    loadSharedTemplates();
    checkFirestoreStatus();
  }, []);

  useEffect(() => {
    console.log('showUploadModal state changed:', showUploadModal);
  }, [showUploadModal]);

  const checkFirestoreStatus = async () => {
    try {
      const response = await fetch('/api/templates/list');
      if (response.ok) {
        setFirestoreStatus('connected');
      } else {
        setFirestoreStatus('disconnected');
      }
    } catch (error) {
      setFirestoreStatus('disconnected');
    }
  };

  const loadSharedTemplates = async () => {
    try {
      const response = await fetch('/api/templates/list');
      if (response.ok) {
        const data = await response.json();
        setTemplates(data.templates || []);
      } else {
        console.error('Failed to load templates from Firestore');
        // Fallback to localStorage for backward compatibility
        const savedTemplates = localStorage.getItem('sharedTemplates');
        if (savedTemplates) {
          setTemplates(JSON.parse(savedTemplates));
        }
      }
    } catch (error) {
      console.error('Error loading shared templates:', error);
      // Fallback to localStorage
      try {
        const savedTemplates = localStorage.getItem('sharedTemplates');
        if (savedTemplates) {
          setTemplates(JSON.parse(savedTemplates));
        }
      } catch (fallbackError) {
        console.error('Fallback error:', fallbackError);
      }
    } finally {
      setLoading(false);
    }
  };

  const downloadTemplate = async (templateId: string) => {
    try {
      const template = templates.find(t => t.id === templateId);
      if (!template) return;

      // Check if template is from Firestore
      if (template.source === 'firestore' || !template.source) {
        // Download from Firestore
        const response = await fetch(`/api/templates/download?fileId=${templateId}&fileName=${template.name}.json`);
        if (response.ok) {
          const blob = await response.blob();
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = `${template.businessName.replace(/[^a-z0-9]/gi, '_').toLowerCase()}_chatbot_template.json`;
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
          URL.revokeObjectURL(url);
        } else {
          alert('Failed to download template from Firestore');
          return;
        }
      } else {
        // Fallback to localStorage for old templates
        const fullTemplateData = localStorage.getItem(`template_${templateId}`);
        if (!fullTemplateData) {
          alert('Template data not found');
          return;
        }

        const blob = new Blob([fullTemplateData], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${template.businessName.replace(/[^a-z0-9]/gi, '_').toLowerCase()}_chatbot_template.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
      }

      // Update download count (for display purposes)
      const updatedTemplates = templates.map(t => 
        t.id === templateId ? { ...t, downloads: t.downloads + 1 } : t
      );
      setTemplates(updatedTemplates);
    } catch (error) {
      console.error('Error downloading template:', error);
      alert('Error downloading template');
    }
  };

  const handleUploadTemplate = async () => {
    if (!uploadTemplateName.trim() || !uploadFile) {
      alert('Please provide both template name and file');
      return;
    }

    // Validate JSON file format
    if (!uploadFile.name.toLowerCase().endsWith('.json')) {
      alert('Please select a valid JSON file');
      return;
    }

    setUploading(true);
    
    try {
      // Validate JSON format
      const fileContent = await uploadFile.text();
      JSON.parse(fileContent);
      
      // Upload to Firestore via API
      const response = await fetch('/api/templates/upload', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          templateName: uploadTemplateName.trim(),
          templateContent: fileContent,
          description: uploadDescription.trim() || 'No description provided'
        }),
      });
      
      if (response.ok) {
        // Reload templates from Firestore
        await loadSharedTemplates();
        
        // Reset form
        setShowUploadModal(false);
        setUploadTemplateName('');
        setUploadDescription('');
        setUploadFile(null);
        
        alert('Template uploaded successfully to Firestore!');
      } else {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to upload template');
      }
    } catch (error) {
      console.error('Error uploading template:', error);
      alert(`Error uploading template: ${error instanceof Error ? error.message : 'Please ensure the file is a valid JSON format.'}`);
    } finally {
      setUploading(false);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
     const file = e.target.files?.[0];
     if (file) {
       if (file.type !== 'application/json' && !file.name.endsWith('.json')) {
         alert('Please select a JSON file');
         return;
       }
       setUploadFile(file);
     }
   };

  const filteredTemplates = templates.filter(template => {
    const matchesSearch = template.businessName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         template.businessType.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         template.description.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesFilter = filterType === 'all' || template.businessType.toLowerCase().includes(filterType.toLowerCase());
    
    return matchesSearch && matchesFilter && template.isPublic;
  });

  const businessTypes = [...new Set(templates.map(t => t.businessType).filter(Boolean))];

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading templates...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            🌟 Public Template Library
          </h1>
          <p className="text-xl text-gray-600 mb-4">
            Discover and download chatbot templates shared by the community
          </p>
          
          {/* Firestore Status */}
          <div className="flex justify-center mb-6">
            <div className={`inline-flex items-center px-4 py-2 rounded-full text-sm font-medium ${
              firestoreStatus === 'connected' 
                ? 'bg-green-100 text-green-800' 
                : firestoreStatus === 'disconnected'
                ? 'bg-red-100 text-red-800'
                : 'bg-yellow-100 text-yellow-800'
            }`}>
              {firestoreStatus === 'connected' && (
                <>
                  <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  Connected to Firestore
                </>
              )}
              {firestoreStatus === 'disconnected' && (
                <>
                  <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                  </svg>
                  Firestore Disconnected - Using Local Storage
                </>
              )}
              {firestoreStatus === 'checking' && (
                <>
                  <svg className="animate-spin w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="m4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Checking Firestore Connection...
                </>
              )}
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/createtemplate"
              className="inline-flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              ➕ Create New Template
            </Link>
            <button
              onClick={() => {
                console.log('Upload button clicked');
                setShowUploadModal(true);
              }}
              className="inline-flex items-center px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
            >
              📤 Upload Template
            </button>
          </div>
        </div>

        {/* Search and Filter */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Search Templates
              </label>
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search by business name, type, or description..."
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Filter by Business Type
              </label>
              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">All Types</option>
                {businessTypes.map(type => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Templates Grid */}
        {filteredTemplates.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">📭</div>
            <h3 className="text-xl font-semibold text-gray-700 mb-2">
              No templates found
            </h3>
            <p className="text-gray-500 mb-6">
              {templates.length === 0 
                ? "No public templates have been shared yet. Be the first to create and share one!"
                : "Try adjusting your search or filter criteria."
              }
            </p>
            <Link 
              href="/createtemplate"
              className="inline-flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Create First Template
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTemplates.map((template) => (
              <div key={template.id} className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-800 mb-1">
                      {template.businessName}
                    </h3>
                    <p className="text-sm text-blue-600 font-medium">
                      {template.businessType}
                    </p>
                  </div>
                  <div className="text-right text-sm text-gray-500">
                    <div>{template.downloads} downloads</div>
                    <div>{new Date(template.createdAt).toLocaleDateString()}</div>
                  </div>
                </div>
                
                <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                  {template.description || 'No description provided'}
                </p>
                
                <button
                  onClick={() => downloadTemplate(template.id)}
                  className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center"
                >
                  ⬇️ Download Template
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Stats */}
        <div className="mt-12 text-center">
          <div className="bg-white rounded-lg shadow-md p-6 inline-block">
            <div className="grid grid-cols-3 gap-8">
              <div>
                <div className="text-2xl font-bold text-blue-600">{templates.filter(t => t.isPublic).length}</div>
                <div className="text-sm text-gray-600">Public Templates</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-green-600">
                  {templates.reduce((sum, t) => sum + t.downloads, 0)}
                </div>
                <div className="text-sm text-gray-600">Total Downloads</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-purple-600">{businessTypes.length}</div>
                <div className="text-sm text-gray-600">Business Types</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Upload Template Modal */}
      {showUploadModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold text-gray-800">
                📤 Upload Template
              </h3>
              <button
                onClick={() => {
                  setShowUploadModal(false);
                  setUploadTemplateName('');
                  setUploadDescription('');
                  setUploadFile(null);
                }}
                className="text-gray-400 hover:text-gray-600"
              >
                ✕
              </button>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Template Name *
                </label>
                <input
                  type="text"
                  value={uploadTemplateName}
                  onChange={(e) => setUploadTemplateName(e.target.value)}
                  placeholder="Enter template name..."
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description
                </label>
                <textarea
                  value={uploadDescription}
                  onChange={(e) => setUploadDescription(e.target.value)}
                  placeholder="Enter template description..."
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Template File (JSON) *
                </label>
                <input
                  type="file"
                  accept=".json,application/json"
                  onChange={handleFileChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
                {uploadFile && (
                  <p className="text-sm text-green-600 mt-1">
                    Selected: {uploadFile.name}
                  </p>
                )}
              </div>
              
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
                <p className="text-sm text-yellow-800">
                  <strong>Note:</strong> Please upload a valid JSON file. The template will be validated and made available for download.
                </p>
              </div>
            </div>
            
            <div className="flex gap-3 mt-6">
              <button
                onClick={() => {
                  setShowUploadModal(false);
                  setUploadTemplateName('');
                  setUploadDescription('');
                  setUploadFile(null);
                }}
                className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleUploadTemplate}
                disabled={uploading || !uploadTemplateName.trim() || !uploadFile}
                className="flex-1 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
              >
                {uploading ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Uploading...
                  </>
                ) : (
                  'Upload Template'
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}