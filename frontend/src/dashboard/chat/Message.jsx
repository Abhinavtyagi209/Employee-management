import React, { useState } from "react";
import ChatList from "./ChatList";
import ChatWindow from "./ChatWindow";

const Messages = () => {
  const [activeChat, setActiveChat] = useState(null);

  return (
    <section className="h-[calc(100vh-200px)] overflow-hidden">

      {/* Chat Container */}
      <div className="flex h-[calc(100vh-200px)] bg-white rounded-xl overflow-hidden">

        {/* Left: Chat List */}
        <ChatList
          activeChat={activeChat}
          setActiveChat={setActiveChat}
        />

        {/* Right: Chat Window */}
        <ChatWindow activeChat={activeChat} />

      </div>
    </section>
  );
};

export default Messages;
