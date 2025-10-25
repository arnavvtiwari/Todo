import React from "react";

const DataCard = ({ title, data, colour }) => {
  return (
    <div className="flex flex-col bg-white rounded-lg p-10 shadow flex-1 justify-center items-center">
      <span className="text-xl text-gray-500">{title}</span>
      <span className="text-4xl font-bold" style={{ color: colour }}>
        {data}
      </span>
    </div>
  );
};

export default DataCard;
