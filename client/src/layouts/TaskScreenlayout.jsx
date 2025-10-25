import React from "react";
import Topbar from "../components/Topbar";
import FilterSidebar from "../components/FilterSidebar";

const HomeLayout = ({ children }) => {
  return (
    <div className="flex h-screen w-full bg-gray-50">
      {/* FilterSidebar always on the left */}
      <FilterSidebar />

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
