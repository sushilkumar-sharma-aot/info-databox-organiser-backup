import React, { useRef, useEffect } from 'react';

interface ContextMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onOpen: () => void;
  onDownload: () => void;
  onToggle?: (e: React.MouseEvent) => void; 
  onRename: () => void;
  onShare: () => void;
  onDelete: () => void;
  viewMode?: 'grid' | 'list';
  className?: string;
}

const ContextMenu: React.FC<ContextMenuProps> = ({
  isOpen,
  onClose,
  onOpen,
  onDownload,
  onToggle, 
  onRename,
  onShare,
  onDelete,
  viewMode = 'grid',
  className = ''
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
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen, onClose, onOpen]);

  const handleMenuToggle = (e: React.MouseEvent) => {
    console.log("Context menu button clicked");
    e.stopPropagation();
    
    if (onToggle) {
      onToggle(e); // Parent component se handle kar rahe hain
    } else {
      // Fallback agar onToggle nahi hai
      if (isOpen) {
        onClose();
      } else {
        // Manual toggle logic
        console.log("Opening menu manually");
      }
    }
    
    console.log(`Menu is now: ${!isOpen ? 'open' : 'closed'}`);
  };
  

  const buttonClasses = viewMode === 'grid'
    ? "opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded-full hover:bg-gray-100"
    : "opacity-0 group-hover:opacity-100 p-1 rounded hover:bg-gray-200 transition-opacity";

  const containerClasses = viewMode === 'grid'
    ? "absolute top-2 right-2 z-10"
    : "relative";

  return (
    <div className={`${containerClasses} ${className} `} ref={menuRef}>
      <button
        onClick={handleMenuToggle}
        className={buttonClasses}
      >
        <svg className="w-4 h-4 text-gray-600" fill="currentColor" viewBox="0 0 20 20">
          <path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z" />
        </svg>
      </button>

      {/* Context Menu Dropdown */}
      {isOpen && (
        <div className="absolute right-0 mt-1 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-1 z-50">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onOpen();
              onClose();
            }}
            className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
          >
            Open
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onDownload();
              onClose();
            }}
            className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
          >
            Download
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onRename();
              onClose();
            }}
            className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
          >
            Rename
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onShare();
              onClose();
            }}
            className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
          >
            Share
          </button>
          <hr className="my-1" />
          <button
            onClick={(e) => {
              e.stopPropagation();
              onDelete();
              onClose();
            }}
            className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50"
          >
            Delete
          </button>
        </div>
      )}
    </div>
  );
};

export default ContextMenu;