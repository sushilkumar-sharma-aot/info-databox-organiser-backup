// 'use client';

// import React, { useState, useRef, useEffect } from 'react';
// import { FileCardProps } from '@/types';
// import { getFileIcon, getFileColor, formatFileSize, formatDate } from '@/utils/file-utils';

// const FileCard: React.FC<FileCardProps> = ({
//   file,
//   viewMode = 'grid',
//   isSelected = false,
//   onSelect,
//   onDoubleClick,
//   onStar,
//   onShare,
//   onRename,
//   onDelete,
//   onDownload
// }) => {
//   const [isMenuOpen, setIsMenuOpen] = useState(false);
//   const [isRenaming, setIsRenaming] = useState(false);
//   const [newName, setNewName] = useState(file.name);
//   const menuRef = useRef<HTMLDivElement>(null);
//   const inputRef = useRef<HTMLInputElement>(null);

//   const IconComponent = getFileIcon(file.type);
//   const iconColor = getFileColor(file.type);

//   // Close menu when clicking outside
//   useEffect(() => {
//     const handleClickOutside = (event: MouseEvent) => {
//       if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
//         setIsMenuOpen(false);
//       }
//     };

//     document.addEventListener('mousedown', handleClickOutside);
//     return () => document.removeEventListener('mousedown', handleClickOutside);
//   }, []);

//   // Focus input when renaming
//   useEffect(() => {
//     if (isRenaming && inputRef.current) {
//       inputRef.current.focus();
//       inputRef.current.select();
//     }
//   }, [isRenaming]);

//   const handleClick = () => {
//     if (onSelect) {
//       onSelect(file.id);
//     }
//   };

//   const handleDoubleClick = () => {
//     if (onDoubleClick) {
//       onDoubleClick(file);
//     }
//   };

//   const handleMenuToggle = (e: React.MouseEvent) => {
//     e.stopPropagation();
//     setIsMenuOpen(!isMenuOpen);
//   };

//   const handleStar = (e: React.MouseEvent) => {
//     e.stopPropagation();
//     if (onStar) {
//       onStar(file.id);
//     }
//   };

//   const handleRename = () => {
//     setIsRenaming(true);
//     setIsMenuOpen(false);
//   };

//   const handleRenameSubmit = (e: React.FormEvent) => {
//     e.preventDefault();
//     if (onRename && newName.trim() && newName !== file.name) {
//       onRename(file.id);
//     }
//     setIsRenaming(false);
//   };

//   const handleRenameCancel = () => {
//     setIsRenaming(false);
//     setNewName(file.name);
//   };

//   const handleKeyDown = (e: React.KeyboardEvent) => {
//     if (e.key === 'Escape') {
//       handleRenameCancel();
//     }
//   };

//   // Grid View Card
//   if (viewMode === 'grid') {
//     return (
//       <div
//         className={`relative group bg-white rounded-lg border-2 transition-all duration-200 hover:shadow-md cursor-pointer ${
//           isSelected 
//             ? 'border-blue-500 bg-blue-50 shadow-md' 
//             : 'border-gray-200 hover:border-gray-300'
//         }`}
//         onClick={handleClick}
//         onDoubleClick={handleDoubleClick}
//       >
//         {/* Selection Checkbox */}
//         {isSelected && (
//           <div className="absolute top-2 left-2 z-10">
//             <div className="w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center">
//               <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
//                 <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
//               </svg>
//             </div>
//           </div>
//         )}

//         {/* Star Button */}
//         <button
//           onClick={handleStar}
//           className={`absolute top-2 right-8 z-10 opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded-full hover:bg-gray-100 ${
//             file.isStarred ? 'opacity-100' : ''
//           }`}
//         >
//           <svg 
//             className={`w-4 h-4 ${file.isStarred ? 'text-yellow-400 fill-current' : 'text-gray-400'}`} 
//             fill={file.isStarred ? 'currentColor' : 'none'} 
//             stroke="currentColor" 
//             viewBox="0 0 24 24"
//           >
//             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
//           </svg>
//         </button>

//         {/* Menu Button */}
//         <div className="absolute top-2 right-2 z-10" ref={menuRef}>
//           <button
//             onClick={handleMenuToggle}
//             className="opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded-full hover:bg-gray-100"
//           >
//             <svg className="w-4 h-4 text-gray-600" fill="currentColor" viewBox="0 0 20 20">
//               <path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z" />
//             </svg>
//           </button>

//           {/* Context Menu */}
//           {isMenuOpen && (
//             <div className="absolute right-0 mt-1 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-1 z-50">
//               <button
//                 onClick={(e) => {
//                   e.stopPropagation();
//                   onDoubleClick?.(file);
//                   setIsMenuOpen(false);
//                 }}
//                 className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
//               >
//                 Open
//               </button>
//               <button
//                 onClick={(e) => {
//                   e.stopPropagation();
//                   onDownload?.(file.id);
//                   setIsMenuOpen(false);
//                 }}
//                 className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
//               >
//                 Download
//               </button>
//               <button
//                 onClick={(e) => {
//                   e.stopPropagation();
//                   handleRename();
//                 }}
//                 className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
//               >
//                 Rename
//               </button>
//               <button
//                 onClick={(e) => {
//                   e.stopPropagation();
//                   onShare?.(file.id);
//                   setIsMenuOpen(false);
//                 }}
//                 className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
//               >
//                 Share
//               </button>
//               <hr className="my-1" />
//               <button
//                 onClick={(e) => {
//                   e.stopPropagation();
//                   onDelete?.(file.id);
//                   setIsMenuOpen(false);
//                 }}
//                 className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50"
//               >
//                 Delete
//               </button>
//             </div>
//           )}
//         </div>

//         {/* Shared Indicator */}
//         {file.isShared && (
//           <div className="absolute bottom-2 right-2">
//             <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center">
//               <svg className="w-3 h-3 text-green-600" fill="currentColor" viewBox="0 0 20 20">
//                 <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3z" />
//               </svg>
//             </div>
//           </div>
//         )}

//         {/* Card Content */}
//         <div className="p-4 flex flex-col items-center text-center">
//           {/* File Icon or Thumbnail */}
//           <div className="mb-3 flex items-center justify-center">
//             {file.type === 'image' && file.thumbnail ? (
//               <div className="w-16 h-16 rounded-lg overflow-hidden bg-gray-100">
//                 <img 
//                   src={file.thumbnail} 
//                   alt={file.name}
//                   className="w-full h-full object-cover"
//                 />
//               </div>
//             ) : (
//               <div 
//                 className="w-16 h-16 rounded-lg flex items-center justify-center"
//                 style={{ backgroundColor: `${iconColor}15` }}
//               >
//                 <IconComponent 
//                   className="w-8 h-8" 
//                   style={{ color: iconColor }} 
//                 />
//               </div>
//             )}
//           </div>

//           {/* File Name */}
//           <div className="w-full mb-2">
//             {isRenaming ? (
//               <form onSubmit={handleRenameSubmit}>
//                 <input
//                   ref={inputRef}
//                   type="text"
//                   value={newName}
//                   onChange={(e) => setNewName(e.target.value)}
//                   onBlur={handleRenameCancel}
//                   onKeyDown={handleKeyDown}
//                   className="w-full text-sm font-medium text-center bg-white border border-blue-500 rounded px-2 py-1 focus:outline-none"
//                 />
//               </form>
//             ) : (
//               <h3 className="text-sm font-medium text-gray-900 truncate" title={file.name}>
//                 {file.name}
//               </h3>
//             )}
//           </div>

//           {/* File Info */}
//           <div className="text-xs text-gray-500 space-y-1">
//             <div className="flex items-center justify-center space-x-2">
//               {file.type === 'folder' ? (
//                 <span>{file.itemsCount} items</span>
//               ) : (
//                 <span>{formatFileSize(file.size)}</span>
//               )}
//             </div>
//             <div>{formatDate(file.dateModified)}</div>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   // List View Card
//   return (
//     <div
//       className={`group flex items-center px-4 py-3 hover:bg-gray-50 border-b border-gray-100 cursor-pointer transition-colors ${
//         isSelected ? 'bg-blue-50 border-blue-200' : ''
//       }`}
//       onClick={handleClick}
//       onDoubleClick={handleDoubleClick}
//     >
//       {/* Selection Checkbox */}
//       <div className="flex items-center mr-3">
//         {isSelected ? (
//           <div className="w-5 h-5 bg-blue-500 rounded flex items-center justify-center">
//             <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
//               <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
//             </svg>
//           </div>
//         ) : (
//           <div className="w-5 h-5 border-2 border-gray-300 rounded group-hover:border-gray-400"></div>
//         )}
//       </div>

//       {/* File Icon */}
//       <div className="flex items-center mr-3">
//         {file.type === 'image' && file.thumbnail ? (
//           <div className="w-8 h-8 rounded overflow-hidden bg-gray-100">
//             <img 
//               src={file.thumbnail} 
//               alt={file.name}
//               className="w-full h-full object-cover"
//             />
//           </div>
//         ) : (
//           <div 
//             className="w-8 h-8 rounded flex items-center justify-center"
//             style={{ backgroundColor: `${iconColor}15` }}
//           >
//             <IconComponent 
//               className="w-4 h-4" 
//               style={{ color: iconColor }} 
//             />
//           </div>
//         )}
//       </div>

//       {/* File Name */}
//       <div className="flex-1 min-w-0 mr-4">
//         {isRenaming ? (
//           <form onSubmit={handleRenameSubmit} className="max-w-xs">
//             <input
//               ref={inputRef}
//               type="text"
//               value={newName}
//               onChange={(e) => setNewName(e.target.value)}
//               onBlur={handleRenameCancel}
//               onKeyDown={handleKeyDown}
//               className="w-full text-sm font-medium bg-white border border-blue-500 rounded px-2 py-1 focus:outline-none"
//             />
//           </form>
//         ) : (
//           <h3 className="text-sm font-medium text-gray-900 truncate" title={file.name}>
//             {file.name}
//           </h3>
//         )}
//       </div>

//       {/* File Size */}
//       <div className="w-20 text-sm text-gray-500 mr-4">
//         {file.type === 'folder' ? (
//           <span>{file.itemsCount} items</span>
//         ) : (
//           <span>{formatFileSize(file.size)}</span>
//         )}
//       </div>

//       {/* Date Modified */}
//       <div className="w-24 text-sm text-gray-500 mr-4">
//         {formatDate(file.dateModified)}
//       </div>

//       {/* Owner */}
//       <div className="w-24 text-sm text-gray-500 mr-4 truncate">
//         {file.owner}
//       </div>

//       {/* Actions */}
//       <div className="flex items-center space-x-2">
//         {/* Star */}
//         <button
//           onClick={handleStar}
//           className="opacity-0 group-hover:opacity-100 p-1 rounded hover:bg-gray-200 transition-opacity"
//         >
//           <svg 
//             className={`w-4 h-4 ${file.isStarred ? 'text-yellow-400 fill-current' : 'text-gray-400'}`} 
//             fill={file.isStarred ? 'currentColor' : 'none'} 
//             stroke="currentColor" 
//             viewBox="0 0 24 24"
//           >
//             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
//           </svg>
//         </button>

//         {/* Shared Indicator */}
//         {file.isShared && (
//           <div className="w-4 h-4 text-green-600">
//             <svg fill="currentColor" viewBox="0 0 20 20">
//               <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3z" />
//             </svg>
//           </div>
//         )}

//         {/* Menu */}
//         <div className="relative" ref={menuRef}>
//           <button
//             onClick={handleMenuToggle}
//             className="opacity-0 group-hover:opacity-100 p-1 rounded hover:bg-gray-200 transition-opacity"
//           >
//             <svg className="w-4 h-4 text-gray-600" fill="currentColor" viewBox="0 0 20 20">
//               <path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z" />
//             </svg>
//           </button>

//           {/* Context Menu */}
//           {isMenuOpen && (
//             <div className="absolute right-0 mt-1 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-1 z-50">
//               <button
//                 onClick={(e) => {
//                   e.stopPropagation();
//                   onDoubleClick?.(file);
//                   setIsMenuOpen(false);
//                 }}
//                 className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
//               >
//                 Open
//               </button>
//               <button
//                 onClick={(e) => {
//                   e.stopPropagation();
//                   onDownload?.(file.id);
//                   setIsMenuOpen(false);
//                 }}
//                 className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
//               >
//                 Download
//               </button>
//               <button
//                 onClick={(e) => {
//                   e.stopPropagation();
//                   handleRename();
//                 }}
//                 className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
//               >
//                 Rename
//               </button>
//               <button
//                 onClick={(e) => {
//                   e.stopPropagation();
//                   onShare?.(file.id);
//                   setIsMenuOpen(false);
//                 }}
//                 className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
//               >
//                 Share
//               </button>
//               <hr className="my-1" />
//               <button
//                 onClick={(e) => {
//                   e.stopPropagation();
//                   onDelete?.(file.id);
//                   setIsMenuOpen(false);
//                 }}
//                 className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50"
//               >
//                 Delete
//               </button>
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default FileCard;


'use client';

import React from 'react';
import { FileCardProps } from '@/types';
import FileCardGrid from '../file-card-grid';
import FileCardList from '../file-card-list';

const FileCard: React.FC<FileCardProps> = ({
  file,
  viewMode = 'grid',
  isSelected = false,
  onSelect,
  onDoubleClick,
  onStar,
  onShare,
  onRename,
  onDelete,
  onDownload
}) => {
  const handleRename = (id: string, newName: string) => {
    if (onRename) {
      onRename(id, newName);
    }
  };

  const commonProps = {
    file,
    isSelected,
    onSelect: onSelect || (() => {}),
    onDoubleClick: onDoubleClick || (() => {}),
    onStar: onStar || (() => {}),
    onShare: onShare || (() => {}),
    onRename: handleRename,
    onDelete: onDelete || (() => {}),
    onDownload: onDownload || (() => {}),
  };

  if (viewMode === 'grid') {
    return <FileCardGrid {...commonProps} />;
  }

  return <FileCardList {...commonProps} />;
};

export default FileCard;