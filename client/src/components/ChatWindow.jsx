// client/src/components/ChatWindow.jsx
import { useEffect, useRef } from 'react';

const ChatWindow = ({ messages, loading }) => {
  const chatEndRef = useRef(null);

  // Auto-scroll logic lives here now
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  return (
    <div className="flex-1 p-5 overflow-y-auto flex flex-col gap-3 bg-[#efe7dd]">
      {messages.map((msg, index) => (
        <div 
          key={index} 
          className={`max-w-[75%] px-3 py-2 rounded-lg text-[15px] shadow-sm leading-snug relative break-words ${
            msg.sender === 'user' 
              ? 'bg-[#d9fdd3] self-end rounded-tr-none' 
              : 'bg-white self-start rounded-tl-none'
          }`}
        >
          {msg.text.includes("[Image Uploaded]") ? (
            <span className="italic text-gray-600 block mb-1">📸 {msg.text}</span>
          ) : (
            msg.text
          )}
          <div className="text-[10px] text-gray-500 text-right mt-1">
            {msg.time}
          </div>
        </div>
      ))}

      {loading && (
        <div className="bg-white px-3 py-2 rounded-lg self-start shadow-sm text-sm text-gray-500 italic">
          Typing...
        </div>
      )}

      <div ref={chatEndRef} />
    </div>
  );
};

export default ChatWindow;