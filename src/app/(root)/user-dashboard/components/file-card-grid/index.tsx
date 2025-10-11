import React from "react";
import { FileItem, FileType } from "@/types";
import { useFileActions } from "../../hooks/useFileActions";
import SelectionCheckbox from "../selection-checkbox";
import StarButton from "../star-button";
import SharedIndicator from "../shared-indicator";
import FileIcon from "../file-icon";
import ContextMenu from "../context-menu";
import RenameInput from "../rename-input";
import FileInfo from "../file-info";
import { getFileColor } from "@/utils/file-utils";

interface FileCardGridProps {
  file: FileItem;
  isSelected: boolean;
  onSelect: (id: string) => void;
  onDoubleClick: (file: FileItem) => void;
  onStar: (id: string) => void;
  onShare: (id: string) => void;
  onRename: (id: string, newName: string) => void;
  onDelete: (id: string) => void;
  onDownload: (id: string) => void;
}

const FileCardGrid: React.FC<FileCardGridProps> = ({
  file,
  isSelected,
  onSelect,
  onDoubleClick,
  onStar,
  onShare,
  onRename,
  onDelete,
  onDownload,
}) => {
  const {
    isMenuOpen,
    isRenaming,
    handleClick,
    handleDoubleClick,
    handleStar,
    handleRename,
    handleRenameCancel,
    handleMenuClose,
    handleMenuToggle, // FIX: Ab ye properly mil raha hai
    menuActions,
  } = useFileActions({
    file,
    onSelect,
    onDoubleClick,
    onStar,
    onShare,
    onRename,
    onDelete,
    onDownload,
  });

  function lightenColor(hex: string, amount: number): string {
    const col = hex.replace("#", "");
    const num = parseInt(col, 16);

    const r = Math.min(255, ((num >> 16) & 0xff) + amount);
    const g = Math.min(255, ((num >> 8) & 0xff) + amount);
    const b = Math.min(255, (num & 0xff) + amount);

    return `#${((r << 16) | (g << 8) | b).toString(16).padStart(6, "0")}`;
  }

  let bgColor = getFileColor(file.type as FileType);
  bgColor = lightenColor(bgColor, 150);

  return (
    <div
      className={`relative group bg-white border-1 rounded-lg  transition-all duration-200 hover:shadow-md cursor-pointer ${
        isSelected
          ? "border-blue-500 bg-blue-50 shadow-md"
          : "border-gray-200 hover:border-gray-300 "
      }`}
      onClick={handleClick}
      onDoubleClick={handleDoubleClick}
    >
      {/* Selection Checkbox */}
      <SelectionCheckbox isSelected={isSelected} viewMode="grid" />

      {/* Star Button */}
      <StarButton
        isStarred={file.isStarred}
        onClick={handleStar}
        viewMode="grid"
      />

      {/* Context Menu */}
      <ContextMenu
        isOpen={isMenuOpen}
        onClose={handleMenuClose}
        onOpen={menuActions.onOpen}
        onDownload={menuActions.onDownload}
        onRename={menuActions.onRename}
        onShare={menuActions.onShare}
        onToggle={handleMenuToggle}
        onDelete={menuActions.onDelete}
        viewMode="grid"
      />

      {/* Shared Indicator */}
      <SharedIndicator isShared={file.isShared} viewMode="grid" />

      {/* Card Content */}
      <div className="p-0 flex flex-col items-center text-center">
        {/* File Icon or Thumbnail */}
        <div
          style={{ backgroundColor: bgColor }}
          className="mb-3    h-30 rounded-tl-lg rounded-tr-lg w-full flex items-center justify-center "
        >
          <FileIcon file={file} size="md" />
        </div>

        {/* File Name */}
        <div className="w-full mb-2  text-start px-2">
          {isRenaming ? (
            <RenameInput
              isRenaming={isRenaming}
              initialValue={file.name}
              onSubmit={handleRename}
              onCancel={handleRenameCancel}
              viewMode="grid"
            />
          ) : (
            <h3
              className="text-sm font-medium text-gray-900 truncate"
              title={file.name}
            >
              {file.name}
            </h3>
          )}
        </div>

        {/* File Info */}
        <FileInfo file={file} viewMode="grid" />
      </div>
    </div>
  );
};

export default FileCardGrid;
