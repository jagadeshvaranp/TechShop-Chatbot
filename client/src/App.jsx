import { useState, useEffect } from 'react';
import axios from 'axios';
import { API_URL } from './api/api.js';

// Components
import Header from './components/Header';
import ChatWindow from './components/ChatWindow';
import ChatInput from './components/ChatInput';

function App() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  // 1. Load History on Startup
  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const res = await axios.get(API_URL);
        const history = res.data.flatMap(chat => [
          { sender: 'user', text: chat.userMessage, time: new Date(chat.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) },
          { sender: 'bot', text: chat.botReply, time: new Date(chat.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) }
        ]);
        setMessages(history);
      } catch (err) {
        console.error("Error loading history");
      }
    };
    fetchHistory();
  }, []);

  // 2. Handle Sending Message
  const handleSendMessage = async (text) => {
    const currentTime = new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});

    // Show user message immediately
    setMessages(prev => [...prev, { sender: 'user', text: text, time: currentTime }]);
    setLoading(true);

    try {
      // Call Backend
      const res = await axios.post(API_URL, { userMessage: text });
      
      // Show bot response
      setMessages(prev => [...prev, { sender: 'bot', text: res.data.reply, time: currentTime }]);
    } catch (error) {
      setMessages(prev => [...prev, { sender: 'bot', text: "Server Error", time: currentTime }]);
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-[#d1d7db] flex items-center justify-center font-sans">
      <div className="w-full max-w-md h-[90vh] bg-[#efe7dd] flex flex-col shadow-2xl overflow-hidden relative">
        
        <Header />
        
        <ChatWindow messages={messages} loading={loading} />
        
        <ChatInput onSendMessage={handleSendMessage} />

      </div>
    </div>
  );
}

export default App;