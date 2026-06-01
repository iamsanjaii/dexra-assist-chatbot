import { api } from "../api/apiInit";

export const sendChatMessage = async (message, sessionId = null) => {
  try {
    let sid = sessionId;
    
    // Create a session if one doesn't exist
    if (!sid) {
      const sessionRes = await api.post('/chat/session', { 
        title: message.substring(0, 30) + '...' 
      });
      if (sessionRes.data && sessionRes.data.data) {
        sid = sessionRes.data.data.id;
      }
    }
    
    // Send the query
    const { data } = await api.post('/chat/query', {
      session_id: sid,
      message: message
    });
    
    return {
      session_id: sid,
      response: {
        content: data.response,
        sources: data.sources
      }
    };
  } catch (error) {
    console.error("Chat error:", error);
    if (error.response && error.response.data && error.response.data.error) {
      throw new Error(error.response.data.error);
    }
    throw error;
  }
};

export const getChatSessions = async () => {
  const { data } = await api.get('/chat/sessions');
  return data.data;
};

export const getChatHistory = async (sessionId) => {
  const { data } = await api.get(`/chat/history/${sessionId}`);
  return data.data;
};
