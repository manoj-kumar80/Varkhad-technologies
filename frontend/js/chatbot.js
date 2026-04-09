/* =============================================
   VARKHAD TECHNOLOGIES — AI Chatbot
   Rule-based with smart FAQ responses
   ============================================= */

const chatbotResponses = {
  greeting: {
    triggers: ['hello', 'hi', 'hey', 'good morning', 'good afternoon', 'good evening', 'namaste'],
    response: '👋 Hello! Welcome to Varkhad Technologies! How can I assist you today? You can ask me about our services, pricing, careers, or contact details.'
  },
  services: {
    triggers: ['service', 'services', 'what do you do', 'offer', 'solutions', 'provide'],
    response: '🔧 We offer a wide range of IT services:\n\n• 🌐 Web Development\n• 📱 Mobile App Development\n• 🤖 AI & Machine Learning\n• ☁️ Cloud Solutions & DevOps\n• 🔒 Cybersecurity\n• 📊 Data Analytics\n• 🎨 UI/UX Design\n• 🛒 E-Commerce Solutions\n\nWould you like details on any specific service?'
  },
  webdev: {
    triggers: ['web', 'website', 'react', 'node', 'frontend', 'backend', 'full stack'],
    response: '🌐 Our Web Development team builds:\n\n✅ Custom business websites\n✅ E-Commerce platforms\n✅ React / Next.js SPAs\n✅ Node.js REST APIs\n✅ WordPress & CMS\n\nProjects start from ₹15,000. Want a free consultation?'
  },
  mobile: {
    triggers: ['mobile', 'app', 'android', 'ios', 'flutter', 'react native'],
    response: '📱 We build cross-platform mobile apps using React Native and Flutter.\n\n✅ iOS & Android\n✅ App Store publishing\n✅ Push notifications\n✅ Offline support\n\nMobile app projects start from ₹30,000.'
  },
  ai: {
    triggers: ['ai', 'artificial intelligence', 'machine learning', 'ml', 'chatbot', 'nlp', 'automation'],
    response: '🤖 Our AI/ML services include:\n\n✅ Custom AI chatbots\n✅ Predictive analytics\n✅ Computer vision\n✅ Natural Language Processing\n✅ Business automation\n\nAI solutions are priced based on complexity. Want a free demo?'
  },
  cloud: {
    triggers: ['cloud', 'aws', 'azure', 'devops', 'docker', 'kubernetes', 'hosting'],
    response: '☁️ Our Cloud & DevOps services:\n\n✅ Cloud migration (AWS/Azure/GCP)\n✅ Docker & Kubernetes\n✅ CI/CD pipelines\n✅ 24/7 monitoring\n✅ Auto-scaling infrastructure\n\nLet us optimize your infrastructure!'
  },
  pricing: {
    triggers: ['price', 'pricing', 'cost', 'how much', 'rate', 'fee', 'charge', 'budget', 'package'],
    response: '💰 Our pricing is project-based and competitive:\n\n• Basic Website: ₹10,000 – ₹25,000\n• E-Commerce: ₹25,000 – ₹75,000\n• Mobile App: ₹30,000 – ₹1,00,000+\n• AI Solutions: ₹50,000+\n\n📞 Call us for a custom quote: +91 9935600481'
  },
  contact: {
    triggers: ['contact', 'reach', 'call', 'phone', 'number', 'email', 'address', 'location', 'office'],
    response: '📞 Reach us anytime:\n\n• Phone: +91 9935600481\n• Email: mv4708466@gmail.com\n• WhatsApp: wa.me/919935600481\n• Office: Banpurva Semari Akodha,\n  Karchhana, Prayagraj - 212301\n\n⏰ Mon–Sat: 9 AM – 7 PM'
  },
  whatsapp: {
    triggers: ['whatsapp', 'whats app', 'wp', 'chat'],
    response: '💬 You can chat with us on WhatsApp!\n\n👉 Click the green WhatsApp button on the bottom-left corner, or visit:\nwa.me/919935600481\n\nWe typically respond within 30 minutes.'
  },
  careers: {
    triggers: ['career', 'job', 'jobs', 'hire', 'hiring', 'vacancy', 'apply', 'internship', 'work', 'join'],
    response: '💼 We\'re hiring! Current openings:\n\n• Full Stack Developer (₹4L–8L)\n• AI/ML Engineer (₹6L–12L)\n• UI/UX Designer (₹3L–6L)\n• DevOps Engineer (₹5L–10L)\n• Software Intern (₹5K–10K/month)\n\n👉 Apply at our Careers page!'
  },
  about: {
    triggers: ['about', 'who are you', 'company', 'founded', 'history', 'team', 'varkhad'],
    response: '🏢 Varkhad Technologies Private Limited:\n\n📍 Founded: 2020, Prayagraj\n👥 Team: 10+ experts\n✅ Projects: 50+ completed\n😊 Clients: 30+ satisfied\n\nWe specialize in web, mobile, AI, and cloud solutions. Our mission is to make technology accessible to all businesses!'
  },
  timeline: {
    triggers: ['timeline', 'how long', 'duration', 'delivery', 'days', 'weeks', 'when'],
    response: '⏱️ Typical project timelines:\n\n• Simple website: 7–14 days\n• E-commerce store: 3–6 weeks\n• Mobile app: 6–12 weeks\n• AI solution: 4–8 weeks\n• Enterprise system: 3–6 months\n\nWe follow agile methodology with weekly updates!'
  },
  thanks: {
    triggers: ['thank', 'thanks', 'great', 'awesome', 'perfect', 'wonderful', 'helpful'],
    response: '😊 You\'re so welcome! Is there anything else I can help you with?\n\n👉 Feel free to contact us anytime at +91 9935600481 or visit our Contact page!'
  },
  bye: {
    triggers: ['bye', 'goodbye', 'see you', 'later', 'that\'s all'],
    response: '👋 Goodbye! Have a wonderful day. Don\'t hesitate to reach out if you need anything.\n\nVisit us at: mv4708466@gmail.com 😊'
  }
};

function getBotResponse(userMsg) {
  const msg = userMsg.toLowerCase().trim();

  for (const key in chatbotResponses) {
    const qa = chatbotResponses[key];
    if (qa.triggers.some(t => msg.includes(t))) {
      return qa.response;
    }
  }

  // Default response
  return `🤔 Thanks for your message! I'm not sure about that, but our team can help.\n\n📞 Call: +91 9935600481\n✉️ Email: mv4708466@gmail.com\n💬 WhatsApp: wa.me/919935600481\n\nOr browse our website for more info!`;
}

function addMessage(text, type) {
  const container = document.getElementById('chatMessages');
  if (!container) return;

  // Hide quick buttons after first user message
  if (type === 'user') {
    const qb = document.getElementById('quickBtns');
    if (qb) qb.style.display = 'none';
  }

  const msg = document.createElement('div');
  msg.className = `chat-msg ${type}`;
  msg.textContent = text;
  container.appendChild(msg);
  container.scrollTop = container.scrollHeight;
}

function addTypingIndicator() {
  const container = document.getElementById('chatMessages');
  const typing = document.createElement('div');
  typing.className = 'chat-msg bot';
  typing.id = 'typingIndicator';
  typing.textContent = '⌛ VarkhAI is typing...';
  container.appendChild(typing);
  container.scrollTop = container.scrollHeight;
  return typing;
}

function sendChat() {
  const input = document.getElementById('chatInput');
  if (!input || !input.value.trim()) return;

  const userText = input.value.trim();
  input.value = '';

  addMessage(userText, 'user');
  const typing = addTypingIndicator();

  setTimeout(() => {
    typing.remove();
    const response = getBotResponse(userText);
    addMessage(response, 'bot');
  }, 800 + Math.random() * 600);
}

function quickChat(topic) {
  const input = document.getElementById('chatInput');
  if (input) input.value = topic;
  sendChat();
}
