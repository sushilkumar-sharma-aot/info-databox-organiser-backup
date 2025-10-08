"use client";

import { FolderPermission, UserInfo, ActionItem, UserContext } from "@/types";
import { ChevronDownIcon } from "./chevron-down-icon";
import { PersonalInfoSection } from "./personal-info-section";
import { FolderPermissionsSection } from "./folder-permissions-section";
import { ActionsPanel } from "./actions-panel";
import Image from "next/image";
import { useState } from "react";

const UserProfileManagement: React.FC = () => {
  // 🔥 Test users - different scenarios ko test karne ke liye
  const testUsers = {
    admin: {
      id: "1",
      name: "Nishant Jadhav (Admin)",
      email: "nishant@algoocean.com",
      role: "admin" as const,
      storageUsage: "2.5GB",
      storageLimit: "10GB",
      enabled: true,
      isActive: true,
      isSuspended: false,
      canMakeAdmin: false, // already admin
      canDelete: true,
      canSuspend: true,
      suspendReason: null,
      permissions: ["read", "write", "delete", "manage_users"],
      joinedDate: "2025-05-12",
      lastActive: "2025-09-30",
    },

    editor: {
      id: "2",
      name: "Jane Smith (Editor)",
      email: "jane@algoocean.com",
      role: "editor" as const,
      storageUsage: "32GB", // over limit
      storageLimit: "30GB",
      enabled: true,
      isActive: true,
      isSuspended: false,
      canMakeAdmin: true, // can be promoted to admin
      canDelete: true,
      canSuspend: true,
      suspendReason: null,
      permissions: ["read", "write"],
      joinedDate: "2024-02-20",
      lastActive: "2025-09-28",
    },

    viewer: {
      id: "3",
      name: "Bob Johnson (Viewer)",
      email: "bob@algoocean.com",
      role: "viewer" as const,
      storageUsage: "5GB",
      storageLimit: "10GB",
      enabled: true,
      isActive: true,
      isSuspended: false,
      canMakeAdmin: true, // can be promoted
      canDelete: true,
      canSuspend: true,
      suspendReason: null,
      permissions: ["read"],
      joinedDate: "2024-03-10",
      lastActive: "2025-09-15",
    },

    owner: {
      id: "4",
      name: "Alice Williams (Owner)",
      email: "alice@algoocean.com",
      role: "owner" as const,
      storageUsage: "45GB",
      storageLimit: "100GB",
      enabled: true,
      isActive: true,
      isSuspended: false,
      canMakeAdmin: false, // already highest role
      canDelete: false, // owner can't be deleted
      canSuspend: false, // owner can't be suspended
      suspendReason: null,
      permissions: ["read", "write", "delete", "manage_users", "owner_access"],
      joinedDate: "2023-12-01",
      lastActive: "2025-09-30",
    },

    suspended: {
      id: "5",
      name: "Emily Davis (Suspended)",
      email: "emily@algoocean.com",
      role: "viewer" as const,
      storageUsage: "2GB",
      storageLimit: "5GB",
      enabled: false,
      isActive: false,
      isSuspended: true,
      canMakeAdmin: false, // suspended user can't be promoted
      canDelete: true,
      canSuspend: false, // already suspended
      suspendReason: "Inactive account",
      permissions: ["read"],
      joinedDate: "2024-05-12",
      lastActive: "2025-08-20",
    },
  };

  // 🎯 Quick testing - change this line to test different users:
  const [selectedUser] = useState<UserContext>(testUsers.editor); // Editor test (default)
  // const [selectedUser] = useState<UserContext>(testUsers.admin);       // Admin test
  // const [selectedUser] = useState<UserContext>(testUsers.viewer);      // Viewer test
  // const [selectedUser] = useState<UserContext>(testUsers.owner);       // Owner test
  // const [selectedUser] = useState<UserContext>(testUsers.suspended);   // Suspended test

  // 📝 User switcher for easy testing (optional - remove in production)
  const [currentUserType, setCurrentUserType] =
    useState<keyof typeof testUsers>("editor");

  const userInfo: UserInfo = {
    name: selectedUser.name,
    email: selectedUser.email,
    userType:
      selectedUser.role.charAt(0).toUpperCase() + selectedUser.role.slice(1),
    usage: selectedUser.storageUsage,
    memberSince: "12 - 05 - 2025",
    initials: selectedUser.name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase(),
  };

  const folderPermissions: FolderPermission[] = [
    { folderName: "Algoocean team folder", permission: "Can edit" },
    { folderName: "Sales folder", permission: "Can edit" },
  ];

  // Dynamic actions based on user permissions
  const getActionsForUser = (user: UserContext): ActionItem[] => {
    const actions: ActionItem[] = [
      {
        id: "manage-permission",
        icon: (
          <Image
            src={"/images/icons/blue-manager-permission.svg"}
            alt="blue-manager-permission"
            className="w-4 h-4"
            width={16}
            height={16}
          />
        ),
        label: "Manage permissions",
        variant: "default",
      },
      {
        id: "reset-password",
        icon: (
          <Image
            src={"/images/icons/blue-reset-password.svg"}
            alt="blue-reset-password"
            className="w-4 h-4"
            width={16}
            height={16}
          />
        ),
        label: "Reset password",
        variant: "default",
      },
    ];

    // Conditional actions based on user state
    if (user.canMakeAdmin && user.role !== "owner" && user.role !== "admin") {
      actions.push({
        id: "add-admin-role",
        icon: (
          <Image
            src={"/images/icons/blue-user.svg"}
            alt="blue-user"
            className="w-4 h-4"
            width={16}
            height={16}
          />
        ),
        label: "Add admin role",
        variant: "default",
      });
    }

    if (user.canSuspend && user.isActive && !user.isSuspended) {
      actions.push({
        id: "suspend-member",
        icon: (
          <Image
            src={"/images/icons/blue-suspend-member.svg"}
            alt="blue-suspend-member"
            className="w-4 h-4"
            width={16}
            height={16}
          />
        ),
        label: "Suspend member",
        variant: "default",
      });
    }

    // Always show storage management
    actions.push({
      id: "manage-space-limit",
      icon: (
        <Image
          src={"/images/icons/blue-space-limit.svg"}
          alt="blue-space-limit"
          className="w-4 h-4"
          width={16}
          height={16}
        />
      ),
      label: "Manage space limit",
      variant: "default",
    });

    if (user.canDelete && user.role !== "owner") {
      actions.push({
        id: "delete-member",
        icon: (
          <Image
            src={"/images/icons/blue-delete-member.svg"}
            alt="blue-delete-member"
            className="w-4 h-4"
            width={16}
            height={16}
          />
        ),
        label: "Delete member",
        variant: "destructive",
      });
    }

    return actions;
  };

  const handleEditEmail = () => {
    console.log("Edit email clicked");
  };

  const handlePermissionChange = (
    folderName: string,
    newPermission: string
  ) => {
    console.log(`Changing ${folderName} permission to ${newPermission}`);
  };

  const actions = getActionsForUser(selectedUser);

  return (
    <div className=" bg-gray-50 p-6">
      <div className=" mx-auto">
        {/* 🧪 Testing Panel (Remove in production) */}
        <div className="mb-4 p-4 bg-blue-50 rounded-lg border border-blue-200">
          <h3 className="text-sm font-medium text-blue-800 mb-2">
            🧪 Test Different Users:
          </h3>
          <div className="flex flex-wrap gap-2">
            {Object.keys(testUsers).map((userType) => (
              <button
                key={userType}
                onClick={() =>
                  setCurrentUserType(userType as keyof typeof testUsers)
                }
                className={`px-3 py-1 text-xs rounded-full border ${
                  currentUserType === userType
                    ? "bg-blue-600 text-white border-blue-600"
                    : "bg-white text-blue-600 border-blue-300 hover:bg-blue-50"
                }`}
              >
                {userType.charAt(0).toUpperCase() + userType.slice(1)}
              </button>
            ))}
          </div>
          <p className="text-xs text-blue-600 mt-2">
            Current: <strong>{testUsers[currentUserType].name}</strong> -
            Actions: {actions.length} available
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content - Personal Info and Folder Permissions */}
          <div className="lg:col-span-2">
            <PersonalInfoSection
              userInfo={userInfo}
              onEditEmail={handleEditEmail}
            />

            <FolderPermissionsSection
              permissions={folderPermissions}
              onPermissionChange={handlePermissionChange}
            />
          </div>

          {/* Sidebar - Actions */}
          <div className="lg:col-span-1">
            <ActionsPanel
              actions={actions}
              userContext={testUsers[currentUserType]} // Dynamic user switching
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserProfileManagement;
