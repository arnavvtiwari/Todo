import React from "react";
import DashboardIcon from "@mui/icons-material/Dashboard";
import AssignmentIcon from "@mui/icons-material/Assignment";
import TodayIcon from "@mui/icons-material/Today";
import UpcomingIcon from "@mui/icons-material/Upcoming";
import WarningIcon from "@mui/icons-material/Warning";
import { useDispatch } from "react-redux";
import { openAddTaskModal } from "../features/uiSlice";
import { useLocation, useNavigate } from "react-router-dom";

const Sidebar = () => {
  const dispatch = useDispatch();
  const location = useLocation();
  const navigate = useNavigate();

  // Define tabs with a 'path' for routing
  const tabs = [
    { name: "Dashboard", icon: <DashboardIcon />, path: "/dashboard" },
    { name: "My Task", icon: <AssignmentIcon />, path: "/tasks" },
    { name: "Today", icon: <TodayIcon />, path: "/today" },
    { name: "Upcoming", icon: <UpcomingIcon />, path: "/upcoming" },
    { name: "Overdue", icon: <WarningIcon />, path: "/overdue" },
  ];

  return (
    <div className="h-full w-64 bg-white border-r border-gray-200 p-6 shadow-md flex flex-col">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-800">TaskFlow</h1>
      </div>

      {/* Tabs */}
      <div className="flex flex-col gap-2">
        {tabs.map((tab, index) => {
          const isActive = location.pathname === tab.path;

          return (
            <div
              key={index}
              onClick={() => navigate(tab.path)}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg cursor-pointer transition-all duration-200
                ${
                  isActive
                    ? "bg-blue-100 text-blue-600 font-semibold"
                    : "text-gray-700 hover:bg-blue-50 hover:text-blue-600"
                }`}
            >
              <div className={isActive ? "text-blue-600" : "text-gray-600"}>
                {tab.icon}
              </div>
              <span className="font-medium">{tab.name}</span>
            </div>
          );
        })}
      </div>

      {/* Add Task Button at the Bottom */}
      <button
        onClick={() => dispatch(openAddTaskModal())}
        className="mt-auto text-white bg-[#4a91e2] py-2 px-4 rounded-lg hover:bg-blue-700 hover:text-white"
      >
        + Add New Task
      </button>
    </div>
  );
};

export default Sidebar;
