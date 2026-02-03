import { useState } from 'react';

const ChatInput = ({ onSendMessage }) => {
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (!input.trim()) return;
    onSendMessage(input); // Send only text
    setInput("");
  };

  return (
    <div className="bg-[#f0f2f5] p-3 flex items-center gap-2">
      <input 
        type="text" 
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyPress={(e) => e.key === 'Enter' && handleSend()}
        placeholder="Type a message" 
        className="flex-1 px-4 py-3 rounded-full border-none outline-none text-gray-700 bg-white shadow-sm"
      />
      
      <button 
        onClick={handleSend} 
        className="bg-[#008069] text-white p-3 rounded-full hover:bg-[#006d59] shadow-sm flex items-center justify-center"
      >
        <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
          <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"></path>
        </svg>
      </button>
    </div>
  );
};

export default ChatInput;