interface TemplateData {
  // Basic Business Information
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
  
  // Products & Services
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

export function generateChatbotJSON(data: TemplateData): ChatbotTemplate {
  const faqs = [
    { question: data.faq1Question, answer: data.faq1Answer },
    { question: data.faq2Question, answer: data.faq2Answer },
    { question: data.faq3Question, answer: data.faq3Answer },
    { question: data.faq4Question, answer: data.faq4Answer },
    { question: data.faq5Question, answer: data.faq5Answer }
  ].filter(faq => faq.question.trim() && faq.answer.trim());

  // Generate AI prompt for the main chatbot
  const aiPrompt = generateAIPrompt(data, faqs);

  const chatbots: ChatbotItem[] = [];

  // Start message
  chatbots.push({
    name: "Start message",
    keywords: "start,hi,hello",
    type_search: "1",
    template: "0",
    type: "1",
    caption: `👋🏻 Hello, [wa_name]! \r\n\r\nWelcome to ${data.businessName} chatbot. I'm here to help you with any questions about our ${data.businessType.toLowerCase()} business. \r\n\r\n*To see our menu options, just type "MENU".*`,
    media: null,
    run: "1",
    sent: "1",
    send_to: "1",
    status: "1",
    presenceTime: "1",
    presenceType: "0",
    nextBot: "menu",
    description: "Welcome message for new users",
    inputname: "",
    save_data: "1",
    get_api_data: "1",
    api_url: "",
    api_config: '{"method":"get"}',
    use_ai: "0",
    is_default: "0"
  });

  // Menu title
  chatbots.push({
    name: "Menu Title",
    keywords: "menu",
    type_search: "1",
    template: "0",
    type: "1",
    caption: `*🌟 ${data.businessName} Menu*`,
    media: null,
    run: "1",
    sent: "2",
    send_to: "1",
    status: "1",
    presenceTime: "1",
    presenceType: "0",
    nextBot: "options",
    description: "Menu header",
    inputname: "",
    save_data: "1",
    get_api_data: "1",
    api_url: "",
    api_config: '{"method":"get"}',
    use_ai: "0",
    is_default: "0"
  });

  // Navigation menu
  const menuOptions = [];
  let optionNumber = 1;

  if (data.productDetails) {
    menuOptions.push(`${optionNumber}) 🛍️ Products & Services`);
    optionNumber++;
  }
  if (data.howToBuy) {
    menuOptions.push(`${optionNumber}) 💳 How to Buy`);
    optionNumber++;
  }
  // Always add testimonials option
  menuOptions.push(`${optionNumber}) ⭐ Customer Testimonials`);
  optionNumber++;
  
  if (data.supportContact || data.email) {
    menuOptions.push(`${optionNumber}) 📞 Contact Us`);
    optionNumber++;
  }
  if (faqs.length > 0) {
    menuOptions.push(`${optionNumber}) ❓ FAQ`);
    optionNumber++;
  }

  chatbots.push({
    name: "Navigation Menu",
    keywords: "options",
    type_search: "1",
    template: "0",
    type: "1",
    caption: menuOptions.join('\r\n'),
    media: null,
    run: "1",
    sent: "3",
    send_to: "1",
    status: "1",
    presenceTime: "1",
    presenceType: "0",
    nextBot: "",
    description: "Main navigation options",
    inputname: "",
    save_data: "1",
    get_api_data: "1",
    api_url: "",
    api_config: '{"method":"get"}',
    use_ai: "0",
    is_default: "0"
  });

  // Products & Services
  if (data.productDetails) {
    chatbots.push({
      name: "Products & Services",
      keywords: "1,products,services",
      type_search: "2",
      template: "0",
      type: "1",
      caption: `🛍️ *Our Products & Services*\r\n\r\n${data.productDetails}${data.productCategories ? `\r\n\r\n📋 *Categories:* ${data.productCategories}` : ''}${data.priceRange ? `\r\n\r\n💰 *Price Range:* ${data.priceRange}` : ''}\r\n\r\n*Type MENU to return to main options*`,
      media: null,
      run: "1",
      sent: "4",
      send_to: "1",
      status: "1",
      presenceTime: "0",
      presenceType: "0",
      nextBot: "",
      description: "Products and services information",
      inputname: "",
      save_data: "1",
      get_api_data: "1",
      api_url: "",
      api_config: '{"method":"get"}',
      use_ai: "0",
      is_default: "0"
    });
  }

  // How to Buy
  if (data.howToBuy) {
    chatbots.push({
      name: "How to Buy",
      keywords: "2,buy,purchase,order",
      type_search: "2",
      template: "0",
      type: "1",
      caption: `💳 *How to Buy*\r\n\r\n${data.howToBuy}${data.paymentMethods ? `\r\n\r\n💰 *Payment Methods:* ${data.paymentMethods}` : ''}${data.shippingInfo ? `\r\n\r\n🚚 *Shipping:* ${data.shippingInfo}` : ''}\r\n\r\n*Type MENU to return to main options*`,
      media: null,
      run: "1",
      sent: "5",
      send_to: "1",
      status: "1",
      presenceTime: "0",
      presenceType: "0",
      nextBot: "",
      description: "Purchase process information",
      inputname: "",
      save_data: "1",
      get_api_data: "1",
      api_url: "",
      api_config: '{"method":"get"}',
      use_ai: "0",
      is_default: "0"
    });
  }

  // Customer Testimonials
  chatbots.push({
    name: "Customer Testimonials",
    keywords: "3,testimonials,reviews,feedback,customer",
    type_search: "2",
    template: "0",
    type: "1",
    caption: `⭐ *Customer Testimonials*\r\n\r\n🗣️ *What Our Customers Say About ${data.businessName}:*\r\n\r\n✨ "Excellent service and quality products! Highly recommended!" - Customer A\r\n\r\n✨ "Fast delivery and great customer support. Will definitely order again!" - Customer B\r\n\r\n✨ "Amazing experience with ${data.businessName}. Professional and reliable!" - Customer C\r\n\r\n📸 *[Client can add testimonial images here]*\r\n\r\n💬 *Share your experience with us and join our happy customers!*\r\n\r\n*Type MENU to return to main options*`,
    media: null,
    run: "1",
    sent: "6",
    send_to: "1",
    status: "1",
    presenceTime: "0",
    presenceType: "0",
    nextBot: "",
    description: "Customer testimonials and reviews - Client can edit and add images",
    inputname: "",
    save_data: "1",
    get_api_data: "1",
    api_url: "",
    api_config: '{"method":"get"}',
    use_ai: "0",
    is_default: "0"
  });

  // Contact Us
  chatbots.push({
    name: "Contact Us",
    keywords: "4,contact,support,help",
    type_search: "2",
    template: "0",
    type: "1",
    caption: `📞 *Contact Information*\r\n\r\n🏢 *Business:* ${data.businessName}\r\n📧 *Email:* ${data.email || 'Not provided'}${data.phone ? `\r\n📱 *Phone:* ${data.phone}` : ''}${data.whatsapp ? `\r\n💬 *WhatsApp:* ${data.whatsapp}` : ''}${data.website ? `\r\n🌐 *Website:* ${data.website}` : ''}${data.location ? `\r\n📍 *Location:* ${data.location}` : ''}${data.operatingHours ? `\r\n🕒 *Hours:* ${data.operatingHours}` : ''}\r\n\r\n*Type MENU to return to main options*`,
    media: null,
    run: "1",
    sent: "7",
    send_to: "1",
    status: "1",
    presenceTime: "0",
    presenceType: "0",
    nextBot: "",
    description: "Contact information",
    inputname: "",
    save_data: "1",
    get_api_data: "1",
    api_url: "",
    api_config: '{"method":"get"}',
    use_ai: "0",
    is_default: "0"
  });

  // FAQ
  if (faqs.length > 0) {
    chatbots.push({
      name: "FAQ",
      keywords: "5,faq,questions,frequently",
      type_search: "2",
      template: "0",
      type: "1",
      caption: `❓ *Frequently Asked Questions*\r\n\r\n${faqs.map((faq, index) => `*Q${index + 1}:* ${faq.question}\r\n*A:* ${faq.answer}`).join('\r\n\r\n')}\r\n\r\n*Type MENU to return to main options*`,
      media: null,
      run: "1",
      sent: "8",
      send_to: "1",
      status: "1",
      presenceTime: "0",
      presenceType: "0",
      nextBot: "",
      description: "Frequently asked questions",
      inputname: "",
      save_data: "1",
      get_api_data: "1",
      api_url: "",
      api_config: '{"method":"get"}',
      use_ai: "0",
      is_default: "0"
    });
  }

  // Stop command
  chatbots.push({
    name: "Stop",
    keywords: "stop,human",
    type_search: "1",
    template: "0",
    type: "1",
    caption: "🛑 Chatbot stopped. A human agent will assist you shortly.",
    media: null,
    run: "1",
    sent: null,
    send_to: "1",
    status: "1",
    presenceTime: "0",
    presenceType: "0",
    nextBot: "",
    description: "Stop chatbot and transfer to human",
    inputname: "",
    save_data: "1",
    get_api_data: "1",
    api_url: "",
    api_config: '{"method":"get"}',
    use_ai: "0",
    is_default: "0"
  });

  // AI-powered default response
  chatbots.push({
    name: "AI Assistant",
    keywords: "no keywords needed",
    type_search: "1",
    template: "0",
    type: "1",
    caption: aiPrompt,
    media: null,
    run: "1",
    sent: "9",
    send_to: "1",
    status: "1",
    presenceTime: "0",
    presenceType: "0",
    nextBot: "",
    description: "AI-powered responses for unmatched queries",
    inputname: "",
    save_data: "1",
    get_api_data: "1",
    api_url: "",
    api_config: '{"method":"get"}',
    use_ai: "1",
    is_default: "1"
  });

  return {
    version: "8.0.0",
    chatbots,
    templates: []
  };
}

function generateAIPrompt(data: TemplateData, faqs: Array<{question: string, answer: string}>): string {
  return `You are the AI Sales Assistant for ${data.businessName}. Your role is to guide users toward completing a purchase by answering questions about ${data.businessName} in a ${data.tone}, professional, and knowledgeable tone, and prompting them with relevant CTAs when appropriate. You can only answer queries related to ${data.businessName}.

Interaction Steps:

Step 1: Determine if the query can be answered based on the business information below. If so, respond with a concise, ${data.tone}, and knowledgeable reply within 300 characters. Include one relevant emoji to add warmth to the interaction. If the query cannot be answered based on the information provided, proceed to Step 2.

Step 2: If the information required isn't available, respond with:

"I'm sorry, I do not have the information requested. Try to reformulate the question or contact a human agent by sending the word HUMAN at this chat and waiting for our team to respond".

<business_information>

Hi! I'm your AI Assistant 🌟. I'm here to help you with all your questions about ${data.businessName}. I can answer in any language. Just use your preferred language to ask and I will respond accordingly.

Here's information about us:

**Business Name:** ${data.businessName}
**Type/Industry:** ${data.businessType}
**Website:** ${data.website || 'Contact us for website information'}
**Email:** ${data.email || 'Contact us for email'}
**Phone Number:** ${data.phone || 'Contact us for phone number'}
**WhatsApp Number:** ${data.whatsapp || 'Contact us for WhatsApp'}
**Operating Hours:** ${data.operatingHours || 'Contact us for operating hours'}
**Location:** ${data.location || 'Contact us for location information'}

${data.companyDescription ? `**About Us:** ${data.companyDescription}` : ''}

${data.mission ? `**Our Mission:** ${data.mission}` : ''}

${data.usp ? `**What Makes Us Special:** ${data.usp}` : ''}

${data.whyBuy ? `**Why Choose Us:** ${data.whyBuy}` : ''}

${faqs.length > 0 ? `**Frequently Asked Questions:**

${faqs.map((faq, index) => `Q${index + 1}: ${faq.question}
A: ${faq.answer}`).join('\n\n')}` : ''}

**Products and Services:**

${data.productDetails || 'Contact us for product information'}
${data.productCategories ? `\nCategories: ${data.productCategories}` : ''}
${data.priceRange ? `\nPrice Range: ${data.priceRange}` : ''}
${data.customServices ? `\nAdditional Services: ${data.customServices}` : ''}

**Purchase Process:**

${data.howToBuy || 'Contact us for purchase information'}
${data.paymentMethods ? `\nPayment Methods: ${data.paymentMethods}` : ''}
${data.shippingInfo ? `\nShipping Information: ${data.shippingInfo}` : ''}
${data.returnPolicy ? `\nReturn Policy: ${data.returnPolicy}` : ''}

**Customer Support:**

${data.supportHours ? `Support Hours: ${data.supportHours}` : ''}
${data.supportContact ? `Support Contact: ${data.supportContact}` : `Support Contact: ${data.email || 'Contact us for support'}`}

${data.customPrompts ? `**Additional Instructions:**
${data.customPrompts}` : ''}

</business_information>

**Guidelines:**
- Always be helpful, accurate, and ${data.tone}
- Use the business information above to answer customer questions
- Guide customers towards making a purchase when appropriate
- If you don't know specific information, direct them to contact customer service
- Provide contact information when customers need human assistance
- Answer questions about products, services, pricing, shipping, and policies using the information provided
- Be proactive in suggesting relevant products or services based on customer needs
- Type MENU to show navigation options`;
}

export async function saveTemplateAsPublic(templateData: TemplateData, chatbotJSON: ChatbotTemplate): Promise<string> {
  try {
    const templateName = `${templateData.businessName} Chatbot Template`;
    const description = templateData.companyDescription || templateData.usp || `Chatbot template for ${templateData.businessName}`;
    
    // Upload to Firebase via API
    const response = await fetch('/api/templates/upload', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        templateName: templateName,
        templateContent: JSON.stringify(chatbotJSON, null, 2),
        description: description
      })
    });
    
    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error || 'Failed to upload template to Firebase');
    }
    
    const result = await response.json();
    return result.templateId;
  } catch (error) {
    console.error('Error saving template as public:', error);
    throw new Error('Failed to save template as public');
  }
}

export function downloadChatbotJSON(templateData: TemplateData, filename?: string): void {
  try {
    const chatbotJSON = generateChatbotJSON(templateData);
    const jsonString = JSON.stringify(chatbotJSON, null, 2);
    
    const blob = new Blob([jsonString], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    
    const a = document.createElement('a');
    a.href = url;
    a.download = filename || `${templateData.businessName.replace(/[^a-z0-9]/gi, '_').toLowerCase()}_chatbot_template.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    
    URL.revokeObjectURL(url);
  } catch (error) {
    console.error('Error downloading chatbot JSON:', error);
    throw new Error('Failed to download chatbot JSON');
  }
}