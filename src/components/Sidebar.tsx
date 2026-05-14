import { MessageSquare, LayoutGrid, Settings, LogOut, Search } from 'lucide-react';
import { motion } from 'motion/react';
import { ChatSession } from '../types';

interface SidebarProps {
  sessions: ChatSession[];
  activeSessionId: string;
  onNewChat: () => void;
  onClearChats: () => void;
}

export default function Sidebar({ sessions, activeSessionId, onNewChat, onClearChats }: SidebarProps) {
  return (
    <div className="w-72 h-full flex flex-col bg-zinc-950 border-r border-zinc-900 text-zinc-400 p-4 shrink-0 overflow-hidden">
      <div className="flex items-center gap-3 px-2 mb-8">
        <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white font-bold text-sm">A</div>
        <h1 className="text-zinc-100 font-semibold tracking-tight">Aura AI</h1>
      </div>

      <button
        onClick={onNewChat}
        className="w-full flex items-center gap-3 px-4 py-3 bg-zinc-900 hover:bg-zinc-800 text-zinc-100 rounded-xl transition-all border border-zinc-800 mb-6 group"
      >
        <MessageSquare size={18} className="text-zinc-500 group-hover:text-indigo-400 transition-colors" />
        <span className="text-sm font-medium">New Chat</span>
      </button>

      <div className="flex-1 overflow-y-auto space-y-1 mb-4 scrollbar-thin scrollbar-thumb-zinc-800">
        <div className="px-2 mb-2">
          <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-600">History</span>
        </div>
        {sessions.map((session) => (
          <button
            key={session.id}
            className={`w-full text-left px-3 py-2.5 rounded-lg text-sm transition-all truncate hover:bg-zinc-900 group flex items-center gap-3 ${
              activeSessionId === session.id ? 'bg-zinc-900 text-zinc-100' : 'text-zinc-500'
            }`}
          >
            <div className={`w-1.5 h-1.5 rounded-full shrink-0 ${activeSessionId === session.id ? 'bg-indigo-500' : 'bg-transparent'}`} />
            <span className="truncate">{session.title}</span>
          </button>
        ))}
        {sessions.length === 0 && (
          <div className="px-3 py-4 text-xs text-zinc-600 italic">No recent chats</div>
        )}
      </div>

      <div className="pt-4 border-t border-zinc-900 space-y-1">
        <button className="w-full flex items-center gap-3 px-3 py-2 text-sm hover:bg-zinc-900 rounded-lg transition-colors">
          <LayoutGrid size={16} />
          <span>Library</span>
        </button>
        <button 
          onClick={onClearChats}
          className="w-full flex items-center gap-3 px-3 py-2 text-sm hover:bg-zinc-900 rounded-lg transition-colors text-red-400/70 hover:text-red-400"
        >
          <LogOut size={16} className="rotate-180" />
          <span>Clear History</span>
        </button>
        <button className="w-full flex items-center gap-3 px-3 py-2 text-sm hover:bg-zinc-900 rounded-lg transition-colors">
          <Settings size={16} />
          <span>Settings</span>
        </button>
      </div>
    </div>
  );
}
