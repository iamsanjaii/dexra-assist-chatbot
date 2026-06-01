import React from 'react';
import { Bot } from 'lucide-react';

export default function TypingIndicator() {
  return (
    <div className="flex w-full mb-6 justify-start">
      <div className="flex-shrink-0 mr-3 mt-1">
        <div className="h-8 w-8 rounded-full bg-white border border-gray-200 flex items-center justify-center overflow-hidden">
          <img src="/logo.png" alt="Dexra" className="h-full w-full object-cover" />
        </div>
      </div>
      
      <div className="bg-white border border-gray-100 rounded-2xl rounded-tl-sm px-4 py-4 flex items-center space-x-1.5 h-[44px]">
        <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
        <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
        <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce"></div>
      </div>
    </div>
  );
}
