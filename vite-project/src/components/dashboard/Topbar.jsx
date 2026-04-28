import React from "react";
import {
  Search,
  Chat,
  ExitToApp,
  SupervisedUserCircleOutlined,
} from "@mui/icons-material";

const Topbar = ({ signOut , name }) => {
  return (
    <div className="flex justify-between items-center bg-white py-4 px-8 shadow-sm sticky top-0 z-10">
      <div className="flex items-center gap-3 bg-gray-100 rounded-full px-4 py-2 w-1/3 border border-gray-200 focus-within:ring-2 focus-within:ring-indigo-300 transition-all">
        <Search className="text-gray-400" />
        <input
          type="text"
          placeholder="Search..."
          className="bg-transparent border-none outline-none text-sm text-gray-700 w-full placeholder-gray-400"
        />
      </div>
      <div className="flex items-center gap-4">
        <button className="p-2 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-full transition-colors">
          <Chat />
        </button>
        <button
          onClick={signOut}
          className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-full transition-colors"
        >
          <ExitToApp />
        </button>
        <button className="flex items-center gap-2 px-4 py-2 bg-indigo-50 text-indigo-700 rounded-full hover:bg-indigo-100 transition-colors">
          <SupervisedUserCircleOutlined />
          <span className="text-sm font-semibold">{name}</span>
        </button>
      </div>
    </div>
  );
};

export default Topbar;
