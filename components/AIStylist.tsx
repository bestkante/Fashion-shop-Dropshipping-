
import React, { useState, useRef, useEffect } from 'react';
import { X, Send, Sparkles, User, Loader2 } from 'lucide-react';
import { getFashionAdvice } from '../services/geminiService';
import { Product } from '../types';

interface Message {
  role: 'user' | 'assistant';
  text: string;
}

interface AIStylistProps {
  isOpen: boolean;
  onClose: () => void;
  // Added products prop to allow the stylist to access the current store inventory dynamically.
  products: Product[];
}

const AIStylist: React.FC<AIStylistProps> = ({ isOpen, onClose, products }) => {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', text: "Hello! I'm your VOGUE AI Personal Stylist. Looking for an outfit for a special event, or just want to refresh your wardrobe? Tell me what you're thinking!" }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = async () => {
    if (!input.trim() || isTyping) return;

    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsTyping(true);

    // Use the products passed via props instead of importing from constants.
    const advice = await getFashionAdvice(userMsg, products);
    setMessages(prev => [...prev, { role: 'assistant', text: advice || "I'm not sure how to respond to that. Could you try rephrasing?" }]);
    setIsTyping(false);
  };

  if (!isOpen) return null;

  return (
    <>
      <div 
        className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[80]" 
        onClick={onClose}
      />
      <div className="fixed right-0 top-0 h-full w-full max-w-lg bg-white z-[90] shadow-2xl flex flex-col animate-in slide-in-from-right duration-300">
        <div className="p-6 bg-gradient-to-r from-purple-600 to-indigo-700 text-white flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-white/20 rounded-lg">
              <Sparkles size={24} className="text-white" />
            </div>
            <div>
              <h2 className="text-xl font-display tracking-wider">VOGUE AI Stylist</h2>
              <p className="text-[10px] uppercase tracking-widest opacity-80 font-bold">Powered by Gemini 3</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white/20 rounded-full transition-colors">
            <X size={24} />
          </button>
        </div>

        <div 
          ref={scrollRef}
          className="flex-1 overflow-y-auto p-6 space-y-4 bg-gray-50"
        >
          {messages.map((msg, idx) => (
            <div 
              key={idx} 
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`flex gap-3 max-w-[85%] ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                <div className={`flex-shrink-0 h-8 w-8 rounded-full flex items-center justify-center ${msg.role === 'user' ? 'bg-indigo-600 text-white' : 'bg-white border border-gray-200 text-indigo-600'}`}>
                  {msg.role === 'user' ? <User size={16} /> : <Sparkles size={16} />}
                </div>
                <div className={`p-4 rounded-2xl text-sm leading-relaxed shadow-sm ${msg.role === 'user' ? 'bg-indigo-600 text-white rounded-tr-none' : 'bg-white text-gray-800 rounded-tl-none'}`}>
                  {msg.text}
                </div>
              </div>
            </div>
          ))}
          {isTyping && (
            <div className="flex justify-start">
              <div className="flex gap-3">
                <div className="h-8 w-8 rounded-full bg-white border border-gray-200 flex items-center justify-center text-indigo-600">
                  <Loader2 size={16} className="animate-spin" />
                </div>
                <div className="p-4 rounded-2xl bg-white text-gray-500 rounded-tl-none shadow-sm flex items-center gap-2 italic text-sm">
                  Stylist is thinking...
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="p-6 border-t border-gray-100 bg-white">
          <div className="flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="E.g. Suggest a chic outfit for a summer wedding..."
              className="flex-1 bg-gray-100 border-none rounded-full px-5 py-3 text-sm focus:ring-2 focus:ring-indigo-500 transition-all placeholder:text-gray-400"
            />
            <button 
              onClick={handleSend}
              disabled={!input.trim() || isTyping}
              className="p-3 bg-indigo-600 text-white rounded-full hover:bg-indigo-700 disabled:opacity-50 transition-all shadow-md active:scale-95"
            >
              <Send size={20} />
            </button>
          </div>
          <p className="mt-4 text-[10px] text-center text-gray-400 uppercase tracking-widest font-medium">
            Personalized style recommendations based on our catalog
          </p>
        </div>
      </div>
    </>
  );
};

export default AIStylist;
