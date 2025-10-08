"use client";
import { useState } from "react";
import { BaseModal } from "../base-modal";
import {
  ManageTeamFolderModalProps,
  FolderAccess,
  Folder,
  Permissions,
} from "@/types";

export const ManageTeamFolderModal: React.FC<ManageTeamFolderModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [folderAccess, setFolderAccess] = useState<FolderAccess>({
    algooocean: true,
    sales: true,
    management: false,
  });

  const [permissions, setPermissions] = useState<Permissions>({
    algooocean: "edit",
    sales: "edit",
    management: "edit",
  });

  const folders: Folder[] = [
    { id: "algooocean", name: "Algooocean team folder" },
    { id: "sales", name: "Sales folder" },
    { id: "management", name: "Management folder" },
  ];

  const handleFolderToggle = (folderId: string): void => {
    setFolderAccess((prev) => ({
      ...prev,
      [folderId]: !prev[folderId],
    }));
  };

  const handlePermissionChange = (
    folderId: string,
    permission: string
  ): void => {
    setPermissions((prev) => ({
      ...prev,
      [folderId]: permission,
    }));
  };

  const handleSave = (): void => {
    console.log("Folder access:", folderAccess);
    console.log("Permissions:", permissions);
    onClose();
  };

  return (
    <BaseModal
      isOpen={isOpen}
      onClose={onClose}
      title="Manage team folder access"
      className="max-w-lg"
    >
      <p className="text-sm text-gray-600 mb-4">
        Select folders you want this member to access
      </p>

      <div className="mb-6">
        <div className="flex justify-between text-sm font-medium text-gray-700 mb-2">
          <span>Folder name</span>
          <span>Permission</span>
        </div>

        <div className="space-y-3">
          {folders.map((folder: Folder) => (
            <div key={folder.id} className="flex items-center justify-between">
              <label className="flex items-center space-x-3 cursor-pointer flex-1">
                <input
                  type="checkbox"
                  checked={folderAccess[folder.id]}
                  onChange={() => handleFolderToggle(folder.id)}
                  className="rounded border-gray-300"
                />
                <span className="text-sm text-gray-900">{folder.name}</span>
              </label>
              <select
                value={permissions[folder.id]}
                onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
                  handlePermissionChange(folder.id, e.target.value)
                }
                disabled={!folderAccess[folder.id]}
                className={`text-sm border-0 bg-transparent focus:ring-0 ${
                  !folderAccess[folder.id] ? "text-gray-400" : "text-gray-600"
                }`}
              >
                <option value="edit">Can edit</option>
                <option value="view">Can view</option>
              </select>
            </div>
          ))}
        </div>
      </div>

      <div className="flex space-x-3">
        <button
          onClick={onClose}
          className="flex-1 py-3 px-4 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
        >
          Back
        </button>
        <button
          onClick={handleSave}
          className="flex-1 bg-orange-500 text-white py-3 px-4 rounded-lg hover:bg-orange-600 transition-colors"
        >
          Save
        </button>
      </div>
    </BaseModal>
  );
};
