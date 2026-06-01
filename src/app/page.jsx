'use client';

import Sidebar from '../components/layout/Sidebar';
import ChatWindow from '../components/chat/ChatWindow';
import { useChat } from '../hooks/useChat';

export default function Home() {
  const {
    messages,
    input,
    setInput,
    isSending,
    handleSend,
    handleSuggestedClick,
    scrollRef,
    sessions,
    sessionId,
    loadSession,
    startNewChat
  } = useChat();

  return (
    <main className="flex h-screen w-full bg-white overflow-hidden">
      <Sidebar 
        sessions={sessions} 
        currentSessionId={sessionId} 
        onLoadSession={loadSession} 
        onNewChat={startNewChat}
      />
      <div className="flex-1 flex flex-col h-full border-l">
        <ChatWindow 
          messages={messages}
          input={input}
          setInput={setInput}
          isSending={isSending}
          handleSend={handleSend}
          handleSuggestedClick={handleSuggestedClick}
          scrollRef={scrollRef}
        />
      </div>
    </main>
  );
}
