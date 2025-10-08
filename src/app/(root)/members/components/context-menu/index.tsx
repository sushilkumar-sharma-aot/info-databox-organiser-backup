"use client";
import React, { useRef, useEffect } from "react";
import { UserContext } from "@/libs/modal-flow";

interface ContextMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onToggle?: (e: React.MouseEvent) => void;
  memberName: string;
  memberId: string;
  onStartFlow: (
    flowType: string,
    startStep: string,
    memberData: UserContext
  ) => void;
  memberData: UserContext; // Full member data for context
  viewMode?: "grid" | "list";
  className?: string;
}

const ContextMenu: React.FC<ContextMenuProps> = ({
  isOpen,
  onClose,
  onToggle,
  memberName,
  memberId,
  onStartFlow,
  memberData,
  viewMode = "grid",
  className = "",
}) => {
  const menuRef = useRef<HTMLDivElement>(null);

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen, onClose]);

  const handleMenuToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();

    if (onToggle) {
      onToggle(e);
    }
  };

  const menuItems = [
    {
      label: "Make admin",
      action: () => onStartFlow("admin", "make-admin", memberData),
      icon: "👑",
    },
    {
      label: "Suspend member",
      action: () => onStartFlow("suspend", "suspend-member", memberData),
      icon: "⏸️",
      condition: memberData.enabled,
    },
    {
      label: "Delete member",
      action: () => onStartFlow("delete", "transfer-data", memberData),
      icon: "🗑️",
      destructive: true,
    },
    {
      label: "Manage storage",
      action: () => onStartFlow("storage", "manage-storage", memberData),
      icon: "📦",
    },
  ];

  const buttonClasses =
    "p-2 rounded-full hover:bg-gray-100 transition-colors duration-200 flex items-center justify-center";

  return (
    <div className={`relative ${className}`} ref={menuRef}>
      <button
        onClick={handleMenuToggle}
        className={buttonClasses}
        type="button"
      >
        <svg
          className="w-4 h-4 text-gray-600"
          fill="currentColor"
          viewBox="0 0 20 20"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z" />
        </svg>
      </button>

      {/* Context Menu Dropdown */}
      {isOpen && (
        <div
          className="absolute right-0 top-full mt-1 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-1 z-[1000]"
          style={{ minWidth: "192px" }}
        >
          {menuItems
            .filter((item) => !item.condition || item.condition)
            .map((item, index) => (
              <button
                key={index}
                onClick={(e) => {
                  e.stopPropagation();
                  item.action();
                  onClose();
                }}
                className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-100 transition-colors duration-150 flex items-center space-x-2 ${
                  item.destructive
                    ? "text-red-600 hover:bg-red-50"
                    : "text-gray-700"
                }`}
              >
                {/* <span>{item.icon}</span> */}
                <span>{item.label}</span>
              </button>
            ))}
        </div>
      )}
    </div>
  );
};

export default ContextMenu;
