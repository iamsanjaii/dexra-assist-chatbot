import React from 'react';
import MessageBubble from './MessageBubble';
import ChatInput from './ChatInput';
import TypingIndicator from './TypingIndicator';
import { useChat } from '../../hooks/useChat';
import { BotMessageSquare } from 'lucide-react';

const SUGGESTED_QUESTIONS = [
  "What is your refund policy?",
  "How long does delivery take?",
  "How can I contact support?",
];

export default function ChatWindow({
  messages,
  input,
  setInput,
  isSending,
  handleSend,
  handleSuggestedClick,
  scrollRef,
}) {
  return (
    <div className="flex flex-col h-screen w-full bg-white">
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-4 bg-white border-b sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 bg-white border rounded-xl flex items-center justify-center overflow-hidden">
            <img src="/logo.png" alt="Dexra Logo" className="h-full w-full object-cover" />
          </div>
          <div>
            <h1 className="font-semibold text-gray-900 leading-tight">Dexra Assistant</h1>
            <div className="flex items-center gap-1.5 mt-0.5">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="text-xs text-gray-500 font-medium">Online & Ready to help</span>
            </div>
          </div>
        </div>
      </header>

      {/* Chat Area */}
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto px-4 py-8 sm:px-6"
      >
        <div className="max-w-5xl mx-auto">
          {messages.map((msg) => (
            <MessageBubble key={msg.id} message={msg} />
          ))}

          {isSending && <TypingIndicator />}

          {/* Suggested Questions (only show if just the welcome message exists) */}
          {messages.length === 1 && !isSending && (
            <div className="mt-8 flex flex-col gap-2 animate-fade-in-up">
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 px-2">Suggested Questions</p>
              <div className="flex flex-wrap gap-2">
                {SUGGESTED_QUESTIONS.map((q, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSuggestedClick(q)}
                    className="px-4 py-2 bg-white border border-gray-200 rounded-full text-sm text-gray-700 hover:border-primary hover:text-primary transition-colors text-left"
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Input Area */}
      <div className="shrink-0">
        <ChatInput 
          input={input} 
          setInput={setInput} 
          onSubmit={handleSend} 
          isSending={isSending} 
        />
      </div>
    </div>
  );
}
