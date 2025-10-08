import React from 'react';
import { formatFileSize, formatDate } from '@/utils/file-utils';

interface FileInfoProps {
  file: {
    type: string;
    size: string | null;
    dateModified: string;
    itemsCount?: number | null;
    owner?: string;
  };
  viewMode?: 'grid' | 'list';
  className?: string;
}

const FileInfo: React.FC<FileInfoProps> = ({ file, viewMode = 'grid', className = '' }) => {
  if (viewMode === 'grid') {
    return (
      <div className={`text-xs text-gray-500  flex  w-full px-2  space-y-1 ${className}`}>
        <div className="flex items-center justify-start space-x-2">
          {file.type === 'folder' ? (
            <span>{file.itemsCount} items</span>
          ) : (
            <span>{formatFileSize(file.size)}</span>
          )}
        </div>
        <div>{formatDate(file.dateModified)}</div>
      </div>
    );
  }

  // List view - returns individual components for flexible layout
  return (
    <>
      {/* File Size */}
      <div className="w-20 text-sm  text-gray-500 mr-4">
        {file.type === 'folder' ? (
          <span>{file.itemsCount} items</span>
        ) : (
          <span>{formatFileSize(file.size)}</span>
        )}
      </div>

      {/* Date Modified */}
      <div className="w-24 text-sm text-gray-500 mr-4">
        {formatDate(file.dateModified)}
      </div>

      {/* Owner */}
      <div className="w-24 text-sm text-gray-500 mr-4 truncate">
        {file.owner}
      </div>
    </>
  );
};

export default FileInfo;