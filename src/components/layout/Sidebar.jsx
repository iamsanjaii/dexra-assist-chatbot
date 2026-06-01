import React from 'react';
import { useAuthStore } from '../../store/authStore';
import { MessageSquare, Plus, LogOut, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '../ui/button';
import { ScrollArea } from '../ui/scroll-area';

export default function Sidebar({ sessions, currentSessionId, onLoadSession, onNewChat }) {
  const { user, logout } = useAuthStore();

  return (
    <div className="w-64 bg-white border-r h-screen flex flex-col hidden md:flex shrink-0">
      {/* Top Header Logo */}
      <div className="p-4 border-b flex items-center gap-2">
        <img src="/logo.png" alt="Dexra Logo" className="h-6 w-6 object-cover rounded-md" />
        <h2 className="font-bold text-lg text-primary tracking-tight">Dexra Assist</h2>
      </div>

      {/* New Chat Button */}
      <div className="p-4">
        <Button 
          onClick={onNewChat} 
          className="w-full justify-start gap-2 shadow-none" 
          variant="outline"
        >
          <Plus className="h-4 w-4" />
          New Chat
        </Button>
      </div>

      {/* Sessions List */}
      <div className="flex-1 overflow-hidden flex flex-col">
        <div className="px-4 py-2">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Recent Chats</p>
        </div>
        <ScrollArea className="flex-1 px-3">
          <div className="space-y-1 pb-4">
            {(!sessions || sessions.length === 0) ? (
              <p className="text-sm text-gray-400 px-2 py-4">No recent chats</p>
            ) : (
              sessions.map((session) => (
                <button
                  key={session.id}
                  onClick={() => onLoadSession(session.id)}
                  className={cn(
                    "w-full flex items-center gap-3 px-3 py-2 text-sm rounded-md transition-colors text-left",
                    currentSessionId === session.id 
                      ? "bg-primary/10 text-primary font-medium" 
                      : "text-gray-700 hover:bg-gray-100"
                  )}
                >
                  <MessageSquare className="h-4 w-4 shrink-0" />
                  <span className="truncate">{session.title || "New Chat"}</span>
                </button>
              ))
            )}
          </div>
        </ScrollArea>
      </div>

      {/* User Profile */}
      <div className="p-4 border-t mt-auto">
        {user ? (
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3 overflow-hidden">
              <div className="h-9 w-9 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold text-sm shrink-0">
                {user.name ? user.name.charAt(0).toUpperCase() : 'U'}
              </div>
              <div className="truncate">
                <p className="text-sm font-medium text-gray-900 truncate">{user.name}</p>
                <p className="text-xs text-gray-500 truncate">{user.email}</p>
              </div>
            </div>
            <button 
              onClick={logout}
              className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-md transition-colors"
              title="Logout"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        ) : (
          <div className="flex items-center justify-center p-2 text-sm text-gray-500">
            Not logged in
          </div>
        )}
      </div>
    </div>
  );
}
