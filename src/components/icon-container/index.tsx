// IconContainer.tsx
import Image from "next/image";
import React from "react";

interface IconContainerProps {
  /** Image source URL */
  src: string;

  /** Alt text for image */
  alt: string;

  /** Size variant */
  size?: "sm" | "md" | "lg" | "xl";

  /** Shape of container */
  shape?: "circle" | "rounded" | "square";

  /** Background color */
  bgColor?: string;

  /** Additional CSS classes */
  className?: string;
}

const IconContainer: React.FC<IconContainerProps> = ({
  src,
  alt,
  size = "md",
  shape = "rounded",
  bgColor = "bg-gray-100",
  className = "",
}) => {
  // Size classes
  const sizeClasses = {
    sm: "w-6 h-6",
    md: "w-6 h-6",
    lg: "w-6 h-6",
    xl: "w-6 h-6",
  };

  // Shape classes
  const shapeClasses = {
    circle: "rounded-full",
    rounded: "rounded-lg",
    square: "rounded-none",
  };

  return (
    <div
      className={`
        inline-flex items-center justify-center overflow-hidden
        ${sizeClasses[size]}
        ${shapeClasses[shape]}
        ${bgColor}
        ${className}
      `}
    >
      <Image
        src={src}
        alt={alt}
        width={10}
        height={10}
        className="w-full h-full object-cover"
      />
    </div>
  );
};

export default IconContainer;
