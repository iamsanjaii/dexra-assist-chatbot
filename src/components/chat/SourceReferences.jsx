import React from 'react';
import { FileText } from 'lucide-react';

export default function SourceReferences({ sources }) {
  if (!sources || sources.length === 0) return null;

  // Deduplicate sources by name just in case backend didn't
  const uniqueSources = Array.from(new Set(sources.map(s => s.name)))
    .map(name => sources.find(s => s.name === name));

  return (
    <div className="mt-4 pt-3 border-t border-gray-100">
      <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Sources</p>
      <div className="flex flex-wrap gap-2">
        {uniqueSources.map((source, idx) => (
          <div 
            key={idx}
            className="flex items-center gap-1.5 px-2.5 py-1 bg-gray-50 border border-gray-200 rounded-md text-xs text-gray-600 cursor-default hover:bg-gray-100 transition-colors"
          >
            <FileText className="h-3 w-3 text-gray-400" />
            <span className="truncate max-w-[200px]">{source.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
