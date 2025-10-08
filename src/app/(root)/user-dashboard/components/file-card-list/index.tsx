import React from 'react';
import { FileItem } from '@/types';
import { useFileActions } from '../../hooks/useFileActions';
import SelectionCheckbox from '../selection-checkbox';
import StarButton from '../star-button';
import SharedIndicator from '../shared-indicator';
import FileIcon from '../file-icon';
import ContextMenu from '../context-menu';
import RenameInput from '../rename-input';
import FileInfo from '../file-info';

interface FileCardListProps {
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

const FileCardList: React.FC<FileCardListProps> = ({
  file,
  isSelected,
  onSelect,
  onDoubleClick,
  onStar,
  onShare,
  onRename,
  onDelete,
  onDownload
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
    handleMenuToggle,  
    menuActions
  } = useFileActions({
    file,
    onSelect,
    onDoubleClick,
    onStar,
    onShare,
    onRename,
    onDelete,
    onDownload
  });

  return (
    <div
      className={`group flex items-center px-4 py-3 hover:bg-gray-50 border-b border-gray-100 cursor-pointer transition-colors ${
        isSelected ? 'bg-blue-50 border-blue-200' : ''
      }`}
      onClick={handleClick}
      onDoubleClick={handleDoubleClick}
    >
      {/* Selection Checkbox */}
      <SelectionCheckbox isSelected={isSelected} viewMode="list" />

      {/* File Icon */}
      <div className="flex items-center mr-3">
        <FileIcon file={file} size="sm" />
      </div>

      {/* File Name */}
      <div className="flex-1 min-w-0 mr-4">
        {isRenaming ? (
          <RenameInput
            isRenaming={isRenaming}
            initialValue={file.name}
            onSubmit={handleRename}
            onCancel={handleRenameCancel}
            viewMode="list"
          />
        ) : (
          <h3 className="text-sm font-medium text-gray-900 truncate" title={file.name}>
            {file.name}
          </h3>
        )}
      </div>

      {/* File Info */}
      <FileInfo file={file} viewMode="list" />

      {/* Actions */}
      <div className="flex items-center space-x-2">
        {/* Star */}
        <StarButton 
          isStarred={file.isStarred} 
          onClick={handleStar} 
          viewMode="list" 
        />

        {/* Shared Indicator */}
        <SharedIndicator isShared={file.isShared} viewMode="list" />

        {/* Menu */}
        <ContextMenu
          isOpen={isMenuOpen}
          onClose={handleMenuClose}
          onOpen={menuActions.onOpen}
          onToggle={handleMenuToggle}
          onDownload={menuActions.onDownload}
          onRename={menuActions.onRename}
          onShare={menuActions.onShare}
          onDelete={menuActions.onDelete}
          viewMode="list"
        />
      </div>
    </div>
  );
};

export default FileCardList;