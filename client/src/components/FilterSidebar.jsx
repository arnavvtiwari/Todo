import React from "react";
import AutorenewIcon from "@mui/icons-material/Autorenew";
import UpcomingIcon from "@mui/icons-material/Upcoming";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import { useDispatch } from "react-redux";
import { openAddTaskModal } from "../features/uiSlice";
import { useNavigate } from "react-router-dom";

const FilterSidebar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate()
  const tabs = [
    {
      name: "All",
      icon: <UpcomingIcon className="text-gray-600" />,
    },
    {
      name: "Completed",
      icon: <CheckCircleOutlineIcon className="text-gray-600" />,
    },
    {
      name: "Ongoing",
      icon: <AutorenewIcon className="text-gray-600" />,
    }
  ];

  return (
    <div className="h-full w-64 bg-white border-r border-gray-200 p-6 shadow-md flex flex-col">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-800 cursor-pointer hover:underline-offset-4" onClick={()=>navigate('/home')}>TaskFlow</h1>
      </div>

      <div className="flex flex-col gap-2">
        {tabs.map((tab, index) => (
          <div
            key={index}
            className="flex items-center gap-3 px-4 py-3 rounded-lg cursor-pointer transition-all duration-200 hover:bg-blue-50 hover:text-blue-600 text-gray-700"
          >
            {tab.icon}
            <span className="font-medium">{tab.name}</span>
          </div>
        ))}
      </div>
      <button
        className=" mt-auto text-white bg-[#4a91e2] py-2 px-4 border rounded-lg  hover:bg-blue-50 hover:text-blue-600 cursor-pointer"
        onClick={() => dispatch(openAddTaskModal())}
      >
        Add New Task
      </button>
    </div>
  );
};

export default FilterSidebar;
