
import React, { useState, useRef, useEffect } from 'react';
import { Message, AIResponse, CustomerDetails, Lead } from './types';
import { processUserRequest } from './services/geminiService';
import { saveLead } from './services/storage';
import { ChatBubble } from './components/ChatBubble';
import { QuotationCard } from './components/QuotationCard';
import { LeadForm } from './components/LeadForm';
import { AdminDashboard } from './components/AdminDashboard';
import { AdminLogin } from './components/AdminLogin';
import { translations, Language } from './utils/translations';
import { 
  Send, 
  Zap, 
  MessageSquare, 
  ArrowRight, 
  Layout, 
  Code, 
  Smartphone,
  Menu,
  X,
  Globe,
  Lock
} from 'lucide-react';

// --- LANDING PAGE COMPONENTS ---

const Navbar = ({ onStartEstimate, language, setLanguage }: { onStartEstimate: () => void, language: Language, setLanguage: (l: Language) => void }) => {
  const [isOpen, setIsOpen] = useState(false);
  const t = translations[language];

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsOpen(false);
    }
  };

  return (
    <nav className="fixed w-full z-50 glass-nav border-b border-slate-200/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.location.reload()}>
            <div className="bg-indigo-600 p-2 rounded-lg transform rotate-3 hover:rotate-0 transition-all">
              <Zap className="text-white" size={24} />
            </div>
            <span className="text-2xl font-bold text-slate-900 tracking-tight">Eastbox<span className="text-indigo-600">.</span></span>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <a 
              href="#services" 
              onClick={(e) => scrollToSection(e, 'services')}
              className="text-slate-600 hover:text-indigo-600 font-medium transition-colors"
            >
              {t.nav.services}
            </a>
            <a 
              href="#process" 
              onClick={(e) => scrollToSection(e, 'process')}
              className="text-slate-600 hover:text-indigo-600 font-medium transition-colors"
            >
              {t.nav.process}
            </a>
            
            {/* Language Toggle */}
            <button 
              onClick={() => setLanguage(language === 'en' ? 'ms' : 'en')}
              className="flex items-center gap-1.5 text-slate-600 hover:text-indigo-600 font-medium px-2 py-1 rounded-md hover:bg-slate-100 transition-colors"
            >
              <Globe size={18} />
              <span className="uppercase text-sm">{language}</span>
            </button>

            <button 
              onClick={onStartEstimate}
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2.5 rounded-full font-medium transition-all shadow-lg hover:shadow-indigo-500/30 flex items-center gap-2"
            >
              {t.nav.getQuote} <ArrowRight size={16} />
            </button>
          </div>

          <div className="md:hidden flex items-center gap-4">
             {/* Language Toggle Mobile */}
            <button 
              onClick={() => setLanguage(language === 'en' ? 'ms' : 'en')}
              className="flex items-center gap-1.5 text-slate-600 font-medium border border-slate-200 px-2 py-1 rounded-lg"
            >
              <Globe size={18} />
              <span className="uppercase text-sm">{language}</span>
            </button>
            <button onClick={() => setIsOpen(!isOpen)} className="text-slate-600">
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>
      
      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 px-4 py-4 space-y-4 shadow-lg">
          <a 
            href="#services" 
            onClick={(e) => scrollToSection(e, 'services')} 
            className="block text-slate-600 font-medium"
          >
            {t.nav.services}
          </a>
          <a 
            href="#process" 
            onClick={(e) => scrollToSection(e, 'process')} 
            className="block text-slate-600 font-medium"
          >
            {t.nav.process}
          </a>
          <button 
            onClick={() => {
              onStartEstimate();
              setIsOpen(false);
            }}
            className="w-full bg-indigo-600 text-white px-6 py-3 rounded-lg font-medium"
          >
            {t.nav.instantQuote}
          </button>
        </div>
      )}
    </nav>
  );
};

const Hero = ({ onStartEstimate, language }: { onStartEstimate: () => void, language: Language }) => {
  const t = translations[language];
  return (
    <section className="pt-32 pb-20 md:pt-48 md:pb-32 px-4 overflow-hidden relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-indigo-100/50 rounded-full blur-3xl -z-10 opacity-60"></div>
      
      <div className="max-w-4xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-full shadow-sm mb-8 animate-fade-in-up">
          <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
          <span className="text-sm font-semibold text-slate-600 tracking-wide uppercase">{t.hero.available}</span>
        </div>
        
        <h1 className="text-5xl md:text-7xl font-bold text-slate-900 leading-[1.1] mb-8 tracking-tight">
          {t.hero.headline} <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">{t.hero.headlineHighlight}</span>
        </h1>
        
        <p className="text-xl md:text-2xl text-slate-600 mb-10 max-w-2xl mx-auto leading-relaxed">
          {t.hero.subhead}
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button 
            onClick={onStartEstimate}
            className="w-full sm:w-auto px-8 py-4 bg-slate-900 hover:bg-indigo-600 text-white text-lg font-semibold rounded-xl transition-all shadow-xl hover:shadow-2xl hover:-translate-y-1 flex items-center justify-center gap-2"
          >
            <Zap size={20} />
            {t.hero.ctaPrimary}
          </button>
          <a 
            href="https://wa.me/60122211478"
            target="_blank"
            rel="noreferrer"
            className="w-full sm:w-auto px-8 py-4 bg-white hover:bg-slate-50 text-slate-900 border border-slate-200 text-lg font-semibold rounded-xl transition-all flex items-center justify-center gap-2"
          >
            {t.hero.ctaSecondary}
          </a>
        </div>
        
        <p className="mt-6 text-sm text-slate-400">
          {t.hero.trust}
        </p>
      </div>
    </section>
  );
};

const Features = ({ language }: { language: Language }) => {
  const t = translations[language];
  const featureIcons = [
    <Layout className="text-indigo-600" size={32} />,
    <Smartphone className="text-indigo-600" size={32} />,
    <Code className="text-indigo-600" size={32} />
  ];

  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">{t.features.title}</h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">{t.features.subtitle}</p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {t.features.items.map((f, i) => (
            <div key={i} className="p-8 rounded-2xl bg-slate-50 border border-slate-100 hover:border-indigo-100 hover:shadow-xl hover:shadow-indigo-100/50 transition-all duration-300 group">
              <div className="bg-white w-16 h-16 rounded-xl flex items-center justify-center shadow-sm mb-6 group-hover:scale-110 transition-transform">
                {featureIcons[i]}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{f.title}</h3>
              <p className="text-slate-600 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Footer = ({ language, onOpenAdmin }: { language: Language, onOpenAdmin: () => void }) => {
  const t = translations[language];
  const [activeModal, setActiveModal] = useState<'privacy' | 'terms' | null>(null);

  return (
    <footer className="bg-slate-900 text-slate-400 py-12 border-t border-slate-800 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        <div>
          <span className="text-2xl font-bold text-white tracking-tight">Eastbox<span className="text-indigo-500">.</span></span>
        </div>
        <div className="flex gap-6 text-sm">
          <button onClick={() => setActiveModal('privacy')} className="hover:text-white transition-colors">{t.footer.privacy}</button>
          <button onClick={() => setActiveModal('terms')} className="hover:text-white transition-colors">{t.footer.terms}</button>
          <a href="https://wa.me/60122211478" className="hover:text-white transition-colors">{t.footer.whatsapp}</a>
        </div>
        <div className="flex items-center gap-4 text-sm">
          <span>© 2026 Eastbox Web Studio.(CA0294632-T)</span>
        </div>
      </div>

      {/* Modal */}
      {activeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm" onClick={() => setActiveModal(null)}>
          <div className="bg-white rounded-2xl p-8 max-w-2xl w-full max-h-[80vh] overflow-y-auto shadow-2xl" onClick={e => e.stopPropagation()}>
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-bold text-slate-900">
                {activeModal === 'privacy' ? t.footer.privacy : t.footer.terms}
              </h3>
              <button onClick={() => setActiveModal(null)} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
                <X size={24} className="text-slate-500" />
              </button>
            </div>
            <div className="prose prose-slate text-slate-600">
              {activeModal === 'privacy' ? (
                <div className="space-y-4">
                  <p>At Eastbox Web Studio, we take your privacy seriously. This Privacy Policy explains how we collect, use, and protect your personal information.</p>
                  
                  <h4 className="font-bold text-slate-900">1. Information We Collect</h4>
                  <p>We collect information you provide directly to us, such as when you request a quote, fill out a form, or communicate with us via WhatsApp or email.</p>
                  
                  <h4 className="font-bold text-slate-900">2. How We Use Your Information</h4>
                  <p>We use your information to provide, maintain, and improve our services, communicate with you, and process your requests. We do not sell your personal data to third parties.</p>
                  
                  <h4 className="font-bold text-slate-900">3. Data Security</h4>
                  <p>We implement appropriate technical and organizational measures to protect your personal data against unauthorized access, alteration, disclosure, or destruction.</p>
                  
                  <h4 className="font-bold text-slate-900">4. Contact Us</h4>
                  <p>If you have any questions about this Privacy Policy, please contact us at aizat@eastbox.com.my.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  <p>Welcome to Eastbox Web Studio. By accessing or using our website and services, you agree to be bound by these Terms of Service.</p>
                  
                  <h4 className="font-bold text-slate-900">1. Services</h4>
                  <p>We provide web design, development, and related digital services. All services are subject to a separate service agreement or quotation.</p>
                  
                  <h4 className="font-bold text-slate-900">2. Intellectual Property</h4>
                  <p>Unless otherwise stated, Eastbox Web Studio and/or its licensors own the intellectual property rights for all material on Eastbox Web Studio. All intellectual property rights are reserved.</p>
                  
                  <h4 className="font-bold text-slate-900">3. Limitation of Liability</h4>
                  <p>To the fullest extent permitted by law, Eastbox Web Studio shall not be liable for any indirect, incidental, special, consequential, or punitive damages, or any loss of profits or revenues.</p>
                  
                  <h4 className="font-bold text-slate-900">4. Governing Law</h4>
                  <p>These Terms shall be governed and construed in accordance with the laws of Malaysia, without regard to its conflict of law provisions.</p>
                </div>
              )}
            </div>
            <div className="mt-8 flex justify-end">
              <button 
                onClick={() => setActiveModal(null)}
                className="px-6 py-2 bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
};

// --- CHAT APPLICATION COMPONENT ---

function App() {
  const [view, setView] = useState<'landing' | 'chat' | 'admin'>('landing');
  const [language, setLanguage] = useState<Language>('en');
  const [adminAuthCode, setAdminAuthCode] = useState<string | null>(null);
  
  // Chat State
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  
  // Lead Capture State
  const [leadCaptured, setLeadCaptured] = useState(false);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Check for hidden admin access
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('portal') === 'eastbox-admin') {
      setView('admin');
      // Clean up URL
      window.history.replaceState({}, '', window.location.pathname);
    }
  }, []);

  // Initialize chat message based on language
  useEffect(() => {
    if (messages.length === 0) {
      setMessages([{
        role: 'assistant',
        timestamp: Date.now(),
        content: {
          status: 'NEEDS_INFO',
          message: translations[language].chat.welcomeMessage,
          questions: []
        } as AIResponse
      }]);
    }
  }, [language, messages.length]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading, view]);

  const handleSendMessage = async () => {
    if (!input.trim() || loading) return;

    const userText = input.trim();
    setInput('');

    const userMessage: Message = {
      role: 'user',
      content: userText,
      timestamp: Date.now()
    };
    
    const newHistory = [...messages, userMessage];
    setMessages(newHistory);
    setLoading(true);

    try {
      const apiHistory = newHistory.map(m => ({
        role: m.role,
        content: typeof m.content === 'string' 
          ? m.content 
          : JSON.stringify(m.content) 
      }));

      // Pass language to service
      const aiResponseData = await processUserRequest(apiHistory, language);

      const aiMessage: Message = {
        role: 'assistant',
        content: aiResponseData,
        timestamp: Date.now()
      };

      setMessages(prev => [...prev, aiMessage]);

    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, {
        role: 'assistant',
        timestamp: Date.now(),
        content: {
          status: 'NEEDS_INFO',
          message: translations[language].chat.errorMessage
        } as AIResponse
      }]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleLeadSubmit = async (details: CustomerDetails) => {
    const lastMessage = messages[messages.length - 1];
    const lastAiResponse = lastMessage?.role === 'assistant' ? (lastMessage.content as AIResponse) : null;
    
    if (lastAiResponse?.quotation) {
      const newLead: Lead = {
        id: crypto.randomUUID(), // Use secure random UUID
        customer: details,
        quotation: lastAiResponse.quotation,
        createdAt: Date.now(),
        status: 'new'
      };
      
      // We don't await this strictly to keep UI snappy, but in production, we might want to handle error
      saveLead(newLead).catch(console.error);
      setLeadCaptured(true);
    }
  };

  const t = translations[language];
  const lastMessage = messages[messages.length - 1];
  const lastAiResponse = lastMessage?.role === 'assistant' ? (lastMessage.content as AIResponse) : null;
  const activeQuotation = (lastAiResponse?.status === 'COMPLETE' && lastAiResponse.quotation) || null;
  const isComplete = !!activeQuotation;

  // --- VIEW RENDERING LOGIC ---

  if (view === 'admin') {
    if (!adminAuthCode) {
      return (
        <AdminLogin 
          language={language} 
          onLogin={(code) => setAdminAuthCode(code)} 
          onBack={() => setView('landing')} 
        />
      );
    }
    return <AdminDashboard language={language} onBack={() => setView('landing')} authCode={adminAuthCode} />;
  }

  // Render Landing Page if chat is not active
  if (view === 'landing') {
    return (
      <div className="min-h-screen bg-slate-50 font-sans">
        <Navbar onStartEstimate={() => setView('chat')} language={language} setLanguage={setLanguage} />
        <Hero onStartEstimate={() => setView('chat')} language={language} />
        <Features language={language} />
        
        {/* Simple Process Section */}
        <section id="process" className="py-20 bg-white border-t border-slate-200">
           <div className="max-w-4xl mx-auto px-4 text-center">
             <h2 className="text-3xl font-bold text-slate-900 mb-12">{t.process.title}</h2>
             <div className="flex flex-col md:flex-row justify-between items-center relative">
                {/* Connecting Line */}
                <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-slate-200 -z-10 -translate-y-1/2"></div>
                
                {t.process.steps.map((item, idx) => (
                  <div key={idx} className="flex flex-col items-center bg-white p-4 z-10">
                    <div className="w-12 h-12 bg-indigo-600 text-white rounded-full flex items-center justify-center font-bold text-lg mb-4 shadow-lg shadow-indigo-200">
                      {item.step}
                    </div>
                    <h4 className="font-bold text-slate-900">{item.title}</h4>
                  </div>
                ))}
             </div>
           </div>
        </section>

        <Footer language={language} onOpenAdmin={() => setView('admin')} />
      </div>
    );
  }

  // Render Chat Interface
  return (
    <div className="flex flex-col h-screen bg-slate-100">
      {/* Chat Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10 shadow-sm">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <button 
              onClick={() => setView('landing')}
              className="mr-2 p-1 hover:bg-slate-100 rounded-full text-slate-500 transition-colors"
            >
              <ArrowRight className="rotate-180" size={20} />
            </button>
            <div className="bg-indigo-600 p-2 rounded-lg">
              <Zap className="text-white" size={20} />
            </div>
            <div>
              <h1 className="text-lg font-bold text-slate-900 tracking-tight">{t.chat.headerTitle}</h1>
              <p className="text-xs text-green-600 font-medium flex items-center gap-1">
                <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>
                {t.chat.online}
              </p>
            </div>
          </div>
          {/* In-Chat Language Toggle */}
          <button 
              onClick={() => setLanguage(language === 'en' ? 'ms' : 'en')}
              className="flex items-center gap-1.5 text-slate-600 hover:text-indigo-600 font-medium px-2 py-1 rounded-md hover:bg-slate-50 transition-colors border border-slate-200"
            >
              <Globe size={18} />
              <span className="uppercase text-sm">{language}</span>
            </button>
        </div>
      </header>

      {/* Chat Area */}
      <main className="flex-1 overflow-y-auto p-4 md:p-6 scrollbar-hide">
        <div className="max-w-3xl mx-auto space-y-6 pb-24">
          {messages.map((msg, index) => (
            <ChatBubble key={index} message={msg} language={language} />
          ))}

          {loading && (
            <div className="flex items-center gap-2 text-slate-400 text-sm italic ml-12 animate-pulse">
              <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce delay-0"></div>
              <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce delay-150"></div>
              <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce delay-300"></div>
              {t.chat.analyzing}
            </div>
          )}

          {isComplete && activeQuotation && (
            <div className="pb-10">
              <div className="flex items-center gap-4 my-6">
                 <div className="h-px bg-slate-300 flex-1"></div>
                 <span className="text-slate-400 text-xs font-semibold uppercase tracking-widest">{t.chat.quotationReady}</span>
                 <div className="h-px bg-slate-300 flex-1"></div>
              </div>

              {!leadCaptured ? (
                <LeadForm language={language} onSubmit={handleLeadSubmit} />
              ) : (
                <QuotationCard quotation={activeQuotation} language={language} />
              )}
            </div>
          )}
          
          <div ref={messagesEndRef} />
        </div>
      </main>

      {/* Input Area */}
      {(!isComplete || !leadCaptured) && (
        <div className="bg-white border-t border-slate-200 p-4 sticky bottom-0 z-20">
          <div className="max-w-3xl mx-auto">
            <div className="relative flex items-end gap-2 bg-slate-50 border border-slate-300 rounded-xl p-2 shadow-sm focus-within:ring-2 focus-within:ring-indigo-500 focus-within:border-indigo-500 transition-all">
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder={t.chat.inputPlaceholder}
                className="w-full bg-transparent border-none focus:ring-0 resize-none max-h-32 min-h-[50px] py-3 px-2 text-slate-800 placeholder-slate-400"
                rows={1}
                disabled={loading || isComplete} // Disable input if we are waiting for lead form
              />
              <button
                onClick={handleSendMessage}
                disabled={!input.trim() || loading || isComplete}
                className="mb-1 p-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors shadow-md"
              >
                <Send size={20} />
              </button>
            </div>
            <p className="text-center text-[10px] text-slate-400 mt-2">
              {t.chat.disclaimer}
            </p>
          </div>
        </div>
      )}

      {/* Complete State Actions - Only show if Lead is captured */}
      {isComplete && leadCaptured && (
         <div className="bg-white border-t border-slate-200 p-6 sticky bottom-0 flex flex-col md:flex-row gap-4 justify-center items-center z-20">
            <button 
              onClick={() => {
                // Reset Chat
                setMessages([]);
                setLeadCaptured(false);
                window.location.reload(); 
              }}
              className="flex items-center gap-2 text-slate-600 hover:text-indigo-600 font-medium transition-colors"
            >
              <MessageSquare size={18} />
              {t.chat.startNew}
            </button>
         </div>
      )}
    </div>
  );
}

export default App;
