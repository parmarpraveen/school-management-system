import React from "react";
import LeftSideNavBar from "./leftsidemenu/LeftSideNavBar";

const LeftSideMenu = () => {

  return (
    <div className="w-56 bg-white h-screen shadow-xl flex flex-col transition-all duration-300 sticky top-0 z-10">
      <div className="p-6 flex items-center justify-center border-b border-gray-100">
        <h1 className="text-2xl font-bold text-indigo-600 tracking-wider">
          School<span className="text-gray-800">App</span>
        </h1>
      </div>

      <LeftSideNavBar />
      <div className="p-4 border-t border-gray-100">
        <div className="bg-indigo-50 rounded-xl p-4">
          <h4 className="text-xs font-semibold text-indigo-800 uppercase mb-2">
            Pro Tip
          </h4>
          <p className="text-xs text-indigo-600 opacity-80">
            Check reports for monthly summary.
          </p>
        </div>
      </div>
    </div>
  );
};

export default LeftSideMenu;
