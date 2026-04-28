import React from "react";
import MoreHorizIcon from "@mui/icons-material/MoreHoriz";

export const Card = ({ title, body, footer, color }) => {
  return (
    <div
      className={`p-6 rounded-2xl flex-1 min-w-[200px] shadow-sm hover:shadow-md transition-shadow cursor-pointer ${
        color || "bg-white"
      }`}
    >
      <div className="flex items-center justify-between mb-4">
        <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider px-2 py-1 rounded-full bg-white/60">
          {title}
        </span>
        <MoreHorizIcon className="text-gray-400" fontSize="small" />
      </div>
      <h1 className="text-3xl font-bold text-gray-800 my-2">{body}</h1>
      <p className="text-sm font-medium text-gray-500 mt-2">{footer}</p>
    </div>
  );
};
