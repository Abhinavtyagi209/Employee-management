import React, { useState, useEffect } from "react";
import axios from "axios";
import { MessageCircle, Search } from "lucide-react";

const ChatList = ({ activeChat, setActiveChat }) => {
  const [chats, setChats] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  useEffect(() => {
    axios
      .get("http://localhost:3000/employee/show")
      .then((res) => setChats(res.data))
      .catch((err) => console.log(err));
  }, []);

  const filteredChats = chats.filter((chat) =>
    chat.name.toLowerCase().includes(searchTerm.toLowerCase())
  );
   
  return (
    <div className="w-1/3 bg-white border-r border-gray-200 flex flex-col">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-white/80 backdrop-blur-md p-5 border-b border-gray-100">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Chat</h2>
        {/* Search */}
        <div className="relative">
          <input
            type="text"
            placeholder="Search conversations..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 text-sm
            bg-gray-50 focus:bg-white
            focus:outline-none focus:ring-2 focus:ring-indigo-500
            transition-all duration-300 shadow-sm"
          />
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />
        </div>
      </div>

      {/* Chat List */}
      <ul className="flex-1 overflow-y-auto p-3 space-y-2">

        {filteredChats.length === 0 ? (
          <p className="text-center text-gray-400 mt-4">
            No users found
          </p>
        ) : (
          filteredChats.map((chat) => {
            const isActive = activeChat?._id === chat._id;

            return (
              <li
                key={chat._id}
                onClick={() => setActiveChat(chat)}
                className={`relative cursor-pointer rounded-2xl p-4 flex justify-between items-start
                transition-all duration-300
                ${
                  isActive
                    ? "bg-indigo-50 shadow-md"
                    : "hover:bg-gray-50"
                }`}
              >    
                <div className="flex gap-3">
                  {/* Avatar */}
                  <div className="w-11 h-11 rounded-xl flex items-center justify-center bg-gray-200">
                    <MessageCircle size={20} className="text-gray-600" />
                  </div>

                  {/* Chat Info */}
                  <div>
                    <p className="font-semibold text-gray-900">
                      {chat.name}
                    </p>
                    <p className="text-sm text-gray-500">
                      {chat.email}
                    </p>
                  </div>
                </div>
              </li>
            );
          })
        )}
      </ul>
    </div>
  );
};

export default ChatList;