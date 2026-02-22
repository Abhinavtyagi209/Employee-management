import React from "react";
import { MessageCircle, Search } from "lucide-react";

const chats = [
  { id: 1, name: "HR Manager", lastMessage: "Please update task", unread: 2 },
  { id: 2, name: "Rahul Singh", lastMessage: "Thanks!", unread: 0 },
  { id: 3, name: "Ankit Verma", lastMessage: "Meeting at 4?", unread: 1 },
];

const ChatList = ({ activeChat, setActiveChat }) => {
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
      <ul className="flex-1 overflow-y-auto p-3 space-y-2 scrollbar-thin scrollbar-thumb-gray-300">

        {chats.map((chat) => {
          const isActive = activeChat?.id === chat.id;

          return (
            <li
              key={chat.id}
              onClick={() => setActiveChat(chat)}
              className={`relative group cursor-pointer rounded-2xl p-4 flex justify-between items-start
              transition-all duration-300 ease-in-out
              ${
                isActive
                  ? "bg-indigo-50 shadow-md scale-[1.02]"
                  : "hover:bg-gray-50 hover:shadow-sm hover:-translate-y-0.5"
              }`}
            >
              {/* Active Left Accent */}
              {isActive && (
                <span className="absolute left-0 top-3 bottom-3 w-1 bg-indigo-600 rounded-r-full"></span>
              )}

              <div className="flex gap-3">
                {/* Avatar */}
                <div
                  className={`w-11 h-11 rounded-xl flex items-center justify-center
                  transition-all duration-300
                  ${
                    isActive
                      ? "bg-indigo-600 shadow-md"
                      : "bg-gray-200 group-hover:bg-indigo-200"
                  }`}
                >
                  <MessageCircle
                    size={20}
                    className={`transition-colors duration-300 ${
                      isActive ? "text-white" : "text-gray-600"
                    }`}
                  />
                </div>

                {/* Chat Info */}
                <div>
                  <p
                    className={`font-semibold transition-colors duration-300 ${
                      isActive ? "text-indigo-700" : "text-gray-900"
                    }`}
                  >
                    {chat.name}
                  </p>
                  <p className="text-sm text-gray-500 truncate max-w-42.5">
                    {chat.lastMessage}
                  </p>
                </div>
              </div>

              {/* Unread Badge */}
              {chat.unread > 0 && (
                <span className="text-xs font-semibold bg-indigo-600 text-white px-2.5 py-1 rounded-full shadow-sm
                animate-pulse">
                  {chat.unread}
                </span>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default ChatList;
