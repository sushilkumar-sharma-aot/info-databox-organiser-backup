interface StorageBarProps {
  used: number;
  total: number;
  unit: string;
}

export const StorageBar: React.FC<StorageBarProps> = ({
  used,
  total,
  unit,
}) => {
  const percentage = (used / total) * 100;

  return (
    <div className="">
      <div className="flex flex-col items-start space-y-2 justify-between mb-2">
        <span className="text-lg font-semibold text-gray-900">
          Storage usage
        </span>
        <span className="text-sm text-gray-900 font-medium">
          {used} {unit} of {total} {unit} is used
        </span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2">
        <div
          className="bg-green-500 mt-10 h-2 rounded-full transition-all duration-300"
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
    </div>
  );
};
