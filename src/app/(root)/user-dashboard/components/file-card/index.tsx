"use client";

import React from "react";
import { FileCardProps } from "@/types";
import FileCardGrid from "../file-card-grid";
import FileCardList from "../file-card-list";

const FileCard: React.FC<FileCardProps> = ({
  file,
  viewMode = "grid",
  isSelected = false,
  onSelect,
  onDoubleClick,
  onStar,
  onShare,
  onRename,
  onDelete,
  onDownload,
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

  if (viewMode === "grid") {
    return <FileCardGrid {...commonProps} />;
  }

  return <FileCardList {...commonProps} />;
};

export default FileCard;
