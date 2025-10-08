interface AvatarProps {
  initials: string;
  size?: "sm" | "md" | "lg";
}

export const Avatar: React.FC<AvatarProps> = ({ initials, size = "lg" }) => {
  const sizeClasses = {
    sm: "w-8 h-8 text-sm",
    md: "w-12 h-12 text-base",
    lg: "w-14 h-14 text-lg",
  };

  return (
    <div
      className={`${sizeClasses[size]} bg-indigo-600 rounded-full flex items-center justify-center text-white font-medium`}
    >
      {initials}
    </div>
  );
};
