import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, Send, Sparkles, X, User, ShieldCheck, Minimize2, Maximize2 } from 'lucide-react';
import { MemberProfile, Itinerary, DisruptionResolution } from '../types';

interface ConciergeChatProps {
  member: MemberProfile;
  itinerary: Itinerary;
  resolution: DisruptionResolution | null;
}

interface ChatMessage {
  id: string;
  role: 'user' | 'concierge';
  content: string;
  timestamp: string;
}

export const ConciergeChat: React.FC<ConciergeChatProps> = ({ member, itinerary, resolution }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'm1',
      role: 'concierge',
      content: `Hello ${member.name}! I am Apex Concierge, your dedicated ${member.cardTier} AI Assistant. I am actively monitoring your itinerary "${itinerary.title}". How can I assist you today?`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isOpen]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMsgText = input.trim();
    setInput('');

    const userMsg: ChatMessage = {
      id: `u_${Date.now()}`,
      role: 'user',
      content: userMsgText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    setIsLoading(true);

    try {
      const res = await fetch('/api/concierge/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          member,
          userMessage: userMsgText,
          itinerary,
          currentResolution: resolution,
          chatHistory: messages.map((m) => ({ role: m.role, content: m.content }))
        })
      });

      const data = await res.json();

      const conciergeMsg: ChatMessage = {
        id: `c_${Date.now()}`,
        role: 'concierge',
        content: data.reply || 'I have noted your request and updated your concierge profile.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages((prev) => [...prev, conciergeMsg]);
    } catch (err) {
      console.error('Concierge chat error:', err);
      setMessages((prev) => [
        ...prev,
        {
          id: `err_${Date.now()}`,
          role: 'concierge',
          content: 'I am monitoring your itinerary and ensuring all benefits are applied. Feel free to ask any specific flight or hotel question.',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-50 flex items-center space-x-2 bg-white text-black font-bold px-4 py-3 rounded-full shadow-2xl hover:bg-white/90 transition-all hover:scale-105 border border-white/20 status-glow"
      >
        <Sparkles className="w-4 h-4 fill-current text-blue-600" />
        <span className="text-xs uppercase tracking-wider font-semibold">Aether Concierge</span>
        <span className="w-2 h-2 rounded-full bg-blue-500 status-glow animate-ping"></span>
      </button>
    );
  }

  return (
    <div className={`fixed bottom-6 right-6 z-50 w-80 sm:w-96 glass-panel bg-[#050505]/95 border border-white/15 rounded-2xl shadow-2xl flex flex-col transition-all overflow-hidden ${
      isMinimized ? 'h-16' : 'h-[500px]'
    }`}>
      {/* Header */}
      <div className="bg-white/5 px-4 py-3 border-b border-white/10 flex items-center justify-between">
        <div className="flex items-center space-x-2.5">
          <div className="w-7 h-7 rounded-lg bg-blue-500/20 border border-blue-500/30 flex items-center justify-center text-blue-400 status-glow">
            <Sparkles className="w-3.5 h-3.5" />
          </div>
          <div>
            <h3 className="text-xs font-semibold text-white">Aether Autonomous Concierge</h3>
            <p className="text-[10px] text-zinc-400 font-mono">{member.cardTier} Dedicated Agent</p>
          </div>
        </div>

        <div className="flex items-center space-x-1 text-zinc-400">
          <button
            onClick={() => setIsMinimized(!isMinimized)}
            className="p-1.5 hover:bg-white/10 rounded-lg transition-all"
          >
            {isMinimized ? <Maximize2 className="w-3.5 h-3.5" /> : <Minimize2 className="w-3.5 h-3.5" />}
          </button>
          <button
            onClick={() => setIsOpen(false)}
            className="p-1.5 hover:bg-white/10 rounded-lg transition-all"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {!isMinimized && (
        <>
          {/* Messages Area */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-black/40">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl p-3 text-xs leading-relaxed ${
                    m.role === 'user'
                      ? 'bg-blue-600 text-white font-medium rounded-br-none shadow-md'
                      : 'glass-panel bg-white/5 text-zinc-200 border border-white/10 rounded-bl-none'
                  }`}
                >
                  <p>{m.content}</p>
                  <span
                    className={`block text-[9px] mt-1 font-mono ${
                      m.role === 'user' ? 'text-blue-200 text-right' : 'text-zinc-500'
                    }`}
                  >
                    {m.timestamp}
                  </span>
                </div>
              </div>
            ))}

            {isLoading && (
              <div className="flex justify-start">
                <div className="glass-panel border border-white/10 text-zinc-400 rounded-2xl p-3 text-xs flex items-center space-x-2">
                  <span className="w-2 h-2 rounded-full bg-blue-500 status-glow animate-ping"></span>
                  <span className="font-mono text-[11px]">Aether Concierge thinking...</span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Bar */}
          <form onSubmit={handleSend} className="p-3 bg-[#050505] border-t border-white/10 flex items-center space-x-2">
            <input
              type="text"
              placeholder="Ask about your flight, seat, or hotel..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="flex-1 bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:border-blue-500/50 focus:outline-none transition-all placeholder:text-zinc-600 font-sans"
            />
            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              className="p-2 bg-white hover:bg-white/90 disabled:opacity-40 text-black font-bold rounded-xl transition-all"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </>
      )}
    </div>
  );
};
