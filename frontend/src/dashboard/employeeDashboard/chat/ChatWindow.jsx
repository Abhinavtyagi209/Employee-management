import React, { useEffect, useState, useRef } from "react";
import axios from "axios";
import MessageInput from "./MessageInput";

axios.defaults.withCredentials = true;

const ChatWindow = ({ activeChat }) => {
  const [messages, setMessages] = useState([]);
  const [currentUserId, setCurrentUserId] = useState(null);
  const bottomRef = useRef(null);

  // 🔥 Get logged in user ID from backend (JWT)
  useEffect(() => {
    axios
      .get("http://localhost:3000/emp/me1")
      .then((res) => setCurrentUserId(res.data.userId))
      .catch((err) => console.log(err));
  }, []);

  // 🔥 Fetch messages
  useEffect(() => {
    if (!activeChat) return;

    axios
      .get(`http://localhost:3000/emp/messages/${activeChat._id}`)
      .then((res) => setMessages(res.data))
      .catch((err) => console.log(err));
  }, [activeChat]);

  // 🔥 Auto scroll to latest message
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // 🔥 Send message
  const handleSendMessage = async (text) => {
    if (!text.trim()) return;

    try {
      const res = await axios.post(
        "http://localhost:3000/emp/messages",
        {
          receiverId: activeChat._id,
          text,
        }
      );

      setMessages((prev) => [...prev, res.data]);
    } catch (err) {
      console.log(err);
    }
  };

  if (!activeChat) {
    return (
      <div className="flex-1 flex items-center justify-center">
        Select a conversation
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col h-full">

      {/* Header */}
      <div className="p-4 border-b font-semibold">
        {activeChat.name}
      </div>

      {/* Messages */}
      <div className="flex-1 p-4 overflow-y-auto bg-gray-100">
        {messages.map((msg) => {
          const isMine = msg.senderId === currentUserId;

          return (
            <div
              key={msg._id}
              className={`flex mb-2 ${
                isMine ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`px-4 py-2 rounded-lg max-w-xs ${
                  isMine
                    ? "bg-blue-500 text-white"
                    : "bg-gray-300 text-black"
                }`}
              >
                {msg.text}
              </div>
            </div>
          );
        })}
        <div ref={bottomRef}></div>
      </div>

      {/* Input */}
      <div className="p-3 border-t bg-white">
        <MessageInput onSend={handleSendMessage} />
      </div>
    </div>
  );
};

export default ChatWindow;