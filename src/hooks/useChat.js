import { useState, useRef, useEffect } from 'react';
import { sendChatMessage } from '../services/api';
import { toast } from 'sonner';

export function useChat() {
  const [messages, setMessages] = useState([
    {
      id: 'welcome-msg',
      role: 'assistant',
      content: 'Hello! How can I assist you today?',
    }
  ]);
  const [input, setInput] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [sessionId, setSessionId] = useState(null);
  const [sessions, setSessions] = useState([]);
  const scrollRef = useRef(null);

  // Load sessions on mount
  useEffect(() => {
    const fetchSessions = async () => {
      try {
        const { getChatSessions } = await import('../services/api');
        const data = await getChatSessions();
        if (data) setSessions(data);
      } catch (err) {
        console.error("Failed to load sessions", err);
      }
    };
    fetchSessions();
  }, []);

  const loadSession = async (id) => {
    setSessionId(id);
    try {
      const { getChatHistory } = await import('../services/api');
      const history = await getChatHistory(id);
      
      if (history && history.length > 0) {
        const mapped = history.map(msg => ({
          id: msg.id,
          role: msg.role === 'assistant' || msg.role === 'bot' ? 'assistant' : 'user',
          content: msg.content,
          sources: msg.sources || []
        }));
        setMessages(mapped);
      } else {
        setMessages([{ id: 'welcome-msg', role: 'assistant', content: 'Hello! How can I assist you today?' }]);
      }
    } catch (err) {
      toast.error('Failed to load chat history');
    }
  };

  const startNewChat = () => {
    setSessionId(null);
    setMessages([{ id: 'welcome-msg', role: 'assistant', content: 'Hello! How can I assist you today?' }]);
  };

  // Auto scroll to bottom
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isSending]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = { id: Date.now().toString(), role: 'user', content: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsSending(true);

    try {
      const response = await sendChatMessage(userMessage.content, sessionId);
      
      if (!sessionId && response.session_id) {
        setSessionId(response.session_id);
      }

      const botMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: response.response.content || "I could not find sufficient information regarding your question.",
        sources: response.response.sources || [],
      };

      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      const errorMessage = error.message || 'AI service is temporarily unavailable. Please try again later.';
      toast.error(errorMessage);
      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          role: 'assistant',
          content: errorMessage,
        }
      ]);
    } finally {
      setIsSending(false);
      // Refresh sessions list after a new session is created
      if (!sessionId) {
        import('../services/api').then(({ getChatSessions }) => {
          getChatSessions().then(data => { if(data) setSessions(data) }).catch(()=>{});
        });
      }
    }
  };

  const handleSuggestedClick = (text) => {
    setInput(text);
  };

  return {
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
  };
}
