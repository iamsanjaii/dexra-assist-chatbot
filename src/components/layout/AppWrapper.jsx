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
      <div className="w-full h-screen flex flex-col px-6 py-8 bg-white">
        <div className="flex-1 flex flex-col items-center justify-center min-h-0">
          <img src="/illustrations.jpg" alt="Illustration" className="w-full max-w-[600px] max-h-[50vh] object-contain mb-8" />
          <div className="text-center space-y-2 shrink-0">
            <h1 className="text-3xl font-bold tracking-tight text-blue-600">Dexra <span className="text-black">Assist</span></h1>
            <p className="text-gray-500">Sign in to start a conversation with your AI</p>
          </div>
        </div>

        <div className="w-full flex flex-col items-center shrink-0 pt-4">
          <button
            onClick={login}
            className="flex items-center justify-center gap-3 w-full max-w-[320px] bg-white text-slate-700 hover:bg-slate-50 border border-slate-200 font-medium px-4 py-4 rounded-lg transition-colors"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <path
                fill="currentColor"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
              />
            </svg>
            Continue with Google
          </button>
          
          <p className="text-xs text-center text-gray-500 mt-6">
            By signing in, you agree to our Terms of Service and Privacy Policy.
          </p>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
