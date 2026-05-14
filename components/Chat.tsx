'use client';

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, History, ScrollText } from 'lucide-react';

interface Message {
  role: 'user' | 'model' | 'user' | 'model';
  content: string;
}

export default function Chat() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'model',
      content: 'Merhaba evladım. Ben Mustafa Kemal. İstiklal mücadelemizi, o karanlık günlerden nasıl aydınlığa çıktığımızı merak ediyorsan bana dilediğini sorabilirsin. Samsun\'a attığım ilk adımdan Cumhuriyet\'in ilanına kadar olan süreci konuşmaya hazır mısın?',
    },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSendMessage = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    const newMessages = [...messages, { role: 'user' as const, content: userMessage }];
    setMessages(newMessages);
    setIsLoading(true);

    try {
      // Map history to Gemini format (user -> user, model -> model)
      const history = messages.slice(1).map((m) => ({
        role: m.role === 'user' ? 'user' : 'model',
        parts: [{ text: m.content }],
      }));

      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: userMessage,
          messages: history,
        }),
      });

      if (!response.ok) throw new Error('API request failed');

      const data = await response.json();
      const modelContent = data.text || "Bir hata oluştu evladım, tekrar dener misin?";
      
      setMessages((prev) => [...prev, { role: 'model', content: modelContent }]);
    } catch (error) {
      console.error('Chat error:', error);
      setMessages((prev) => [
        ...prev,
        { role: 'model', content: 'Şu an bir bağlantı sorunu yaşıyorum evladım. Lütfen biraz sonra tekrar sor.' },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-[600px] w-full max-w-2xl mx-auto rounded-2xl border border-olive/20 overflow-hidden bg-white/50 backdrop-blur-sm shadow-xl relative mt-4">
      {/* Texture Overlay */}
      <div className="absolute inset-0 paper-texture opacity-20 pointer-events-none" />

      {/* Header */}
      <div className="bg-olive p-4 flex items-center justify-between text-white z-10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center border border-white/30">
            <ScrollText size={20} />
          </div>
          <div>
            <h2 className="font-serif font-bold text-lg leading-tight">M. Kemal Atatürk</h2>
            <p className="text-xs text-white/70">Başkomutan ve Meclis Başkanı</p>
          </div>
        </div>
        <History size={18} className="text-white/50" />
      </div>

      {/* Messages */}
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-4 space-y-4 z-10 scrollbar-thin scrollbar-thumb-olive/20"
      >
        <AnimatePresence initial={false}>
          {messages.map((message, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[85%] p-4 rounded-2xl shadow-sm ${
                  message.role === 'user'
                    ? 'bg-olive text-white rounded-tr-none'
                    : 'bg-white text-ink border border-olive/10 rounded-tl-none font-serif italic'
                }`}
              >
                <div className="text-sm leading-relaxed whitespace-pre-wrap">
                  {message.content}
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        {isLoading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex justify-start"
          >
            <div className="bg-white/80 p-4 rounded-2xl rounded-tl-none border border-olive/10">
              <div className="flex gap-1">
                {[0, 1, 2].map((i) => (
                  <motion.div
                    key={i}
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ repeat: Infinity, duration: 1, delay: i * 0.2 }}
                    className="w-1.5 h-1.5 bg-olive rounded-full"
                  />
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </div>

      {/* Input */}
      <div className="p-4 bg-white border-t border-olive/10 z-10">
        <div className="relative flex items-center">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
            placeholder="Atatürk'e sorunuzu yazın..."
            className="w-full pl-4 pr-12 py-3 rounded-xl border border-olive/20 focus:outline-none focus:ring-2 focus:ring-olive/30 bg-paper/50 transition-all text-sm"
          />
          <button
            onClick={handleSendMessage}
            disabled={!input.trim() || isLoading}
            className="absolute right-2 p-2 text-olive hover:bg-olive hover:text-white rounded-lg transition-all disabled:opacity-50 disabled:hover:bg-transparent disabled:hover:text-olive"
          >
            <Send size={18} />
          </button>
        </div>
        <p className="mt-2 text-[10px] text-center text-ink/50 uppercase tracking-widest font-bold">
          İstikbal Göklerdedir
        </p>
      </div>
    </div>
  );
}
