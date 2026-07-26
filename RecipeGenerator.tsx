import React, { useState } from 'react';
import { 
  Bot, 
  Send, 
  User, 
  Lightbulb, 
  Sparkles,
  RefreshCw
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { chatWithGeminiCoach } from '../services/geminiService';
import { ApiConfigBanner } from '../components/UI/ApiConfigBanner';

interface Message {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
}

const suggestedPrompts = [
  "How to store tomatoes & palak to double their shelf life?",
  "What can I cook with leftover rice and curd?",
  "Simple composting hacks for a student hostel / apartment",
  "How to minimize kitchen water usage when washing vegetables?"
];

export const AICoach: React.FC = () => {
  const { pantryItems, userProfile, addCoachHistoryRecord } = useApp();

  const getInitialMessages = (): Message[] => [
    {
      id: 'm-1',
      sender: 'ai',
      text: `Hello ${userProfile.name}! I am your AI EcoCoach powered by Google Gemini. I can analyze your active pantry inventory (${pantryItems.length} items: ${pantryItems.map(p => p.name).slice(0, 3).join(', ')}) and give customized zero-waste guidance, recipes, and home sustainability tips. How can I assist you today?`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ];

  const [messages, setMessages] = useState<Message[]>(getInitialMessages);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const handleSend = async (textToSend?: string) => {
    const query = textToSend || input;
    if (!query.trim()) return;

    const userMsg: Message = {
      id: 'm-' + Date.now(),
      sender: 'user',
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    if (!textToSend) setInput('');
    setIsTyping(true);

    try {
      const historyForGemini = [...messages, userMsg].map(m => ({
        role: (m.sender === 'user' ? 'user' : 'model') as 'user' | 'model',
        parts: [{ text: m.text }]
      }));

      const pantrySummary = pantryItems.map(p => `${p.name} (${p.category}, exp: ${p.expiryDate})`).join('; ');
      const replyText = await chatWithGeminiCoach(historyForGemini, pantrySummary);

      const aiMsg: Message = {
        id: 'm-' + (Date.now() + 1),
        sender: 'ai',
        text: replyText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(prev => [...prev, aiMsg]);

      // Save to persistent History
      addCoachHistoryRecord({
        userQuestion: query,
        aiResponse: replyText
      });
    } catch (err: any) {
      console.warn('[AI Coach Notice] Fallback activated:', err);
    } finally {
      setIsTyping(false);
    }
  };

  // State Reset / Refresh Action
  const handleStateReset = () => {
    setMessages(getInitialMessages());
    setInput('');
    setIsTyping(false);
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Header & Refresh Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <Bot className="w-6 h-6 text-emerald-600" />
            AI Sustainability Coach
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Interactive zero-waste assistant connected to Google Gemini API & your active pantry context.
          </p>
        </div>

        <button
          onClick={handleStateReset}
          className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs px-3.5 py-2 rounded-xl transition-colors flex items-center gap-1.5 self-start sm:self-auto shadow-xs border border-slate-200"
          title="Reset Chat Session"
        >
          <RefreshCw className="w-4 h-4 text-slate-600" /> Refresh Chat
        </button>
      </div>

      <ApiConfigBanner featureName="AI Sustainability Coach" />

      {/* Chat Container */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs flex flex-col h-[520px] overflow-hidden">
        {/* Chat Messages Log */}
        <div className="flex-1 p-4 md:p-6 overflow-y-auto space-y-4 bg-slate-50/50">
          {messages.map(msg => (
            <div 
              key={msg.id}
              className={`flex items-start gap-3 text-xs ${
                msg.sender === 'user' ? 'flex-row-reverse' : ''
              }`}
            >
              <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs shrink-0 ${
                msg.sender === 'user' 
                  ? 'bg-slate-800 text-white' 
                  : 'bg-emerald-600 text-white'
              }`}>
                {msg.sender === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
              </div>

              <div className={`max-w-md rounded-2xl p-4 space-y-1 ${
                msg.sender === 'user'
                  ? 'bg-slate-900 text-white rounded-tr-none'
                  : 'bg-white border border-slate-200 text-slate-800 shadow-xs rounded-tl-none'
              }`}>
                <p className="whitespace-pre-line leading-relaxed">{msg.text}</p>
                <span className={`text-[10px] block text-right ${
                  msg.sender === 'user' ? 'text-slate-400' : 'text-slate-400'
                }`}>
                  {msg.timestamp}
                </span>
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="flex items-center gap-2 text-xs text-emerald-700 font-medium bg-emerald-50 border border-emerald-200 p-2.5 rounded-xl max-w-xs">
              <Sparkles className="w-4 h-4 text-emerald-600 animate-spin" />
              Gemini AI is generating response...
            </div>
          )}
        </div>

        {/* Quick Suggestion Chips */}
        <div className="p-3 bg-white border-t border-slate-100 flex items-center gap-2 overflow-x-auto text-xs">
          <Lightbulb className="w-4 h-4 text-amber-500 shrink-0" />
          <span className="text-slate-400 font-medium shrink-0">Prompts:</span>
          {suggestedPrompts.map((prompt, idx) => (
            <button
              key={idx}
              onClick={() => handleSend(prompt)}
              className="bg-slate-100 hover:bg-emerald-50 hover:text-emerald-800 text-slate-700 text-[11px] px-3 py-1 rounded-full whitespace-nowrap border border-slate-200 transition-colors shrink-0 font-medium"
            >
              {prompt}
            </button>
          ))}
        </div>

        {/* Input Bar */}
        <form 
          onSubmit={(e) => { e.preventDefault(); handleSend(); }}
          className="p-3 bg-white border-t border-slate-200 flex items-center gap-2"
        >
          <input
            type="text"
            placeholder="Ask Gemini Coach about recipes, food storage, or composting..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="flex-1 px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:outline-none focus:border-emerald-500 font-medium"
          />
          <button
            type="submit"
            disabled={isTyping}
            className="bg-emerald-600 hover:bg-emerald-700 text-white p-2.5 rounded-xl shadow-xs transition-colors shrink-0"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
};
