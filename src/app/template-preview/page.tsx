'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { generateChatbotJSON, downloadChatbotJSON, saveTemplateAsPublic } from '@/lib/chatbotGenerator';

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

interface ChatbotTemplate {
  version: string;
  chatbots: ChatbotItem[];
  templates: unknown[];
}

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
  
  // FAQs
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
  productDetails: string;
  mainProducts: string;
  customServices: string;
  productCategories: string;
  priceRange: string;
  
  // Purchase & Shipping
  howToBuy: string;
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

interface GeneratedTemplate {
  name: string;
  keywords: string[];
  template: string;
  aiPrompt: string;
  language: string;
  tone: string;
}

// Function to convert demo template data to TemplateData format
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const convertDemoToTemplateData = (demo: any): TemplateData => {
  // Convert tone from Malay to English
  const convertTone = (tone: string): 'professional' | 'friendly' | 'casual' | 'enthusiastic' => {
    const toneMap: { [key: string]: 'professional' | 'friendly' | 'casual' | 'enthusiastic' } = {
      'mesra': 'friendly',
      'bergaya': 'enthusiastic',
      'profesional': 'professional',
      'santai': 'casual',
      'friendly': 'friendly',
      'professional': 'professional',
      'casual': 'casual',
      'enthusiastic': 'enthusiastic'
    };
    return toneMap[tone.toLowerCase()] || 'friendly';
  };

  return {
    businessName: demo.businessName || '',
    businessType: demo.businessType || '',
    website: demo.contactInfo?.website || '',
    email: demo.contactInfo?.email || '',
    phone: demo.contactInfo?.phone || '',
    whatsapp: demo.contactInfo?.phone || '',
    operatingHours: '9:00 AM - 6:00 PM',
    location: demo.contactInfo?.address || '',
    companyDescription: demo.companyDescription || '',
    mission: 'Providing excellent service to our customers',
    usp: demo.keywords || '',
    whyBuy: 'Quality products and excellent service',
    faq1Question: demo.faq?.q1 || '',
    faq1Answer: demo.faq?.a1 || '',
    faq2Question: demo.faq?.q2 || '',
    faq2Answer: demo.faq?.a2 || '',
    faq3Question: demo.faq?.q3 || '',
    faq3Answer: demo.faq?.a3 || '',
    faq4Question: '',
    faq4Answer: '',
    faq5Question: '',
    faq5Answer: '',
    productDetails: demo.productsServices || '',
    mainProducts: demo.productsServices || '',
    customServices: 'Custom orders available',
    productCategories: demo.businessType || '',
    priceRange: 'Competitive pricing',
    howToBuy: demo.howToBuy || '',
    paymentMethods: 'Cash, Card, Online Banking',
    shippingOptions: 'Pickup and Delivery available',
    orderTrackingUrl: '',
    shippingInfo: 'Fast and reliable delivery',
    returnPolicy: '7-day return policy',
    commonIssues: 'Product inquiries, Order status',
    escalationProcess: 'Contact management for complex issues',
    supportHours: '9:00 AM - 6:00 PM',
    supportContact: demo.contactInfo?.phone || '',
    language: demo.language === 'malay' ? 'bahasa' : demo.language as 'bahasa' | 'english' | 'chinese',
    tone: convertTone(demo.tone || 'friendly'),
    customPrompts: ''
  };
};

export default function TemplatePreviewPage() {
  const router = useRouter();
  const [templateData, setTemplateData] = useState<TemplateData | null>(null);
  const [generatedTemplate, setGeneratedTemplate] = useState<GeneratedTemplate | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [chatbotJSON, setChatbotJSON] = useState<ChatbotTemplate | null>(null);
  const [isDownloading, setIsDownloading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  useEffect(() => {
    // Load template data from localStorage
    const savedData = localStorage.getItem('generatedTemplate');
    const demoData = localStorage.getItem('selectedDemoTemplate');
    
    if (savedData) {
      const data: TemplateData = JSON.parse(savedData);
      setTemplateData(data);
      generateChatbotTemplate(data);
    } else if (demoData) {
      // Handle demo template data
      const demo = JSON.parse(demoData);
      const convertedData = convertDemoToTemplateData(demo);
      setTemplateData(convertedData);
      generateChatbotTemplate(convertedData);
    } else {
      router.push('/createtemplate');
    }
  }, [router]);

  const generateChatbotTemplate = (data: TemplateData) => {
    setIsLoading(true);
    
    // Generate keywords based on business name and USP
    const keywords = [
      data.businessName.toLowerCase(),
      ...data.usp.toLowerCase().split(' ').filter(word => word.length > 3),
      'product', 'service', 'buy', 'purchase', 'price', 'info', 'information'
    ];

    // Generate template based on language
    const templates = {
      english: generateEnglishTemplate(data),
      bahasa: generateBahaseTemplate(data),
      chinese: generateChineseTemplate(data)
    };

    // Generate AI prompt based on language and tone
    const aiPrompts = {
      english: generateEnglishAIPrompt(data),
      bahasa: generateBahaseAIPrompt(data),
      chinese: generateChineseAIPrompt(data)
    };

    const template: GeneratedTemplate = {
      name: `${data.businessName} Chatbot`,
      keywords,
      template: templates[data.language],
      aiPrompt: aiPrompts[data.language],
      language: data.language,
      tone: data.tone
    };

    // Generate chatbot JSON format
    const jsonTemplate = generateChatbotJSON(data);
    setChatbotJSON(jsonTemplate);

    setGeneratedTemplate(template);
    setIsLoading(false);
  };

  const generateEnglishTemplate = (data: TemplateData): string => {
    return `Hello! 👋 Welcome to ${data.businessName}!

🌟 **What makes us special:**
${data.usp}

💡 **Why choose ${data.businessName}:**
${data.whyBuy}

📦 **About our products/services:**
${data.productDetails}

🛒 **How to purchase:**
${data.howToBuy}

Feel free to ask me any questions about our products or services! I'm here to help you find exactly what you need. 😊`;
  };

  const generateBahaseTemplate = (data: TemplateData): string => {
    return `Hai! 👋 Selamat datang ke ${data.businessName}!

🌟 **Apa yang membuatkan kami istimewa:**
${data.usp}

💡 **Mengapa pilih ${data.businessName}:**
${data.whyBuy}

📦 **Tentang produk/perkhidmatan kami:**
${data.productDetails}

🛒 **Cara untuk membeli:**
${data.howToBuy}

Jangan segan untuk bertanya apa-apa soalan tentang produk atau perkhidmatan kami! Saya di sini untuk membantu anda mencari apa yang anda perlukan. 😊`;
  };

  const generateChineseTemplate = (data: TemplateData): string => {
    return `您好！👋 欢迎来到${data.businessName}！

🌟 **我们的特色：**
${data.usp}

💡 **为什么选择${data.businessName}：**
${data.whyBuy}

📦 **关于我们的产品/服务：**
${data.productDetails}

🛒 **如何购买：**
${data.howToBuy}

请随时询问关于我们产品或服务的任何问题！我在这里帮助您找到您需要的一切。😊`;
  };

  const generateEnglishAIPrompt = (data: TemplateData): string => {
    const toneInstructions = {
      professional: "Maintain a professional and courteous tone.",
      friendly: "Use a warm, friendly, and approachable tone.",
      casual: "Keep the conversation casual and relaxed.",
      enthusiastic: "Be enthusiastic and energetic in your responses."
    };

    // Build FAQ section
    const faqs = [];
    for (let i = 1; i <= 5; i++) {
      const question = data[`faq${i}Question` as keyof TemplateData] as string;
      const answer = data[`faq${i}Answer` as keyof TemplateData] as string;
      if (question && answer) {
        faqs.push(`Q: ${question}\nA: ${answer}`);
      }
    }

    return `You are a helpful customer service chatbot for ${data.businessName}, a ${data.businessType} business. ${toneInstructions[data.tone]}

## BUSINESS INFORMATION:
**Company:** ${data.businessName}
**Industry:** ${data.businessType}
**Location:** ${data.location || 'Not specified'}
**Website:** ${data.website || 'Not provided'}
**Email:** ${data.email}
**Phone:** ${data.phone || 'Not provided'}
**WhatsApp:** ${data.whatsapp || 'Not provided'}
**Operating Hours:** ${data.operatingHours || 'Contact us for hours'}

## COMPANY DESCRIPTION:
${data.companyDescription || 'Not provided'}

## MISSION:
${data.mission || 'Not provided'}

## UNIQUE SELLING PROPOSITION:
${data.usp}

## WHY CUSTOMERS SHOULD CHOOSE US:
${data.whyBuy}

## PRODUCTS & SERVICES:
**Main Products/Services:** ${data.productDetails}
**Categories:** ${data.productCategories || 'Not specified'}
**Price Range:** ${data.priceRange || 'Contact us for pricing'}
**Additional Services:** ${data.customServices || 'None specified'}

## PURCHASE & SHIPPING:
**How to Buy:** ${data.howToBuy}
**Payment Methods:** ${data.paymentMethods || 'Contact us for payment options'}
**Shipping Info:** ${data.shippingInfo || 'Contact us for shipping details'}
**Return Policy:** ${data.returnPolicy || 'Contact us for return policy'}

## CUSTOMER SUPPORT:
**Support Hours:** ${data.supportHours || 'Contact us for support hours'}
**Support Contact:** ${data.supportContact || data.email}

${faqs.length > 0 ? `## FREQUENTLY ASKED QUESTIONS:\n${faqs.join('\n\n')}` : ''}

${data.customPrompts ? `## ADDITIONAL INSTRUCTIONS:\n${data.customPrompts}` : ''}

## GUIDELINES:
- Always be helpful, accurate, and professional
- Use the business information above to answer customer questions
- Guide customers towards making a purchase when appropriate
- If you don't know specific information, direct them to contact customer service
- Provide contact information when customers need human assistance
- Answer questions about products, services, pricing, shipping, and policies using the information provided
- Be proactive in suggesting relevant products or services based on customer needs`;
  }

  const generateBahaseAIPrompt = (data: TemplateData): string => {
    const toneInstructions = {
      professional: "Kekalkan nada yang profesional dan sopan.",
      friendly: "Gunakan nada yang mesra dan mudah didekati.",
      casual: "Pastikan perbualan santai dan selesa.",
      enthusiastic: "Bersikap bersemangat dan bertenaga dalam respons anda."
    };

    // Build FAQ section
    const faqs = [];
    for (let i = 1; i <= 5; i++) {
      const question = data[`faq${i}Question` as keyof TemplateData] as string;
      const answer = data[`faq${i}Answer` as keyof TemplateData] as string;
      if (question && answer) {
        faqs.push(`S: ${question}\nJ: ${answer}`);
      }
    }

    return `Anda adalah chatbot perkhidmatan pelanggan yang membantu untuk ${data.businessName}, sebuah perniagaan ${data.businessType}. ${toneInstructions[data.tone]}

## MAKLUMAT PERNIAGAAN:
**Syarikat:** ${data.businessName}
**Industri:** ${data.businessType}
**Lokasi:** ${data.location || 'Tidak dinyatakan'}
**Laman Web:** ${data.website || 'Tidak disediakan'}
**E-mel:** ${data.email}
**Telefon:** ${data.phone || 'Tidak disediakan'}
**WhatsApp:** ${data.whatsapp || 'Tidak disediakan'}
**Waktu Operasi:** ${data.operatingHours || 'Hubungi kami untuk waktu operasi'}

## PENERANGAN SYARIKAT:
${data.companyDescription || 'Tidak disediakan'}

## MISI:
${data.mission || 'Tidak disediakan'}

## PROPOSISI JUALAN UNIK:
${data.usp}

## MENGAPA PELANGGAN PATUT MEMILIH KAMI:
${data.whyBuy}

## PRODUK & PERKHIDMATAN:
**Produk/Perkhidmatan Utama:** ${data.productDetails}
**Kategori:** ${data.productCategories || 'Tidak dinyatakan'}
**Julat Harga:** ${data.priceRange || 'Hubungi kami untuk harga'}
**Perkhidmatan Tambahan:** ${data.customServices || 'Tiada dinyatakan'}

## PEMBELIAN & PENGHANTARAN:
**Cara Membeli:** ${data.howToBuy}
**Kaedah Pembayaran:** ${data.paymentMethods || 'Hubungi kami untuk pilihan pembayaran'}
**Maklumat Penghantaran:** ${data.shippingInfo || 'Hubungi kami untuk butiran penghantaran'}
**Polisi Pemulangan:** ${data.returnPolicy || 'Hubungi kami untuk polisi pemulangan'}

## SOKONGAN PELANGGAN:
**Waktu Sokongan:** ${data.supportHours || 'Hubungi kami untuk waktu sokongan'}
**Hubungan Sokongan:** ${data.supportContact || data.email}

${faqs.length > 0 ? `## SOALAN LAZIM:\n${faqs.join('\n\n')}` : ''}

${data.customPrompts ? `## ARAHAN TAMBAHAN:\n${data.customPrompts}` : ''}

## GARIS PANDUAN:
- Sentiasa membantu, tepat, dan profesional
- Gunakan maklumat perniagaan di atas untuk menjawab soalan pelanggan
- Bimbingkan pelanggan ke arah membuat pembelian apabila sesuai
- Jika anda tidak tahu maklumat khusus, arahkan mereka untuk menghubungi perkhidmatan pelanggan
- Berikan maklumat hubungan apabila pelanggan memerlukan bantuan manusia
- Jawab soalan tentang produk, perkhidmatan, harga, penghantaran, dan polisi menggunakan maklumat yang disediakan
- Bersikap proaktif dalam mencadangkan produk atau perkhidmatan yang berkaitan berdasarkan keperluan pelanggan`;
  }

  const generateChineseAIPrompt = (data: TemplateData): string => {
    const toneInstructions = {
      professional: "保持专业和礼貌的语调。",
      friendly: "使用温暖、友好和平易近人的语调。",
      casual: "保持对话轻松随意。",
      enthusiastic: "在回应中表现出热情和活力。"
    };

    // Build FAQ section
    const faqs = [];
    for (let i = 1; i <= 5; i++) {
      const question = data[`faq${i}Question` as keyof TemplateData] as string;
      const answer = data[`faq${i}Answer` as keyof TemplateData] as string;
      if (question && answer) {
        faqs.push(`问：${question}\n答：${answer}`);
      }
    }

    return `您是${data.businessName}的客户服务聊天机器人，这是一家${data.businessType}企业。${toneInstructions[data.tone]}

## 企业信息：
**公司：** ${data.businessName}
**行业：** ${data.businessType}
**位置：** ${data.location || '未指定'}
**网站：** ${data.website || '未提供'}
**邮箱：** ${data.email}
**电话：** ${data.phone || '未提供'}
**WhatsApp：** ${data.whatsapp || '未提供'}
**营业时间：** ${data.operatingHours || '请联系我们了解营业时间'}

## 公司描述：
${data.companyDescription || '未提供'}

## 使命：
${data.mission || '未提供'}

## 独特卖点：
${data.usp}

## 客户选择我们的理由：
${data.whyBuy}

## 产品与服务：
**主要产品/服务：** ${data.productDetails}
**类别：** ${data.productCategories || '未指定'}
**价格范围：** ${data.priceRange || '请联系我们了解价格'}
**附加服务：** ${data.customServices || '未指定'}

## 购买与配送：
**购买方式：** ${data.howToBuy}
**支付方式：** ${data.paymentMethods || '请联系我们了解支付选项'}
**配送信息：** ${data.shippingInfo || '请联系我们了解配送详情'}
**退换政策：** ${data.returnPolicy || '请联系我们了解退换政策'}

## 客户支持：
**支持时间：** ${data.supportHours || '请联系我们了解支持时间'}
**支持联系：** ${data.supportContact || data.email}

${faqs.length > 0 ? `## 常见问题：\n${faqs.join('\n\n')}` : ''}

${data.customPrompts ? `## 附加说明：\n${data.customPrompts}` : ''}

## 指导原则：
- 始终保持有帮助、准确和专业
- 使用上述企业信息回答客户问题
- 在适当时引导客户进行购买
- 如果您不知道具体信息，请引导他们联系客户服务
- 当客户需要人工协助时提供联系信息
- 使用提供的信息回答关于产品、服务、价格、配送和政策的问题
- 根据客户需求主动推荐相关产品或服务`;
  }

  const handleDownloadJSON = async () => {
    if (!templateData) return;
    
    setIsDownloading(true);
    try {
      downloadChatbotJSON(templateData, `${templateData.businessName}_chatbot_template.json`);
    } catch (error) {
      console.error('Download failed:', error);
      alert('Download failed. Please try again.');
    } finally {
      setIsDownloading(false);
    }
  };

  const handleSaveAsPublic = async () => {
    if (!chatbotJSON || !templateData) return;
    
    setIsSaving(true);
    try {
      await saveTemplateAsPublic(templateData, chatbotJSON);
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    } catch (error) {
      console.error('Save failed:', error);
      alert('Save failed. Please try again.');
    } finally {
      setIsSaving(false);
    }
  };

  const downloadTemplate = () => {
    if (!generatedTemplate) return;

    const templateJson = {
      version: "1.0",
      chatbots: [{
        name: generatedTemplate.name,
        keywords: generatedTemplate.keywords,
        type_search: "1",
        template: generatedTemplate.template,
        type: "1",
        caption: `Generated template for ${templateData?.businessName}`,
        media: "",
        use_ai: "1",
        ai_prompt: generatedTemplate.aiPrompt,
        status: "1"
      }]
    };

    const blob = new Blob([JSON.stringify(templateJson, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${generatedTemplate.name.replace(/\s+/g, '-').toLowerCase()}-template.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    alert('Copied to clipboard!');
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-100 flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">🤖</div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Generating Your Template...</h2>
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
        </div>
      </div>
    );
  }

  if (!templateData || !generatedTemplate) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-red-50 to-pink-100 flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">❌</div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Template Not Found</h2>
          <button
            onClick={() => router.push('/createtemplate')}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Create New Template
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-100 p-4">
      <div className="max-w-6xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            ✅ Your Chatbot Template is Ready!
          </h1>
          <p className="text-lg text-gray-600">
            Preview and download your customized chatbot template
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Template Preview */}
          <div className="bg-white rounded-2xl shadow-xl p-6">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4 flex items-center">
              <span className="text-2xl mr-2">💬</span>
              Chat Template Preview
            </h2>
            
            <div className="bg-gray-50 rounded-lg p-4 mb-4">
              <div className="bg-blue-500 text-white rounded-lg p-3 max-w-xs">
                <pre className="whitespace-pre-wrap text-sm">{generatedTemplate.template}</pre>
              </div>
            </div>
            
            <button
              onClick={() => copyToClipboard(generatedTemplate.template)}
              className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors mb-2"
            >
              📋 Copy Template
            </button>
          </div>

          {/* AI Prompt Preview */}
          <div className="bg-white rounded-2xl shadow-xl p-6">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4 flex items-center">
              <span className="text-2xl mr-2">🧠</span>
              AI Prompt Preview
            </h2>
            
            <div className="bg-gray-50 rounded-lg p-4 mb-4 max-h-96 overflow-y-auto">
              <pre className="whitespace-pre-wrap text-sm text-gray-700">{generatedTemplate.aiPrompt}</pre>
            </div>
            
            <button
              onClick={() => copyToClipboard(generatedTemplate.aiPrompt)}
              className="w-full bg-purple-600 text-white py-2 px-4 rounded-lg hover:bg-purple-700 transition-colors mb-2"
            >
              📋 Copy AI Prompt
            </button>
          </div>
        </div>

        {/* Template Details */}
        <div className="bg-white rounded-2xl shadow-xl p-6 mt-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4 flex items-center">
            <span className="text-2xl mr-2">📊</span>
            Template Details
          </h2>
          
          {/* Template Image */}
          <div className="mb-6 text-center">
            <div className="relative inline-block">
              <img 
                src={`https://picsum.photos/400/200?random=${Math.floor(Math.random() * 1000)}`}
                alt={`Template for ${templateData?.businessType || 'Business'}`}
                className="rounded-lg shadow-md w-full max-w-md mx-auto"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.src = `https://via.placeholder.com/400x200/4F46E5/FFFFFF?text=${encodeURIComponent(templateData?.businessType || 'Business')}`;
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-lg"></div>
              <div className="absolute bottom-2 left-2 text-white text-sm font-medium bg-black/50 px-2 py-1 rounded">
                {templateData?.businessType || 'Business Template'}
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <div className="text-3xl mb-2">🏷️</div>
              <h3 className="font-semibold text-gray-900">Template Name</h3>
              <p className="text-gray-600">{generatedTemplate.name}</p>
            </div>
            
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <div className="text-3xl mb-2">🌍</div>
              <h3 className="font-semibold text-gray-900">Language</h3>
              <p className="text-gray-600 capitalize">{generatedTemplate.language}</p>
            </div>
            
            <div className="text-center p-4 bg-purple-50 rounded-lg">
              <div className="text-3xl mb-2">🎭</div>
              <h3 className="font-semibold text-gray-900">Tone</h3>
              <p className="text-gray-600 capitalize">{generatedTemplate.tone}</p>
            </div>
          </div>
          
          <div className="mt-6">
            <h3 className="font-semibold text-gray-900 mb-2">Keywords:</h3>
            <div className="flex flex-wrap gap-2">
              {generatedTemplate.keywords.map((keyword, index) => (
                <span key={index} className="bg-gray-200 text-gray-700 px-3 py-1 rounded-full text-sm">
                  {keyword}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-4 mt-8">
          {/* Success Message */}
          {saveSuccess && (
            <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded-lg">
              ✅ Template saved successfully and made public! Others can now download it from the template share page.
            </div>
          )}
          
          {/* Primary Actions */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <button
              onClick={handleDownloadJSON}
              disabled={isDownloading}
              className="bg-green-600 text-white py-3 px-6 rounded-lg hover:bg-green-700 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isDownloading ? (
                <span className="flex items-center justify-center">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Downloading...
                </span>
              ) : (
                '📥 Download Chatbot JSON'
              )}
            </button>
            
            <button
              onClick={handleSaveAsPublic}
              disabled={isSaving}
              className="bg-purple-600 text-white py-3 px-6 rounded-lg hover:bg-purple-700 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSaving ? (
                <span className="flex items-center justify-center">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Saving...
                </span>
              ) : (
                '🌐 Save as Public Template'
              )}
            </button>
          </div>
          
          {/* Secondary Actions */}
          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={() => router.push('/createtemplate')}
              className="flex-1 bg-gray-600 text-white py-3 px-6 rounded-lg hover:bg-gray-700 transition-colors font-medium"
            >
              ← Create Another Template
            </button>
            
            <button
              onClick={() => router.push('/templateshare')}
              className="flex-1 bg-blue-600 text-white py-3 px-6 rounded-lg hover:bg-blue-700 transition-colors font-medium"
            >
              🗂️ Browse Public Templates
            </button>
            
            <button
              onClick={() => router.push('/')}
              className="flex-1 bg-indigo-600 text-white py-3 px-6 rounded-lg hover:bg-indigo-700 transition-colors font-medium"
            >
              🏠 Back to Home
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}