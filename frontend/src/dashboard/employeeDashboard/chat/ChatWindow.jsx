import React from "react";
import { UserCircle } from "lucide-react";
import MessageInput from "./MessageInput";

const dummyMessages = [
  { id: 1, sender: "me", text: "Hello!", time: "10:30 AM" },
  { id: 2, sender: "other", text: "Hi, how are you?", time: "10:31 AM" },
  { id: 3, sender: "me", text: "All good 👍", time: "10:32 AM" },
];

const ChatWindow = ({ activeChat }) => {
  if (!activeChat) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center bg-liner-to-br from-gray-50 to-gray-100">
        <UserCircle size={54} className="text-gray-300 mb-4" />
        <p className="text-gray-600 text-lg font-semibold">
          Select a conversation
        </p>
        <p className="text-sm text-gray-400 mt-1">
          Choose an employee or HR to start chatting
        </p>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col bg-linear-to-br from-gray-50 to-gray-100">

      {/* Header */}
      <div className="sticky top-0 z-10 flex items-center gap-3 px-6 py-4 bg-white/80 backdrop-blur-md border-b border-gray-200">
        <div className="w-11 h-11 bg-indigo-100 rounded-2xl flex items-center justify-center shadow-sm">
          <UserCircle className="text-indigo-600" size={22} />
        </div>
        <div>
          <h3 className="font-semibold text-gray-900">
            {activeChat.name}
          </h3>
          <p className="text-xs text-green-600">Online</p>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 p-6 space-y-4 overflow-y-auto scroll-smooth">

        {dummyMessages.map((msg) => (
          <div
            key={msg.id}
            className={`flex animate-fade-in ${
              msg.sender === "me" ? "justify-end" : "justify-start"
            }`}
          >
            <div className="flex flex-col max-w-xs md:max-w-md">
              
              {/* Bubble */}
              <div
                className={`px-4 py-2.5 rounded-2xl text-sm shadow-md
                transition-all duration-300
                ${
                  msg.sender === "me"
                    ? "bg-indigo-600 text-white rounded-br-none"
                    : "bg-white text-gray-800 rounded-bl-none"
                }`}
              >
                {msg.text}
              </div>

              {/* Time */}
              <span
                className={`text-[10px] mt-1 ${
                  msg.sender === "me"
                    ? "text-right text-gray-500"
                    : "text-left text-gray-500"
                }`}
              >
                {msg.time}
              </span>

            </div>
          </div>
        ))}

      </div>

      {/* Input */}
      <div className="border-t border-gray-200 bg-white">
        <MessageInput />
      </div>
    </div>
  );
};

export default ChatWindow;
