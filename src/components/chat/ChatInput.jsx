import React, { useRef, useEffect } from 'react';
import { SendHorizontal } from 'lucide-react';
import { Button } from '../ui/button';

export default function ChatInput({ input, setInput, onSubmit, isSending }) {
  const textareaRef = useRef(null);

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 120)}px`;
    }
  }, [input]);

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      onSubmit();
    }
  };

  return (
    <div className="p-4 bg-white border-t">
      <div className="max-w-5xl mx-auto relative flex items-end gap-2 bg-white border rounded-xl p-2 focus-within:ring-1 focus-within:ring-primary/50 focus-within:border-primary/50 transition-all">
        <textarea
          ref={textareaRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Ask a question..."
          className="flex-1 max-h-[120px] min-h-[24px] bg-transparent border-0 focus:ring-0 resize-none py-1.5 px-2 outline-none text-[15px]"
          disabled={isSending}
          rows={1}
        />
        <Button 
          size="icon" 
          onClick={onSubmit} 
          disabled={!input.trim() || isSending}
          className="h-9 w-9 rounded-lg flex-shrink-0"
        >
          <SendHorizontal className="h-4 w-4" />
        </Button>
      </div>
      <div className="text-center mt-2">
        <p className="text-[11px] text-gray-400">Dexra Assistant can make mistakes. Consider verifying important information.</p>
      </div>
    </div>
  );
}
