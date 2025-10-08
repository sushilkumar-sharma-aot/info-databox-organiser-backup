import React, { useState, useRef, useEffect } from 'react';

interface RenameInputProps {
  isRenaming: boolean;
  initialValue: string;
  onSubmit: (newName: string) => void;
  onCancel: () => void;
  viewMode?: 'grid' | 'list';
  className?: string;
}

const RenameInput: React.FC<RenameInputProps> = ({
  isRenaming,
  initialValue,
  onSubmit,
  onCancel,
  viewMode = 'grid',
  className = ''
}) => {
  const [value, setValue] = useState(initialValue);
  const inputRef = useRef<HTMLInputElement>(null);

  // Reset value when initialValue changes or when starting to rename
  useEffect(() => {
    setValue(initialValue);
  }, [initialValue, isRenaming]);

  // Focus input when renaming starts
  useEffect(() => {
    if (isRenaming && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [isRenaming]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (value.trim() && value !== initialValue) {
      onSubmit(value.trim());
    } else {
      onCancel();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      onCancel();
    }
  };

  const handleBlur = () => {
    onCancel();
  };

  if (!isRenaming) {
    return null;
  }

  const inputClasses = viewMode === 'grid'
    ? "w-full text-sm font-medium text-center bg-white border border-blue-500 rounded px-2 py-1 focus:outline-none"
    : "w-full text-sm font-medium bg-white border border-blue-500 rounded px-2 py-1 focus:outline-none";

  const formClasses = viewMode === 'list' ? "max-w-xs" : "";

  return (
    <form onSubmit={handleSubmit} className={`${formClasses} ${className}`}>
      <input
        ref={inputRef}
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onBlur={handleBlur}
        onKeyDown={handleKeyDown}
        className={inputClasses}
      />
    </form>
  );
};

export default RenameInput;