import React from "react";
import AccountCircleTwoToneIcon from "@mui/icons-material/AccountCircleTwoTone";
import NotificationsNoneOutlinedIcon from "@mui/icons-material/NotificationsNoneOutlined";
import SettingsOutlinedIcon from "@mui/icons-material/SettingsOutlined";
import SearchOutlinedIcon from "@mui/icons-material/SearchOutlined";

const Topbar = () => {
  return (
    <div className="flex items-center justify-between p-4 bg-gray-50  max-h-14 w-full">
      {/* Search bar */}
      <div className="relative flex-1 max-w-md">
        <SearchOutlinedIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" />
        <input
          type="text"
          placeholder="Search tasks..."
          className="w-full pl-10 pr-4 py-2 rounded-lg border bg-white border-gray-300 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-gray-200"
        />
      </div>

      {/* User, notifications, and settings */}
      <div className="flex items-center gap-6 ml-6">
        <NotificationsNoneOutlinedIcon className="text-gray-600 cursor-pointer hover:text-gray-800" />
        <SettingsOutlinedIcon className="text-gray-600 cursor-pointer hover:text-gray-800" />
        <div className="flex items-center gap-3">
          <AccountCircleTwoToneIcon className="text-gray-600 text-3xl" />
          <div className="flex flex-col">
            <span className="text-sm font-semibold text-gray-800">
              John Doe
            </span>
            <span className="text-xs text-gray-500">johndoe@example.com</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Topbar;
