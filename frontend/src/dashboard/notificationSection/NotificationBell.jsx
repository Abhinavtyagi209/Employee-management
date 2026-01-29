import { useState } from "react";
import { Bell } from "lucide-react";
import NotificationDropdown from "./NotificationDropdown";

const NotificationBell = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      {/* Dropdown hamesha mounted */}
      <NotificationDropdown
        isOpen={isOpen}
        closeDropdown={() => setIsOpen(false)}
      />

      <button
        onClick={() => setIsOpen((prev) => !prev)}
        className="relative p-2 rounded-full hover:bg-gray-100"
      >
        <Bell size={26} />

        {/* Badge */}
        <span className="absolute top-1 right-1 bg-red-500 text-white text-xs px-1.5 rounded-full">
          4
        </span>
      </button>
    </div>
  );
};

export default NotificationBell;
