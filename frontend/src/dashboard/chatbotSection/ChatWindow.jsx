import { Send } from "lucide-react";

const ChatWindow = ({ isOpen, onClose }) => {
    return (
        <div
            className={`
                absolute bottom-20 right-0
                w-90 h-115
                bg-white rounded-2xl
                border-none
                shadow-[0_20px_40px_rgba(0,0,0,0.18)]
                flex flex-col overflow-hidden
                transform transition-all duration-300 ease-out
                ${isOpen
                    ? "opacity-100 translate-y-0 scale-100"
                    : "opacity-0 translate-y-6 scale-95 pointer-events-none"}
             `}
        >
            {/* Header */}
            <div className="px-4 py-3 bg-indigo-600 text-white flex items-center justify-between">

                {/* Title + Status */}
                <div>
                    <p className="font-medium leading-tight">Chat Support</p>
                    <p className="text-xs opacity-80">Online</p>
                </div>

                {/* Close Button */}
                <button
                    onClick={onClose}
                    className="text-white/80 hover:text-white text-lg leading-none"
                    aria-label="Close chat"
                >
                    ✕
                </button>

            </div>
            {/* Messages */}
            <div className="flex-1 p-4 bg-gray-50 space-y-4 overflow-y-auto text-sm">

                {/* Bot Intro */}
                <div className="flex items-start gap-2">
                    <div>
                        <div className="bg-white px-3 py-2 rounded-lg shadow-sm max-w-57">
                            Hi 👋 Welcome to the HR Management System.
                            I can help you manage employees easily.
                        </div>
                        <p className="text-xs text-gray-400 mt-1">09:45 AM</p>
                    </div>
                </div>

                {/* Bot Features */}
                <div className="flex items-start gap-2">
                    <div>
                        <div className="bg-white px-3 py-2 rounded-lg shadow-sm max-w-57">
                            You can ask me about:
                            <ul className="list-disc pl-4 mt-1">
                                <li>Add or manage employees</li>
                                <li>Assign roles & permissions</li>
                                <li>Update employee details</li>
                                <li>Deactivate or offboard employees</li>
                            </ul>
                        </div>
                        <p className="text-xs text-gray-400 mt-1">09:46 AM</p>
                    </div>
                </div>

                {/* User Message */}
                <div className="flex justify-end">
                    <div>
                        <div className="bg-indigo-600 text-white px-3 py-2 rounded-lg shadow-sm max-w-55">
                            How can I add a new employee?
                        </div>
                        <p className="text-xs text-gray-400 mt-1 text-right">09:47 AM</p>
                    </div>
                </div>

                {/* Bot Reply */}
                <div className="flex items-start gap-2">
                    <div>
                        <div className="bg-white px-3 py-2 rounded-lg shadow-sm max-w-57">
                            To add a new employee:
                            <ol className="list-decimal pl-4 mt-1">
                                <li>Go to <b>Add Employee</b></li>
                                <li>Fill personal & job details</li>
                                <li>Assign role & permissions</li>
                                <li>Click <b>Save</b></li>
                            </ol>
                        </div>
                        <p className="text-xs text-gray-400 mt-1">09:48 AM</p>
                    </div>
                </div>

                {/* Typing Indicator */}
                <div className="flex items-center gap-2">
                    <div className="bg-white px-3 py-2 rounded-lg shadow-sm">
                        <span className="animate-pulse">Typing...</span>
                    </div>
                </div>

            </div>

            {/* Input */}
            <div className="p-3 border-t border-gray-300 bg-white">
                <div className="relative flex items-center">
                    <input
                        placeholder="Ask about employees, roles, updates..."
                        className="w-full border rounded-lg px-3 py-2 pr-10 text-sm outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                    <button
                        className="absolute right-3 text-indigo-600 hover:text-indigo-800 transition"
                        title="Send"
                    >
                        <Send size={18} />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ChatWindow;
