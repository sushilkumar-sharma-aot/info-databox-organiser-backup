import React from "react";
import { getFileIcon, getFileColor } from "@/utils/file-utils";
import { FileType } from "@/types";
import Image from "next/image";

interface FileIconProps {
  file: {
    type: string;
    name: string;
    thumbnail?: string;
  };
  size?: "sm" | "md" | "lg";
  className?: string;
}

const FileIcon: React.FC<FileIconProps> = ({
  file,
  size = "md",
  className = "",
}) => {
  const IconComponent = getFileIcon(file.type as FileType);
  const iconColor = getFileColor(file.type as FileType);

  const sizeClasses = {
    sm: { container: "w-8 h-8", icon: "w-4 h-4" },
    md: { container: "w-12 h-12", icon: "w-8 h-8" },
    lg: { container: "w-18 h-20", icon: "w-12 h-12" },
  };

  const { container, icon } = sizeClasses[size];

  if (file.type === "image" && file.thumbnail) {
    return (
      <div
        className={`${container}   rounded-lg overflow-hidden bg-gray-100 ${className}`}
      >
        <Image
          src={file.thumbnail}
          alt={file.name}
          className="w-full h-full object-cover"
          width={32}
          height={32}
        />
      </div>
    );
  }

  return (
    <div
      className={`${container}  rounded-lg flex items-center justify-center ${className}`}
      style={{ color: iconColor, filter: "brightness(0.8)" }}
    >
      <IconComponent
        className={`${icon} w-full h-full  object-contain p-1`}
        style={{ color: iconColor }}
      />
    </div>
  );
};

export default FileIcon;
