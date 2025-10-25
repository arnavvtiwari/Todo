import React from "react";
import Topbar from "../components/Topbar";
import Sidebar from "../components/Sidebar";

const HomeLayout = ({ children }) => {
  return (
    <div className="flex h-screen w-full bg-gray-50">
      {/* Sidebar always on the left */}
      <Sidebar />

      {/* Right side (Topbar + Main Content) */}
      <div className="flex flex-col flex-1">
        {/* Topbar should align only with content area */}
        <Topbar />

        {/* Main content area */}
        <main className="flex-1 p-4 overflow-y-auto">{children}</main>
      </div>
    </div>
  );
};

export default HomeLayout;
