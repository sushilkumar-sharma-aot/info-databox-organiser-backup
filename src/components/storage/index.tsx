import React from "react";

interface StorageBarProps {
  used: number; // e.g., 5.2
  total: number; // e.g., 7
  percent: number; // e.g., 70
}

const StorageBar: React.FC<StorageBarProps> = ({ used, total, percent }) => {
  return (
    <div className="flex h-20 w-full px-2 border border-[#EEEEEE] items-center bg-white">
      <div className="relative w-16 h-16 flex items-center justify-center">
        <svg width="64" height="64" viewBox="0 0 64 64">
          <circle
            cx="32"
            cy="32"
            r="26"
            fill="none"
            stroke="#FDEBC8"
            strokeWidth="7"
          />
          <circle
            cx="32"
            cy="32"
            r="26"
            fill="none"
            stroke="#FFA500"
            strokeWidth="7"
            strokeDasharray={2 * Math.PI * 26}
            strokeDashoffset={2 * Math.PI * 26 * (1 - percent / 100)}
            strokeLinecap="round"
            style={{ transition: "stroke-dashoffset 0.5s" }}
          />
        </svg>
        <span className="absolute inset-0 flex items-center justify-center font-bold text-lg">
          {percent}%
        </span>
      </div>
      <div className="ml-4 flex flex-col justify-center">
        <div className="font-semibold text-[12px] text-gray-700">Storage</div>
        <div className="text-sm text-gray-500">
          {used}GB / {total} GB
        </div>
        <button className="mt-1 px-1 py-1 bg-gray-200 rounded text-xs font-medium text-gray-700">
          Manage storage
        </button>
      </div>
    </div>
  );
};

export default StorageBar;
