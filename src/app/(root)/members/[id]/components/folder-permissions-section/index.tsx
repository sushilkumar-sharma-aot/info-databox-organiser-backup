import { FolderPermission } from "@/types";
import { PermissionRow } from "../permission-row";
interface FolderPermissionsSectionProps {
  permissions: FolderPermission[];
  onPermissionChange?: (folderName: string, newPermission: string) => void;
}

export const FolderPermissionsSection: React.FC<
  FolderPermissionsSectionProps
> = ({ permissions, onPermissionChange }) => {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6 mt-6">
      <h2 className="text-lg font-semibold text-gray-900 mb-4">
        Folder permission
      </h2>

      <div className="mb-4">
        <div className="flex justify-between items-center text-sm font-medium text-gray-500 pb-2">
          <span>Folder name</span>
          <span>Permission</span>
        </div>
      </div>

      <div className="space-y-0">
        {permissions.map((permission, index) => (
          <PermissionRow
            key={index}
            folderName={permission.folderName}
            permission={permission.permission}
            onPermissionChange={onPermissionChange}
          />
        ))}
      </div>
    </div>
  );
};
