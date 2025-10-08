interface LegendItemProps {
    color: string;
    label: string;
    count: number;
  }
  
  export const LegendItem: React.FC<LegendItemProps> = ({ color, label, count }) => {
    return (
      <div className="flex items-center space-x-2">
        <div className={`w-3 h-3 rounded-full ${color}`}></div>
        <span className="text-sm text-gray-600">
          {label}({count})
        </span>
      </div>
    );
  };