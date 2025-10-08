interface ActionButtonProps {
  icon: React.ReactNode;
  label: string;
  onClick?: () => void;
  variant?: "default" | "destructive";
}

export const ActionButton: React.FC<ActionButtonProps> = ({
  icon,
  label,
  onClick,
  variant = "default",
}) => {
  const baseClasses =
    "flex items-center gap-2 px-3 py-2 text-sm font-medium rounded-md transition-colors w-full text-left";
  const variantClasses = {
    default: "text-blue-600 hover:bg-blue-50",
    destructive: "text-red-600 hover:bg-red-50",
  };

  return (
    <button
      onClick={onClick}
      className={`${baseClasses} ${variantClasses[variant]}`}
    >
      {icon}
      {label}
    </button>
  );
};
