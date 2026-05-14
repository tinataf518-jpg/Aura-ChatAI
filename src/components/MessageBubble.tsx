import { motion } from 'motion/react';
import { User, Bot } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { Message } from '../types';

export default function MessageBubble({ message }: { message: Message }) {
  const isUser = message.role === 'user';

  return (
    <motion.div
      initial={{ opacity: 0, y: 10, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className={`flex w-full mb-6 ${isUser ? 'justify-end' : 'justify-start'}`}
    >
      <div className={`flex max-w-[85%] ${isUser ? 'flex-row-reverse' : 'flex-row'} items-start gap-4`}>
        <div 
          className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center border mt-1 ${
            isUser 
              ? 'bg-zinc-800 border-zinc-700 text-zinc-300' 
              : 'bg-indigo-950/50 border-indigo-500/30 text-indigo-400'
          }`}
        >
          {isUser ? <User size={16} /> : <Bot size={16} />}
        </div>
        
        <div
          className={`px-5 py-4 rounded-2xl text-sm leading-relaxed ${
            isUser
              ? 'bg-white text-zinc-900 rounded-br-none font-medium selection:bg-indigo-100'
              : 'bg-zinc-900 text-zinc-300 border border-zinc-800 rounded-bl-none selection:bg-indigo-900/50'
          }`}
        >
          <div className="markdown-content prose prose-invert max-w-none">
            <ReactMarkdown>{message.content}</ReactMarkdown>
          </div>
          <div className={`mt-3 text-[10px] opacity-40 font-mono ${isUser ? 'text-zinc-600' : 'text-zinc-500'}`}>
            {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
