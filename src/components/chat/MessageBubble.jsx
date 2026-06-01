import React from 'react';
import ReactMarkdown from 'react-markdown';
import { Bot, User } from 'lucide-react';
import { cn } from '@/lib/utils';
import SourceReferences from './SourceReferences';

export default function MessageBubble({ message }) {
  const isUser = message.role === 'user';

  return (
    <div className={cn("flex w-full mb-6", isUser ? "justify-end" : "justify-start")}>
      {!isUser && (
        <div className="flex-shrink-0 mr-3 mt-1">
          <div className="h-8 w-8 rounded-full bg-white border border-gray-200 flex items-center justify-center overflow-hidden">
            <img src="/logo.png" alt="Dexra" className="h-full w-full object-cover" />
          </div>
        </div>
      )}
      
      <div className={cn(
        "max-w-[80%] rounded-2xl px-5 py-3.5",
        isUser 
          ? "bg-primary text-primary-foreground rounded-tr-sm" 
          : "bg-white border border-gray-100 text-gray-800 rounded-tl-sm"
      )}>
        {isUser ? (
          <p className="whitespace-pre-wrap leading-relaxed">{message.content}</p>
        ) : (
          <div className="prose prose-sm max-w-none prose-p:leading-relaxed prose-pre:bg-gray-50 prose-pre:border prose-pre:border-gray-200">
            <ReactMarkdown>{message.content}</ReactMarkdown>
          </div>
        )}
        
        {!isUser && message.sources && message.sources.length > 0 && (
          <SourceReferences sources={message.sources} />
        )}
      </div>

      {isUser && (
        <div className="flex-shrink-0 ml-3 mt-1">
          <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center border border-primary/20">
            <User className="h-5 w-5 text-primary" />
          </div>
        </div>
      )}
    </div>
  );
}
