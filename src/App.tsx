import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Trash2, Command, Search, User } from 'lucide-react';
import { Message, ChatSession } from './types';
import Sidebar from './components/Sidebar';
import MessageBubble from './components/MessageBubble';
import ChatInput from './components/ChatInput';
import TypingIndicator from './components/TypingIndicator';
import { generateAIResponse } from './services/geminiService';

const INITIAL_MESSAGES: Message[] = [
  {
    id: '1',
    role: 'assistant',
    content: "Greetings! I am Aura, your transcendent AI companion. I've been designed with a focus on minimalist elegance and profound clarity. How may I assist your journey today?",
    timestamp: new Date(Date.now() - 1000 * 60 * 5),
  },
];

const INITIAL_SESSIONS: ChatSession[] = [
  {
    id: 's1',
    title: 'Aura Introduction',
    lastMessage: 'Greetings! I am Aura...',
    timestamp: new Date(),
  },
];

export default function App() {
  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES);
  const [sessions, setSessions] = useState<ChatSession[]>(INITIAL_SESSIONS);
  const [activeSessionId, setActiveSessionId] = useState('s1');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: 'smooth',
      });
    }
  }, [messages, isTyping]);

  const handleSendMessage = async (content: string) => {
    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content,
      timestamp: new Date(),
    };

    const updatedMessages = [...messages, userMessage];
    setMessages(updatedMessages);
    setIsTyping(true);

    try {
      const response = await generateAIResponse(updatedMessages);
      
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: response.text,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch (error) {
      console.error("AI Response Error:", error);
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: "I'm sorry, I encountered an error while processing your request.",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleNewChat = () => {
    setMessages([]);
    setIsTyping(false);
  };

  const handleClearHistory = () => {
    setSessions([]);
    setMessages([]);
  };

  return (
    <div className="flex h-screen w-full bg-[#030303] overflow-hidden selection:bg-indigo-500/30">
      <Sidebar 
        sessions={sessions} 
        activeSessionId={activeSessionId} 
        onNewChat={handleNewChat}
        onClearChats={handleClearHistory}
      />

      <main className="flex-1 flex flex-col relative atmosphere overflow-hidden text-zinc-400">
        {/* Header */}
        <header className="h-16 flex items-center justify-between px-8 border-b border-zinc-900/50 backdrop-blur-md z-10 shrink-0">
          <div className="flex items-center gap-3">
            <div className="p-1 px-2.5 rounded-md bg-zinc-900 border border-zinc-800 text-[10px] font-mono text-zinc-500">
              AURA-4
            </div>
            <div className="h-4 w-[1px] bg-zinc-800" />
            <h2 className="text-sm font-medium text-zinc-200">New Conversation</h2>
          </div>

          <div className="flex items-center gap-4">
            <button className="text-zinc-500 hover:text-zinc-300 transition-colors">
              <Search size={18} />
            </button>
            <div className="h-8 w-8 rounded-full bg-zinc-800 border border-zinc-700 flex items-center justify-center overflow-hidden">
              <User size={18} className="text-zinc-600" />
            </div>
          </div>
        </header>

        {/* Content Area */}
        <div className="flex-1 overflow-hidden relative">
          <div 
            ref={scrollRef}
            className="h-full overflow-y-auto px-4 md:px-0 py-8 no-scrollbar scroll-smooth"
          >
            <div className="max-w-3xl mx-auto space-y-2">
              <AnimatePresence mode="popLayout">
                {messages.length === 0 && (
                  <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="flex flex-col items-center justify-center min-h-[60vh] text-center"
                  >
                    <div className="w-16 h-16 rounded-3xl bg-gradient-to-tr from-indigo-600 to-purple-600 flex items-center justify-center text-white mb-6 shadow-2xl shadow-indigo-500/20">
                      <Sparkles size={32} />
                    </div>
                    <h3 className="text-2xl font-semibold text-zinc-100 mb-2 tracking-tight">How can I help you today?</h3>
                    <p className="text-zinc-500 text-sm max-w-xs leading-relaxed">
                      Experience the next generation of conversational AI with Aura's minimalist interface.
                    </p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-12 w-full max-w-lg px-4">
                      {['Analyze my code', 'Creative writing', 'Life advice', 'Logic puzzles'].map((text) => (
                        <button
                          key={text}
                          onClick={() => handleSendMessage(text)}
                          className="p-4 rounded-2xl bg-zinc-900/50 border border-zinc-800/50 hover:border-zinc-700 hover:bg-zinc-800 transition-all text-left group"
                        >
                          <span className="text-sm font-medium text-zinc-300 group-hover:text-white transition-colors">{text}</span>
                          <p className="text-[10px] text-zinc-600 mt-1 uppercase tracking-wider">Example prompt</p>
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}
                
                {messages.map((msg) => (
                  <div key={msg.id}>
                    <MessageBubble message={msg} />
                  </div>
                ))}
                
                {isTyping && (
                  <TypingIndicator />
                )}
              </AnimatePresence>
            </div>
          </div>
          
          {/* Bottom Fade */}
          <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#030303] to-transparent pointer-events-none" />
        </div>

        {/* Input Area */}
        <div className="p-6 md:p-10 pt-0 flex flex-col items-center shrink-0">
          <div className="w-full max-w-3xl relative">
            <ChatInput onSend={handleSendMessage} isLoading={isTyping} />
            
            <div className="mt-4 flex items-center justify-center gap-6 text-[10px] text-zinc-600 uppercase tracking-[0.2em] font-medium">
              <div className="flex items-center gap-1.5">
                <Command size={10} />
                <span>K Search</span>
              </div>
              <div className="w-1 h-1 bg-zinc-800 rounded-full shrink-0" />
              <span>Aura Beta 1.0</span>
              <div className="w-1 h-1 bg-zinc-800 rounded-full shrink-0" />
              <span>Privacy Guaranteed</span>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

