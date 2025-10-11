"use client";

import React, { useState, useEffect } from "react";
import FileCard from "../file-card";
import FilterBar from "../filter-bar";
import {
  DashboardProps,
  FileItem,
  FileType,
  ViewMode,
  SortBy,
  SortOrder,
} from "@/types";
import { sortFiles, filterFiles } from "@/utils/file-utils";

const Dashboard: React.FC<DashboardProps> = ({
  initialData,
  searchQuery = "",
  filterType = "all",
  sortBy = "name",
  sortOrder = "asc",
  viewMode = "grid",
  onFileOpen,
  onFileSelect,
}) => {
  const [files, setFiles] = useState<FileItem[]>(initialData?.files || []);
  const [selectedFiles, setSelectedFiles] = useState<string[]>([]);
  const [currentFilterType, setCurrentFilterType] = useState<FileType | "all">(
    filterType
  );
  const [currentSortBy, setCurrentSortBy] = useState<SortBy>(sortBy);
  const [currentSortOrder, setCurrentSortOrder] =
    useState<SortOrder>(sortOrder);
  const [currentViewMode, setCurrentViewMode] = useState<ViewMode>(viewMode);
  const [currentSearchQuery, setCurrentSearchQuery] = useState(searchQuery);

  // Process files based on filters, search, and sorting
  const processedFiles = React.useMemo(() => {
    const filtered = filterFiles(files, currentFilterType, currentSearchQuery);
    return sortFiles(filtered, currentSortBy, currentSortOrder);
  }, [
    files,
    currentFilterType,
    currentSearchQuery,
    currentSortBy,
    currentSortOrder,
  ]);

  // Update files when initialData changes
  useEffect(() => {
    if (initialData?.files) {
      setFiles(initialData.files);
    }
  }, [initialData]);

  // Update search query when prop changes
  useEffect(() => {
    setCurrentSearchQuery(searchQuery);
  }, [searchQuery]);

  // Handle file selection
  const handleFileSelect = (fileId: string) => {
    setSelectedFiles((prev) => {
      const newSelection = prev.includes(fileId)
        ? prev.filter((id) => id !== fileId)
        : [...prev, fileId];

      if (onFileSelect) {
        onFileSelect(newSelection);
      }
      return newSelection;
    });
  };

  // Handle file double click (open)
  const handleFileDoubleClick = (file: FileItem) => {
    if (onFileOpen) {
      onFileOpen(file);
    }
  };

  // Handle star toggle
  const handleStarToggle = (fileId: string) => {
    setFiles((prev) =>
      prev.map((file) =>
        file.id === fileId ? { ...file, isStarred: !file.isStarred } : file
      )
    );
  };

  // Handle share
  const handleShare = (fileId: string) => {
    setFiles((prev) =>
      prev.map((file) =>
        file.id === fileId ? { ...file, isShared: !file.isShared } : file
      )
    );
    // You can add additional sharing logic here
    console.log("Sharing file:", fileId);
  };

  // Handle rename
  const handleRename = (fileId: string) => {
    // This would typically open a rename dialog or inline editing
    console.log("Renaming file:", fileId);
  };

  // Handle delete
  const handleDelete = (fileId: string) => {
    if (confirm("Are you sure you want to delete this file?")) {
      setFiles((prev) => prev.filter((file) => file.id !== fileId));
      setSelectedFiles((prev) => prev.filter((id) => id !== fileId));
    }
  };

  // Handle download
  const handleDownload = (fileId: string) => {
    console.log("Downloading file:", fileId);
    // Add download logic here
  };

  // Handle filter change
  const handleFilterChange = (newFilter: FileType | "all") => {
    setCurrentFilterType(newFilter);
  };

  // Handle sort change
  const handleSortChange = (newSortBy: SortBy, newSortOrder: SortOrder) => {
    setCurrentSortBy(newSortBy);
    setCurrentSortOrder(newSortOrder);
  };

  // Handle view mode change
  const handleViewModeChange = (newViewMode: ViewMode) => {
    setCurrentViewMode(newViewMode);
  };

  // Clear all selections
  const clearSelection = () => {
    setSelectedFiles([]);
    if (onFileSelect) {
      onFileSelect([]);
    }
  };

  // Select all visible files
  const selectAllVisible = () => {
    const allVisibleIds = processedFiles.map((file) => file.id);
    setSelectedFiles(allVisibleIds);
    if (onFileSelect) {
      onFileSelect(allVisibleIds);
    }
  };

  if (files.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-64 text-gray-500">
        <svg
          className="w-16 h-16 mb-4 text-gray-300"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z"
          />
        </svg>
        <h3 className="text-lg font-medium text-gray-900 mb-1">No files yet</h3>
        <p className="text-sm text-gray-500">
          Upload your first file to get started
        </p>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Filter Bar */}
      <FilterBar
        filterType={currentFilterType}
        sortBy={currentSortBy}
        sortOrder={currentSortOrder}
        viewMode={currentViewMode}
        onFilterChange={handleFilterChange}
        onSortChange={handleSortChange}
        onViewModeChange={handleViewModeChange}
        totalItems={processedFiles.length}
        selectedItems={selectedFiles.length}
      />

      {/* Files Container */}
      <div className="p-4">
        {processedFiles.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-64 text-gray-500">
            <svg
              className="w-16 h-16 mb-4 text-gray-300"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9.172 16.172a4 4 0 015.656 0M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
              />
            </svg>
            <h3 className="text-lg font-medium text-gray-900 mb-1">
              No files found
            </h3>
            <p className="text-sm text-gray-500">
              Try adjusting your search or filter criteria
            </p>
            {(currentFilterType !== "all" || currentSearchQuery) && (
              <button
                onClick={() => {
                  handleFilterChange("all");
                  setCurrentSearchQuery("");
                }}
                className="mt-3 text-sm text-blue-600 hover:text-blue-700 font-medium"
              >
                Clear all filters
              </button>
            )}
          </div>
        ) : (
          <>
            {/* Grid View */}
            {currentViewMode === "grid" && (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-4 2xl:grid-cols-6 gap-4">
                {processedFiles.map((file) => (
                  <FileCard
                    key={file.id}
                    file={file}
                    viewMode="grid"
                    isSelected={selectedFiles.includes(file.id)}
                    onSelect={handleFileSelect}
                    onDoubleClick={handleFileDoubleClick}
                    onStar={handleStarToggle}
                    onShare={handleShare}
                    onRename={handleRename}
                    onDelete={handleDelete}
                    onDownload={handleDownload}
                  />
                ))}
              </div>
            )}

            {/* List View */}
            {currentViewMode === "list" && (
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
                {/* List Header */}
                <div className="bg-gray-50 px-4 py-3 border-b border-gray-200">
                  <div className="flex items-center">
                    <div className="flex items-center mr-3">
                      <input
                        type="checkbox"
                        checked={
                          selectedFiles.length === processedFiles.length &&
                          processedFiles.length > 0
                        }
                        onChange={(e) => {
                          if (e.target.checked) {
                            selectAllVisible();
                          } else {
                            clearSelection();
                          }
                        }}
                        className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500"
                      />
                    </div>
                    <div className="flex-1 min-w-0 mr-4">
                      <span className="text-sm font-medium text-gray-900">
                        Name
                      </span>
                    </div>
                    <div className="w-20 text-sm font-medium text-gray-900 mr-4">
                      Size
                    </div>
                    <div className="w-24 text-sm font-medium text-gray-900 mr-4">
                      Modified
                    </div>
                    <div className="w-24 text-sm font-medium text-gray-900 mr-4">
                      Owner
                    </div>
                    <div className="w-20"></div>
                  </div>
                </div>

                {/* List Items */}
                <div className="divide-y divide-gray-100">
                  {processedFiles.map((file) => (
                    <FileCard
                      key={file.id}
                      file={file}
                      viewMode="list"
                      isSelected={selectedFiles.includes(file.id)}
                      onSelect={handleFileSelect}
                      onDoubleClick={handleFileDoubleClick}
                      onStar={handleStarToggle}
                      onShare={handleShare}
                      onRename={handleRename}
                      onDelete={handleDelete}
                      onDownload={handleDownload}
                    />
                  ))}
                </div>
              </div>
            )}
          </>
        )}
      </div>

      {/* Selection Summary */}
      {selectedFiles.length > 0 && (
        <div className="fixed bottom-4 right-4 bg-white rounded-lg shadow-lg border border-gray-200 px-4 py-3">
          <div className="flex items-center space-x-4">
            <span className="text-sm font-medium text-gray-900">
              {selectedFiles.length} file{selectedFiles.length > 1 ? "s" : ""}{" "}
              selected
            </span>
            <div className="flex space-x-2">
              <button
                onClick={() => {
                  selectedFiles.forEach(handleDownload);
                }}
                className="text-sm text-blue-600 hover:text-blue-700 font-medium"
              >
                Download
              </button>
              <button
                onClick={() => {
                  selectedFiles.forEach(handleShare);
                }}
                className="text-sm text-blue-600 hover:text-blue-700 font-medium"
              >
                Share
              </button>
              <button
                onClick={() => {
                  if (
                    confirm(
                      `Are you sure you want to delete ${
                        selectedFiles.length
                      } file${selectedFiles.length > 1 ? "s" : ""}?`
                    )
                  ) {
                    selectedFiles.forEach(handleDelete);
                  }
                }}
                className="text-sm text-red-600 hover:text-red-700 font-medium"
              >
                Delete
              </button>
            </div>
            <button
              onClick={clearSelection}
              className="text-sm text-gray-500 hover:text-gray-700"
            >
              ×
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
