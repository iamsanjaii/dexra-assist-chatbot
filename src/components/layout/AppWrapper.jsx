'use client';

import React, { useEffect } from 'react';
import { useAuthStore } from '../../store/authStore';
import { BotMessageSquare, LogIn } from 'lucide-react';
import { Button } from '../ui/button';

export default function AppWrapper({ children }) {
  const { isAuthenticated, isLoading, checkAuth, login } = useAuthStore();

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  if (isLoading) {
    return (
      <div className="h-screen w-full flex items-center justify-center bg-white">
        <div className="flex flex-col items-center gap-4">
          <div className="h-16 w-16 bg-white border rounded-2xl flex items-center justify-center overflow-hidden animate-pulse">
            <img src="/logo.png" alt="Dexra Logo" className="h-full w-full object-cover" />
          </div>
          <p className="text-gray-500 font-medium">Loading Dexra Assist...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="h-screen w-full flex items-center justify-center bg-gray-50/50">
        <div className="max-w-md w-full mx-4 bg-white p-8 rounded-3xl border shadow-sm">
          <div className="flex flex-col items-center text-center">
            <div className="h-16 w-16 bg-white border rounded-2xl flex items-center justify-center mb-6 overflow-hidden">
              <img src="/logo.png" alt="Dexra Logo" className="h-full w-full object-cover" />
            </div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Welcome to Dexra Assist</h1>
            <p className="text-gray-500 mb-8 leading-relaxed">
              Sign in to your account to start a conversation, view your chat history, and get instant answers.
            </p>
            <Button 
              onClick={login} 
              className="w-full h-12 text-base gap-2 rounded-xl"
            >
              <LogIn className="h-5 w-5" />
              Sign in with Google
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
