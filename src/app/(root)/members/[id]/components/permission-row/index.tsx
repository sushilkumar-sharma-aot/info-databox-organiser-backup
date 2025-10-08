// Permission Row Component
import { ChevronDownIcon } from "../chevron-down-icon";
interface PermissionRowProps {
  folderName: string;
  permission: string;
  onPermissionChange?: (folderName: string, newPermission: string) => void;
}

export const PermissionRow: React.FC<PermissionRowProps> = ({
  folderName,
  permission,
  onPermissionChange,
}) => {
  return (
    <div className="flex justify-between items-center py-3 border-b border-gray-100 last:border-b-0">
      <span className="text-gray-900 font-medium">{folderName}</span>
      <div className="relative">
        <select
          value={permission}
          onChange={(e) => onPermissionChange?.(folderName, e.target.value)}
          className="appearance-none bg-white border border-gray-300 rounded-md px-3 py-1 pr-8 text-sm font-medium text-gray-700 hover:border-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        >
          <option value="Can edit">Can edit</option>
          <option value="Can view">Can view</option>
          <option value="No access">No access</option>
        </select>
        <ChevronDownIcon className="absolute right-2 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
      </div>
    </div>
  );
};
