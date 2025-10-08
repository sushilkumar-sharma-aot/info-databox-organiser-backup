import { useState, useCallback } from 'react';
import { FileItem } from '@/types';

interface UseFileActionsProps {
  file: FileItem;
  onSelect?: (id: string) => void;
  onDoubleClick?: (file: FileItem) => void;
  onStar?: (id: string) => void;
  onShare?: (id: string) => void;
  onRename?: (id: string, newName: string) => void;
  onDelete?: (id: string) => void;
  onDownload?: (id: string) => void;
}

export const useFileActions = ({
  file,
  onSelect,
  onDoubleClick,
  onStar,
  onShare,
  onRename,
  onDelete,
  onDownload,
}: UseFileActionsProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isRenaming, setIsRenaming] = useState(false);

  const handleClick = useCallback(() => {
    onSelect?.(file.id);
  }, [onSelect, file.id]);

  const handleDoubleClick = useCallback(() => {
    onDoubleClick?.(file);
  }, [onDoubleClick, file]);

  const handleStar = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    onStar?.(file.id);
  }, [onStar, file.id]);

  const handleRename = useCallback((newName: string) => {
    onRename?.(file.id, newName);
    setIsRenaming(false);
  }, [onRename, file.id]);

  const handleRenameStart = useCallback(() => {
    setIsRenaming(true);
    setIsMenuOpen(false);
  }, []);

  const handleRenameCancel = useCallback(() => {
    setIsRenaming(false);
  }, []);

  const handleMenuClose = useCallback(() => {
    setIsMenuOpen(false);
  }, []);

  const handleMenuToggle = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    setIsMenuOpen(!isMenuOpen);
  }, [isMenuOpen]);
  const handleMenuOpen = useCallback(() => {
    setIsMenuOpen(true);
  }, []);


  const menuActions = useCallback(() => ({
    onOpen: () => onDoubleClick?.(file),
    onDownload: () => onDownload?.(file.id),
    onRename: handleRenameStart,
    onShare: () => onShare?.(file.id),
    onDelete: () => onDelete?.(file.id),
  }), [file, onDoubleClick, onDownload, onShare, onDelete, handleRenameStart]);

  return {
    isMenuOpen,
    isRenaming,
    handleClick,
    handleDoubleClick,
    handleStar,
    handleRename,
    handleRenameStart,
    handleRenameCancel,
    handleMenuClose,
    handleMenuToggle,
    handleMenuOpen,   // FIX: Ye bhi add kar rahe hain
    menuActions: menuActions(),
  };
};