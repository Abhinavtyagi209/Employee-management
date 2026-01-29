import { MessageCircle } from "lucide-react";
import { useState } from "react";
import ChatWindow from "./ChatWindow";

const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-50">
      
      {/* Chat popup */}
      <ChatWindow isOpen={isOpen} onClose={() => setIsOpen(false)} />

      {/* Chat button with notification badge */}
      <button
        onClick={() => setIsOpen((prev) => !prev)}
        className={`
          relative
          w-14 h-14 rounded-full
          bg-indigo-600 text-white
          shadow-xl
          flex items-center justify-center
          transition-all duration-300
          hover:bg-indigo-700 hover:scale-110
          ${!isOpen ? "animate-bounce" : ""}
        `}
      >
        {/* Notification badge */}
        <span className="absolute top-1 right-1 w-4 h-4 bg-red-500 rounded-full flex items-center justify-center text-[10px] font-bold text-white">
          1
        </span>

        {/* Chat icon */}
        <MessageCircle size={24} />
      </button>
    </div>
  );
};

export default ChatBot;
