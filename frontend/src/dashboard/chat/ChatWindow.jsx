import React, { useEffect, useState, useRef } from "react";
import axios from "axios";
import { User } from "lucide-react"; // ✅ fix 1: import User icon
import MessageInput from "./MessageInput";
import socket from "../../socket2";

axios.defaults.withCredentials = true;

const ChatWindow = ({ activeChat }) => {
  const [messages, setMessages] = useState([]);
  const [currentUserId, setCurrentUserId] = useState(null);
  const bottomRef = useRef(null);

  useEffect(() => {
    axios
      .get("http://localhost:3000/emp/me1")
      .then((res) => setCurrentUserId(res.data.userId))
      .catch((err) => console.log(err));
  }, []);

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));

    if (user?.id) {
      if (socket.connected) {
        socket.emit("join", user.id);
      } else {
        socket.on("connect", () => {
          socket.emit("join", user.id);
        });
      }
    }

    socket.on("newMessage", (message) => {
      console.log("💬 New message received:", message);
      if (
        message.senderId === activeChat?._id ||
        message.receiverId === activeChat?._id
      ) {
        setMessages((prev) => [...prev, message]);
      }
    });

    return () => {
      socket.off("newMessage");
      socket.off("connect");
    };
  }, [activeChat]);

  useEffect(() => {
    if (!activeChat) return;
    axios
      .get(`http://localhost:3000/emp/messages/${activeChat._id}`)
      .then((res) => setMessages(res.data))
      .catch((err) => console.log(err));
  }, [activeChat]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSendMessage = async (text) => {
    if (!text.trim()) return;
    try {
      const res = await axios.post("http://localhost:3000/emp/messages", {
        receiverId: activeChat._id,
        text,
      });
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
      <div className="p-4 border-b flex items-center gap-3 bg-white">
        <div className="w-10 h-10 rounded-full bg-gray-300 flex items-center justify-center">
          <User className="w-5 h-5 text-gray-700" />
        </div>
        <div>
          <p className="font-semibold text-gray-900">{activeChat.name}</p>
          <p className="text-xs text-gray-500">Online</p>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 p-4 overflow-y-auto bg-gray-100">
        {messages.map((msg) => {
          const isMine = msg.senderId === currentUserId;

          return (
            // ✅ fix 2: clean single wrapper per message, divs balanced
            <div
              key={msg._id}
              className={`flex items-end gap-2 mb-2 ${isMine ? "justify-end" : "justify-start"}`}
            >
              {/* Avatar for other user */}
              {!isMine && (
                <div className="w-8 h-8 rounded-full bg-indigo-500 text-white flex items-center justify-center text-xs font-bold flex-shrink-0">
                  {activeChat.name[0]}
                </div>
              )}

              {/* Message Bubble */}
              <div
                className={`px-4 py-2 rounded-lg max-w-xs break-words ${
                  isMine ? "bg-indigo-600 text-white" : "bg-gray-300 text-black"
                }`}
              >
                {msg.text}
              </div>
            </div>
          ); // ✅ fix 3: closing ) for return and } for map callback were missing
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