import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { MessageCircle, Send, Bot, User } from 'lucide-react';
import { ChatMessage, Disease, Language } from '../types';
import { t } from '../data/translations';

interface Props {
  language: Language;
  currentDisease: Disease | null;
}

const quickReplyOptions = [
  'What treatment do you recommend?',
  'How can I prevent this?',
  'Is this severe?',
  'What is the cost of treatment?',
  'When should I apply treatment?',
  'Is it safe for organic farming?',
];

function getSmartResponse(message: string, disease: Disease | null): { text: string; quickReplies?: string[] } {
  const lower = message.toLowerCase();

  if (lower.includes('cost') || lower.includes('price') || lower.includes('expensive') || lower.includes('afford')) {
    if (disease?.costEstimate) {
      return {
        text: "Treatment cost for " + disease.name + " is estimated at $" + disease.costEstimate.low + "-$" + disease.costEstimate.high + " per hectare. Organic treatments tend to be cheaper but may require more frequent applications. Chemical options are more expensive but often more effective for severe cases.",
        quickReplies: ['What treatment do you recommend?', 'Is it safe for organic farming?'],
      };
    }
    return { text: 'Treatment costs vary by region and severity. Could you tell me which disease you are dealing with?', quickReplies: ['Upload a photo for diagnosis'] };
  }

  if (lower.includes('when') || lower.includes('time') || lower.includes('timing') || lower.includes('schedule')) {
    return {
      text: disease
        ? "For " + disease.name + ", apply treatments early morning (6-8 AM) or late evening (5-7 PM) to avoid leaf burn and maximize absorption. Repeat every 7-14 days depending on severity. During " + disease.season.join('/') + " season, increase monitoring frequency."
        : 'For most plant treatments, early morning or late evening application is best. Avoid midday heat which can cause leaf burn.',
      quickReplies: ['How often should I apply?', 'What about rainy days?'],
    };
  }

  if (lower.includes('weather') || lower.includes('rain') || lower.includes('season') || lower.includes('climate')) {
    return {
      text: disease
        ? disease.name + " is most active during " + disease.season.join(' and ') + ". High humidity and rainfall promote " + (disease.category === 'fungal' ? 'fungal spore germination' : disease.category === 'bacterial' ? 'bacterial spread' : 'disease development') + ". Avoid spraying before rain - it washes away treatments. Apply preventive fungicides before wet periods."
        : 'Weather plays a crucial role in disease development. High humidity + warm temperatures = high fungal disease risk. Check the Weather tab for current risk levels.',
      quickReplies: ['What is the disease risk today?', 'How can I prevent this?'],
    };
  }

  if (lower.includes('treatment') || lower.includes('remedy') || lower.includes('cure') || lower.includes('medicine') || lower.includes('spray')) {
    if (disease) {
      const chem = disease.treatment.chemical[0] ? "Chemical: " + disease.treatment.chemical[0] : '';
      const org = disease.treatment.organic[0] ? "Organic: " + disease.treatment.organic[0] : '';
      return {
        text: "For " + disease.name + ", I recommend:\n\n" + (org ? "Organic: " + org : '') + "\n" + (chem ? "Chemical: " + chem : '') + "\n\nAlways follow label instructions and wear protective equipment. Start with the least toxic option.",
        quickReplies: ['When should I apply?', 'Is it safe for organic farming?', 'What is the cost?'],
      };
    }
    return { text: 'I can recommend specific treatments once I identify the disease. Please upload a photo of the affected plant!', quickReplies: ['Upload a photo'] };
  }

  if (lower.includes('prevent') || lower.includes('avoid') || lower.includes('stop') || lower.includes('protect')) {
    if (disease) {
      return {
        text: "To prevent " + disease.name + ":\n\n" + disease.treatment.preventive.slice(0, 3).map(p => "- " + p).join('\n') + "\n\nPrevention is always cheaper and more effective than treatment!",
        quickReplies: ['What treatment do you recommend?', 'When is the risk highest?'],
      };
    }
    return { text: 'Key prevention strategies:\n- Crop rotation (3-year cycle)\n- Proper plant spacing for airflow\n- Drip irrigation vs overhead watering\n- Remove and destroy infected debris\n- Use resistant varieties', quickReplies: ['Tell me about resistant varieties'] };
  }

  if (lower.includes('severe') || lower.includes('serious') || lower.includes('bad') || lower.includes('worse') || lower.includes('emergency')) {
    if (disease) {
      const isSevere = disease.severity === 'severe';
      return {
        text: isSevere
          ? disease.name + " is classified as SEVERE. Immediate action is needed:\n\n1. Remove and destroy heavily affected plant parts\n2. Apply treatment immediately\n3. Isolate affected plants if possible\n4. Monitor surrounding plants closely\n5. Consider consulting a local agricultural extension officer\n\nDo not wait - severe diseases can destroy crops within days."
          : disease.name + " is classified as " + disease.severity.toUpperCase() + ". While not immediately critical, early treatment prevents progression. " + (disease.severity === 'moderate' ? 'Without treatment, it can become severe.' : 'Monitor and treat if symptoms worsen.'),
        quickReplies: ['What treatment do you recommend?', 'How fast does it spread?'],
      };
    }
    return { text: 'Severity depends on the specific disease, plant health, and environmental conditions. Upload a photo for accurate assessment!', quickReplies: ['Upload a photo'] };
  }

  if (lower.includes('organic') || lower.includes('natural') || lower.includes('chemical-free') || lower.includes('safe')) {
    if (disease) {
      return {
        text: "Organic options for " + disease.name + ":\n\n" + disease.treatment.organic.map(o => "- " + o).join('\n') + "\n\nOrganic treatments are generally safer but may need more frequent application. Always apply preventively for best results.",
        quickReplies: ['When should I apply?', 'What is the cost?'],
      };
    }
    return { text: 'For organic disease management, I recommend:\n- Neem oil (broad-spectrum)\n- Copper-based sprays\n- Bacillus subtilis products\n- Compost tea foliar sprays\n- Proper sanitation practices', quickReplies: ['Tell me about neem oil'] };
  }

  if (disease) {
    return {
      text: "Based on the detected " + disease.name + " (" + disease.scientificName + "):\n\n" + disease.description + "\n\nWhat would you like to know more about?",
      quickReplies: ['Treatment options', 'Prevention methods', 'Is this severe?', 'Treatment cost'],
    };
  }

  return {
    text: "Hello! I am your AI plant disease expert. I can help with:\n\n- Disease identification and diagnosis\n- Treatment recommendations (chemical and organic)\n- Prevention strategies\n- Cost estimates\n- Weather-based risk advice\n\nUpload a photo or ask me anything!",
    quickReplies: ['How does detection work?', 'What crops are supported?'],
  };
}

export default function ExpertChat({ language, currentDisease }: Props) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      sender: 'expert',
      message: "Hello! I am your AI plant disease expert. I can help with disease identification, treatment options, prevention strategies, and cost estimates. How can I help you today?",
      timestamp: new Date(),
      quickReplies: ['What treatment do you recommend?', 'How can I prevent disease?', 'What crops are supported?'],
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = (text?: string) => {
    const msgText = text || input.trim();
    if (!msgText) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      message: msgText,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      const response = getSmartResponse(msgText, currentDisease);
      const expertMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'expert',
        message: response.text,
        timestamp: new Date(),
        quickReplies: response.quickReplies,
      };
      setMessages(prev => [...prev, expertMsg]);
      setIsTyping(false);
    }, 800 + Math.random() * 1200);
  };

  const formatTime = (date: Date) => {
    return new Date(date).toLocaleTimeString(language === 'en' ? 'en-US' : language, { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold text-white flex items-center gap-2">
        <MessageCircle className="w-5 h-5 text-emerald-400" />
        {t('expertChat', language)}
      </h2>

      <div className="rounded-3xl border border-slate-700/30 bg-slate-800/30 overflow-hidden">
        {/* Chat header */}
        <div className="p-4 border-b border-slate-700/30 bg-emerald-500/5 flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-emerald-500/20 flex items-center justify-center">
            <Bot className="w-5 h-5 text-emerald-400" />
          </div>
          <div>
            <p className="text-sm font-semibold text-white">Dr. Plant</p>
            <p className="text-xs text-emerald-400 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Online - AI Expert
            </p>
          </div>
        </div>

        {/* Messages */}
        <div className="h-[400px] overflow-y-auto p-4 space-y-3 scrollbar-thin">
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={"flex gap-2 " + (msg.sender === 'user' ? 'flex-row-reverse' : '')}
            >
              <div className={"w-7 h-7 rounded-full flex items-center justify-center shrink-0 mt-1 " + (msg.sender === 'expert' ? 'bg-emerald-500/20' : 'bg-blue-500/20')}>
                {msg.sender === 'expert' ? <Bot className="w-3.5 h-3.5 text-emerald-400" /> : <User className="w-3.5 h-3.5 text-blue-400" />}
              </div>

              <div className={"max-w-[80%] " + (msg.sender === 'user' ? 'items-end' : 'items-start')}>
                <div className={"p-3 rounded-2xl text-sm leading-relaxed whitespace-pre-line " + (msg.sender === 'user' ? 'bg-emerald-600 text-white rounded-tr-sm' : 'bg-slate-700/70 text-slate-200 rounded-tl-sm')}>
                  {msg.message}
                </div>
                <p className={"text-[10px] text-slate-600 mt-1 " + (msg.sender === 'user' ? 'text-right' : '')}>
                  {formatTime(msg.timestamp)}
                </p>

                {msg.quickReplies && msg.quickReplies.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {msg.quickReplies.map((qr, i) => (
                      <button
                        key={i}
                        onClick={() => sendMessage(qr)}
                        className="px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-xs hover:bg-emerald-500/20 transition-all"
                      >
                        {qr}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          ))}

          {isTyping && (
            <div className="flex gap-2">
              <div className="w-7 h-7 rounded-full bg-emerald-500/20 flex items-center justify-center">
                <Bot className="w-3.5 h-3.5 text-emerald-400" />
              </div>
              <div className="bg-slate-700/70 rounded-2xl rounded-tl-sm px-4 py-3">
                <div className="flex gap-1">
                  <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                  <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                  <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            </div>
          )}
          <div ref={chatEndRef} />
        </div>

        {/* Input */}
        <div className="p-3 border-t border-slate-700/30 bg-slate-800/50">
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
              placeholder={t('typeMessage', language)}
              className="flex-1 px-4 py-2.5 rounded-xl bg-slate-700/50 border border-slate-600/30 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-emerald-500/50"
            />
            <button
              onClick={() => sendMessage()}
              disabled={!input.trim()}
              className="w-10 h-10 rounded-xl bg-gradient-to-r from-emerald-500 to-green-500 flex items-center justify-center text-white shadow-lg shadow-emerald-500/20 hover:scale-105 transition-all disabled:opacity-30 disabled:hover:scale-100"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
