// utils/fileUtils.tsx
import React from 'react';
import { FileType, FileItem } from '../types';

type IconStyle = Partial<React.CSSProperties>; 
// File Icons Components
export const FolderIcon: React.FC<{ className?: string, style?: IconStyle }> = ({ className = "w-6 h-6" }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M10 4H4c-1.11 0-2 .89-2 2v12c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V8c0-1.11-.89-2-2-2h-8l-2-2z"/>
  </svg>
);

export const ImageIcon: React.FC<{ className?: string }> = ({ className = "w-6 h-6" }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z"/>
  </svg>
);

export const PdfIcon: React.FC<{ className?: string }> = ({ className = "w-6 h-6" }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M20 2H8c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-8.5 7.5c0 .83-.67 1.5-1.5 1.5H9v2H7.5V7H10c.83 0 1.5.67 1.5 1.5v1zm5 2c0 .83-.67 1.5-1.5 1.5h-2.5V7H15c.83 0 1.5.67 1.5 1.5v3zm4-3H19v1h1.5V11H19v1h-1.5V7h3v1.5zM9 9.5h1v-1H9v1z"/>
  </svg>
);

export const WordIcon: React.FC<{ className?: string }> = ({ className = "w-6 h-6" }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M18,20H6V4H13V9H18V20Z"/>
  </svg>
);

export const ExcelIcon: React.FC<{ className?: string }> = ({ className = "w-6 h-6" }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M16,2H8A2,2 0 0,0 6,4V20A2,2 0 0,0 8,22H16A2,2 0 0,0 18,20V4A2,2 0 0,0 16,2M16,20H8V4H16V20M10.5,7.5L12,10.5L13.5,7.5H15.5L13,12L15.5,16.5H13.5L12,13.5L10.5,16.5H8.5L11,12L8.5,7.5H10.5Z"/>
  </svg>
);

export const PowerPointIcon: React.FC<{ className?: string }> = ({ className = "w-6 h-6" }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M16,2H8A2,2 0 0,0 6,4V20A2,2 0 0,0 8,22H16A2,2 0 0,0 18,20V4A2,2 0 0,0 16,2M16,20H8V4H16V20M10.5,11.5V17H12V14.5H13.75A1.75,1.75 0 0,0 15.5,12.75V10.25A1.75,1.75 0 0,0 13.75,8.5H10.5V11.5M12,10H13.75A.25,.25 0 0,1 14,10.25V12.75A.25,.25 0 0,1 13.75,13H12V10Z"/>
  </svg>
);

export const TextIcon: React.FC<{ className?: string }> = ({ className = "w-6 h-6" }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M18,20H6V4H13V9H18V20Z"/>
  </svg>
);

export const JsonIcon: React.FC<{ className?: string }> = ({ className = "w-6 h-6" }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M5,3H7V5H5V10A2,2 0 0,1 3,12A2,2 0 0,1 5,14V19H7V21H5C3.93,20.73 3,20.1 3,19V15A2,2 0 0,0 1,13H0V11H1A2,2 0 0,0 3,9V5A2,2 0 0,1 5,3M19,3A2,2 0 0,1 21,5V9A2,2 0 0,0 23,11H24V13H23A2,2 0 0,0 21,15V19A2,2 0 0,1 19,21H17V19H19V14A2,2 0 0,1 21,12A2,2 0 0,1 19,10V5H17V3H19M12,15A1,1 0 0,1 13,16A1,1 0 0,1 12,17A1,1 0 0,1 11,16A1,1 0 0,1 12,15M8,15A1,1 0 0,1 9,16A1,1 0 0,1 8,17A1,1 0 0,1 7,16A1,1 0 0,1 8,15M16,15A1,1 0 0,1 17,16A1,1 0 0,1 16,17A1,1 0 0,1 15,16A1,1 0 0,1 16,15Z"/>
  </svg>
);

export const VideoIcon: React.FC<{ className?: string }> = ({ className = "w-6 h-6" }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M17,10.5V7A1,1 0 0,0 16,6H4A1,1 0 0,0 3,7V17A1,1 0 0,0 4,18H16A1,1 0 0,0 17,17V13.5L21,17.5V6.5L17,10.5Z"/>
  </svg>
);

export const AudioIcon: React.FC<{ className?: string }> = ({ className = "w-6 h-6" }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M14,3.23V5.29C16.89,6.15 19,8.83 19,12C19,15.17 16.89,17.85 14,18.71V20.77C18,19.86 21,16.28 21,12C21,7.72 18,4.14 14,3.23M16.5,12C16.5,10.23 15.5,8.71 14,7.97V16C15.5,15.29 16.5,13.76 16.5,12M3,9V15H7L12,20V4L7,9H3Z"/>
  </svg>
);

export const ZipIcon: React.FC<{ className?: string }> = ({ className = "w-6 h-6" }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M18,20H6V4H13V9H18V20Z"/>
  </svg>
);

export const FileIcon: React.FC<{ className?: string }> = ({ className = "w-6 h-6" }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M18,20H6V4H13V9H18V20Z"/>
  </svg>
);

// File type configurations
export const fileTypeConfigs = {
  folder: {
    icon: FolderIcon,
    color: '#4F46E5',
    extensions: [],
    category: 'folder'
  },
  image: {
    icon: ImageIcon,
    color: '#059669',
    extensions: ['jpg', 'jpeg', 'png', 'gif', 'svg', 'bmp', 'webp'],
    category: 'media'
  },
  pdf: {
    icon: PdfIcon,
    color: '#DC2626',
    extensions: ['pdf'],
    category: 'document'
  },
  word: {
    icon: WordIcon,
    color: '#2563EB',
    extensions: ['doc', 'docx'],
    category: 'document'
  },
  excel: {
    icon: ExcelIcon,
    color: '#16A34A',
    extensions: ['xls', 'xlsx', 'csv'],
    category: 'document'
  },
  powerpoint: {
    icon: PowerPointIcon,
    color: '#EA580C',
    extensions: ['ppt', 'pptx'],
    category: 'document'
  },
  text: {
    icon: TextIcon,
    color: '#6B7280',
    extensions: ['txt', 'md', 'rtf'],
    category: 'document'
  },
  json: {
    icon: JsonIcon,
    color: '#EAB308',
    extensions: ['json', 'xml', 'yaml', 'yml'],
    category: 'code'
  },
  video: {
    icon: VideoIcon,
    color: '#7C2D12',
    extensions: ['mp4', 'avi', 'mov', 'wmv', 'flv', 'webm'],
    category: 'media'
  },
  audio: {
    icon: AudioIcon,
    color: '#BE123C',
    extensions: ['mp3', 'wav', 'flac', 'aac', 'ogg'],
    category: 'media'
  },
  zip: {
    icon: ZipIcon,
    color: '#7C3AED',
    extensions: ['zip', 'rar', '7z', 'tar', 'gz'],
    category: 'archive'
  },
  other: {
    icon: FileIcon,
    color: '#6B7280',
    extensions: [],
    category: 'other'
  }
};

// Utility functions
export const getFileIcon = (type: FileType) => {
  return fileTypeConfigs[type]?.icon || FileIcon;
};

export const getFileColor = (type: FileType) => {
  return fileTypeConfigs[type]?.color || '#6B7280';
};

export const getFileTypeFromExtension = (fileName: string): FileType => {
  const extension = fileName.split('.').pop()?.toLowerCase() || '';
  
  for (const [type, config] of Object.entries(fileTypeConfigs)) {
    if (config.extensions.includes(extension as never)) {
      return type as FileType;
    }
  }
  
  return 'other';
};

export const formatFileSize = (size: string | null): string => {
  if (!size) return '';
  return size;
};

export const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  const now = new Date();
  const diffTime = Math.abs(now.getTime() - date.getTime());
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  
  if (diffDays === 1) {
    return 'Yesterday';
  } else if (diffDays < 7) {
    return `${diffDays} days ago`;
  } else if (diffDays < 30) {
    return `${Math.ceil(diffDays / 7)} weeks ago`;
  } else {
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  }
};

export const sortFiles = (files: FileItem[], sortBy: string, sortOrder: 'asc' | 'desc'): FileItem[] => {
  return [...files].sort((a, b) => {
    let comparison = 0;
    
    switch (sortBy) {
      case 'name':
        comparison = a.name.localeCompare(b.name);
        break;
      case 'date':
        comparison = new Date(a.dateModified).getTime() - new Date(b.dateModified).getTime();
        break;
      case 'size':
        // Handle folders and files without size
        if (!a.size && !b.size) return 0;
        if (!a.size) return -1;
        if (!b.size) return 1;
        
        // const sizeA = parseFloat(a.size.split(' ')[0]);
        // const sizeB = parseFloat(b.size.split(' ')[0]);
        const sizeA = parseFloat(a.size);
        const sizeB = parseFloat(b.size);
        comparison = sizeA - sizeB;
        break;
      case 'type':
        comparison = a.type.localeCompare(b.type);
        break;
      default:
        return 0;
    }
    
    return sortOrder === 'asc' ? comparison : -comparison;
  });
};

export const filterFiles = (files: FileItem[], filterType: FileType | 'all', searchQuery: string): FileItem[] => {
  let filteredFiles = files;
  
  // Filter by type
  if (filterType !== 'all') {
    filteredFiles = filteredFiles.filter(file => file.type === filterType);
  }
  
  // Filter by search query
  if (searchQuery) {
    const query = searchQuery.toLowerCase();
    filteredFiles = filteredFiles.filter(file =>
      file.name.toLowerCase().includes(query) ||
      file.type.toLowerCase().includes(query) ||
      file.owner.toLowerCase().includes(query)
    );
  }
  
  return filteredFiles;
};