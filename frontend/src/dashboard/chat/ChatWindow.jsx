import React, { useEffect, useState, useRef } from "react";
import axios from "axios";
import MessageInput from "./MessageInput";
import socket from "../../socket2"; // ✅ import socket

axios.defaults.withCredentials = true;

const ChatWindow = ({ activeChat }) => {
  const [messages, setMessages] = useState([]);
  const [currentUserId, setCurrentUserId] = useState(null);
  const bottomRef = useRef(null);

  // ✅ Get logged in user ID
  useEffect(() => {
    axios
      .get("http://localhost:3000/emp/me1")
      .then((res) => setCurrentUserId(res.data.userId))
      .catch((err) => console.log(err));
  }, []);

  // ✅ Join room + listen for new messages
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

    // ✅ listen for incoming messages
    socket.on("newMessage", (message) => {
      console.log("💬 New message received:", message);
      // ✅ only add if it belongs to active chat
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

  // ✅ Fetch messages
  useEffect(() => {
    if (!activeChat) return;

    axios
      .get(`http://localhost:3000/emp/messages/${activeChat._id}`)
      .then((res) => setMessages(res.data))
      .catch((err) => console.log(err));
  }, [activeChat]);

  // ✅ Auto scroll to latest message
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // ✅ Send message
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
              className={`flex mb-2 ${isMine ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`px-4 py-2 rounded-lg max-w-xs ${
                  isMine ? "bg-blue-500 text-white" : "bg-gray-300 text-black"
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