import React, { useState, useEffect } from "react";
import axios from "axios";
import { MessageCircle, Search } from "lucide-react";
import socket from "../../socket2";

const ChatList = ({ activeChat, setActiveChat }) => {
  const [chats, setChats] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [unreadCounts, setUnreadCounts] = useState({});
  const [lastMessages, setLastMessages] = useState({});

  // ✅ Fetch all employees
  useEffect(() => {
    axios
      .get("http://localhost:3000/employee/show")
      .then((res) => setChats(res.data))
      .catch((err) => console.log(err));
  }, []);

  // ✅ Fetch last message + unread count + sort by time
  useEffect(() => {
    if (chats.length === 0) return;

    const fetchAll = async () => {
      const lastMsgsTemp = {};

      await Promise.all(
        chats.map(async (chat) => {
          try {
            const res = await axios.get(
              `http://localhost:3000/emp/messages/${chat._id}`
            );
            const messages = res.data;
            if (messages.length === 0) return;

            // ✅ last message
            const last = messages[messages.length - 1];
            lastMsgsTemp[chat._id] = last;

            // ✅ unread count
            const unread = messages.filter(
              (m) => m.senderId === chat._id && !m.isRead
            ).length;
            setUnreadCounts((prev) => ({ ...prev, [chat._id]: unread }));
          } catch (err) {
            console.log(err);
          }
        })
      );

      setLastMessages(lastMsgsTemp);

      // ✅ Sort chats by last message time
      setChats((prev) =>
        [...prev].sort((a, b) => {
          const timeA = lastMsgsTemp[a._id]?.createdAt
            ? new Date(lastMsgsTemp[a._id].createdAt)
            : new Date(0);
          const timeB = lastMsgsTemp[b._id]?.createdAt
            ? new Date(lastMsgsTemp[b._id].createdAt)
            : new Date(0);
          return timeB - timeA;
        })
      );
    };

    fetchAll();
  }, [chats.length]);

  // ✅ Realtime - update last message + unread count + move to top
  useEffect(() => {
    socket.on("newMessage", (message) => {
      const senderId = message.senderId;

      // ✅ update last message
      setLastMessages((prev) => ({ ...prev, [senderId]: message }));

      // ✅ increment unread count only if not active chat
      if (activeChat?._id !== senderId) {
        setUnreadCounts((prev) => ({
          ...prev,
          [senderId]: (prev[senderId] || 0) + 1,
        }));
      }

      // ✅ move this chat to top
      setChats((prev) => {
        const updated = prev.filter((c) => c._id !== senderId);
        const sender = prev.find((c) => c._id === senderId);
        return sender ? [sender, ...updated] : prev;
      });
    });

    return () => socket.off("newMessage");
  }, [activeChat]);

  // ✅ Clear unread count + mark as read in DB
  const handleChatClick = async (chat) => {
    setActiveChat(chat);
    setUnreadCounts((prev) => ({ ...prev, [chat._id]: 0 }));

    // ✅ mark messages as read in DB
    try {
      await axios.put(
        `http://localhost:3000/emp/messages/read/${chat._id}`,
        {},
        { withCredentials: true }
      );
    } catch (err) {
      console.log(err);
    }
  };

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
          <p className="text-center text-gray-400 mt-4">No users found</p>
        ) : (
          filteredChats.map((chat) => {
            const isActive = activeChat?._id === chat._id;
            const unread = unreadCounts[chat._id] || 0;
            const lastMsg = lastMessages[chat._id];

            return (
              <li
                key={chat._id}
                onClick={() => handleChatClick(chat)}
                className={`relative cursor-pointer rounded-2xl p-4 flex justify-between items-start
                transition-all duration-300
                ${isActive ? "bg-indigo-50 shadow-md" : "hover:bg-gray-50"}`}
              >
                <div className="flex gap-3 flex-1 min-w-0">
                  {/* Avatar */}
                  <div className="w-11 h-11 rounded-xl flex-shrink-0 flex items-center justify-center bg-gray-200">
                    <MessageCircle size={20} className="text-gray-600" />
                  </div>

                  {/* Chat Info */}
                  <div className="flex-1 min-w-0">
                    {/* ✅ Bold name if unread */}
                    <p className={`truncate ${unread > 0 ? "font-bold text-gray-900" : "font-semibold text-gray-900"}`}>
                      {chat.name}
                    </p>
                    {/* ✅ Bold last message if unread */}
                    <p className={`text-sm truncate ${unread > 0 ? "font-semibold text-gray-800" : "text-gray-500"}`}>
                      {lastMsg ? lastMsg.text : chat.email}
                    </p>
                  </div>
                </div>

                {/* ✅ Right side - time + unread count */}
                <div className="flex flex-col items-end gap-1 ml-2 flex-shrink-0">
                  {/* ✅ Time */}
                  {lastMsg && (
                    <p className={`text-xs ${unread > 0 ? "text-indigo-600 font-semibold" : "text-gray-400"}`}>
                      {new Date(lastMsg.createdAt).toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </p>
                  )}
                  {/* ✅ Unread badge - only show if unread > 0 */}
                  {unread > 0 && (
                    <span className="bg-indigo-600 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                      {unread > 99 ? "99+" : unread}
                    </span>
                  )}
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