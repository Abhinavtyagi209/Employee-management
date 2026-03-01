import React, { useState } from "react";
import { Send } from "lucide-react";

const MessageInput = () => {
  const [message, setMessage] = useState("");

  const handleSend = () => {
    if (!message.trim()) return;
    console.log("Send message:", message);
    setMessage("");
  };

  return (
    <div className="p-4 border-t bg-white flex items-center gap-3">

      {/* Input */}
      <input
        type="text"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Type your message..."
        className="
          flex-1 
          border border-gray-300 
          rounded-xl 
          px-4 py-2 
          outline-none 
          focus:ring-2 focus:ring-indigo-500
          focus:border-indigo-500
        "
        onKeyDown={(e) => e.key === "Enter" && handleSend()}
      />

      {/* Send Button */}
      <button
        onClick={handleSend}
        className="
          bg-indigo-600 
          hover:bg-indigo-700 
          text-white 
          px-4 py-2 
          rounded-xl 
          flex items-center gap-2
          transition
        "
      >
        <Send size={16} />
        Send
      </button>
    </div>
  );
};

export default MessageInput;
