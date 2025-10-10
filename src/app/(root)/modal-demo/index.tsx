"use client";
import React, { useState } from "react";

// TypeScript Interfaces
interface BaseModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  className?: string;
}

interface UserInfo {
  userEmail?: string;
  userName?: string;
  role?: string;
  storage?: string;
}

interface EmptySpaceModalProps extends UserInfo {
  isOpen: boolean;
  onClose: () => void;
}

interface ManageSpaceLimitModalProps extends UserInfo {
  isOpen: boolean;
  onClose: () => void;
  defaultLimit?: string;
}

interface StorageUpdateFailedModalProps {
  isOpen: boolean;
  onClose: () => void;
  storageUsed?: string;
}

interface TransferEmptySpaceModalProps {
  isOpen: boolean;
  onClose: () => void;
  userName?: string;
}

interface DeleteMemberModalProps extends UserInfo {
  isOpen: boolean;
  onClose: () => void;
}

interface DeleteMemberTransferModalProps {
  isOpen: boolean;
  onClose: () => void;
  transferEmail?: string;
  onConfirm?: () => void;
}

interface SuspendMemberModalProps extends UserInfo {
  isOpen: boolean;
  onClose: () => void;
}

interface SelectAdminRoleModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface ResetPasswordModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface EditEmailModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface ManageTeamFolderModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface InviteNewMemberModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface FormData {
  firstName: string;
  lastName: string;
  email: string;
  message: string;
}

interface FormErrors {
  firstName?: string;
  lastName?: string;
  email?: string;
  message?: string;
}

interface FolderAccess {
  [key: string]: boolean;
}

interface Permissions {
  [key: string]: string;
}

interface Role {
  value: string;
  title: string;
  description: string;
}

interface Folder {
  id: string;
  name: string;
}

// Base Modal Component
const BaseModal: React.FC<BaseModalProps> = ({
  isOpen,
  onClose,
  title,
  children,
  className = "",
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div
        className={`bg-white rounded-lg p-6 w-full max-w-md mx-4 ${className}`}
      >
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold text-gray-900">{title}</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>
        {children}
      </div>
    </div>
  );
};

// 1. Empty Space Modal (OTP Verification)
const EmptySpaceModal: React.FC<EmptySpaceModalProps> = ({
  isOpen,
  onClose,
  userEmail = "nishant.jadhav@algooocean.com",
  userName = "Nishant Jadhav",
}) => {
  const [otp, setOtp] = useState<string>("");

  const handleResendOTP = (): void => {
    console.log("Resending OTP...");
  };

  const handleConfirm = (): void => {
    console.log("OTP confirmed:", otp);
    onClose();
  };

  return (
    <BaseModal isOpen={isOpen} onClose={onClose} title="Empty space">
      <p className="text-sm text-gray-600 mb-4">
        Delete all the data of the user, this will require you to enter OTP from
        registered mail address
      </p>

      <div className="flex items-center space-x-3 mb-4 p-3 bg-gray-50 rounded-lg">
        <div className="w-10 h-10 bg-indigo-600 rounded-full flex items-center justify-center text-white font-semibold">
          NJ
        </div>
        <div>
          <p className="font-medium text-gray-900">{userName}</p>
          <p className="text-sm text-indigo-600">{userEmail}</p>
        </div>
      </div>

      <input
        type="text"
        placeholder="Enter OTP"
        value={otp}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
          setOtp(e.target.value)
        }
        className="w-full p-3 border border-gray-300 rounded-lg mb-4 focus:ring-2 focus:ring-orange-500 focus:border-transparent"
      />

      <button
        onClick={handleResendOTP}
        className="flex items-center space-x-2 text-gray-600 mb-4 hover:text-gray-800"
      >
        <svg
          className="w-4 h-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
          />
        </svg>
        <span className="text-sm">Resend OTP</span>
      </button>

      <button
        onClick={handleConfirm}
        className="w-full bg-orange-500 text-white py-3 rounded-lg hover:bg-orange-600 transition-colors"
      >
        Confirm
      </button>
    </BaseModal>
  );
};

// 2. Manage Space Limit Modal
const ManageSpaceLimitModal: React.FC<ManageSpaceLimitModalProps> = ({
  isOpen,
  onClose,
  userEmail = "nishant.jadhav@algooocean.com",
  userName = "Nishant Jadhav",
  defaultLimit = "1024",
}) => {
  const [newLimit, setNewLimit] = useState<string>("");
  const [error, setError] = useState<string>("");

  const handleSave = (): void => {
    if (!newLimit) {
      setError("Please enter a space limit");
      return;
    }
    console.log("New space limit:", newLimit);
    onClose();
  };

  return (
    <BaseModal isOpen={isOpen} onClose={onClose} title="Manage space limit">
      <p className="text-sm text-gray-600 mb-4">
        Set a custom space limit for this member.
      </p>

      <div className="flex items-center space-x-3 mb-6 p-3 bg-gray-50 rounded-lg">
        <div className="w-10 h-10 bg-indigo-600 rounded-full flex items-center justify-center text-white font-semibold">
          NJ
        </div>
        <div>
          <p className="font-medium text-gray-900">{userName}</p>
          <p className="text-sm text-indigo-600">{userEmail}</p>
        </div>
      </div>

      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Default Space Limit
        </label>
        <div className="flex items-center">
          <input
            type="text"
            value={defaultLimit}
            readOnly
            className="flex-1 p-3 border border-gray-300 rounded-lg bg-gray-100"
          />
          <span className="ml-2 text-gray-600">GB</span>
        </div>
      </div>

      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          New Space Limit
        </label>
        <div className="flex items-center">
          <input
            type="text"
            placeholder="Enter space limit"
            value={newLimit}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              setNewLimit(e.target.value)
            }
            className="flex-1 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
          />
          <span className="ml-2 text-gray-600">GB</span>
        </div>
        {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
      </div>

      <button
        onClick={handleSave}
        className="w-full bg-orange-500 text-white py-3 rounded-lg hover:bg-orange-600 transition-colors"
      >
        Save
      </button>
    </BaseModal>
  );
};

// 3. Storage Limit Update Failed Modal
const StorageUpdateFailedModal: React.FC<StorageUpdateFailedModalProps> = ({
  isOpen,
  onClose,
  storageUsed = "8",
}) => {
  const [selectedOption, setSelectedOption] = useState<string>("empty");

  const handleNext = (): void => {
    console.log("Selected option:", selectedOption);
    onClose();
  };

  return (
    <BaseModal
      isOpen={isOpen}
      onClose={onClose}
      title="Storage limit update failed"
    >
      <p className="text-red-600 text-sm mb-6">
        The storage limit cannot be reduced to 6 GB because users has used{" "}
        {storageUsed} GB of storage.
      </p>

      <div className="space-y-4 mb-6">
        <label className="flex items-start space-x-3 cursor-pointer">
          <input
            type="radio"
            name="storageOption"
            value="transfer"
            checked={selectedOption === "transfer"}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              setSelectedOption(e.target.value)
            }
            className="mt-1"
          />
          <div>
            <p className="font-medium text-gray-900">Transfer & empty space</p>
            <p className="text-sm text-gray-600">
              Transfer their data to other user and empty space.
            </p>
          </div>
        </label>

        <label className="flex items-start space-x-3 cursor-pointer">
          <input
            type="radio"
            name="storageOption"
            value="empty"
            checked={selectedOption === "empty"}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              setSelectedOption(e.target.value)
            }
            className="mt-1"
          />
          <div>
            <p className="font-medium text-gray-900">Empty space</p>
            <p className="text-sm text-gray-600">
              Delete all the data of the user, this will require you to enter
              OTP from registered mail address
            </p>
          </div>
        </label>
      </div>

      <button
        onClick={handleNext}
        className="w-full bg-orange-500 text-white py-3 rounded-lg hover:bg-orange-600 transition-colors"
      >
        Next
      </button>
    </BaseModal>
  );
};

// 4. Transfer Empty Space Modal
const TransferEmptySpaceModal: React.FC<TransferEmptySpaceModalProps> = ({
  isOpen,
  onClose,
  userName = "Nishant Jadhav",
}) => {
  const [email, setEmail] = useState<string>("");

  const handleNext = (): void => {
    if (!email) return;
    console.log("Transfer to:", email);
    onClose();
  };

  return (
    <BaseModal
      isOpen={isOpen}
      onClose={onClose}
      title="Transfer an dempty space"
    >
      <p className="text-sm text-gray-600 mb-4">
        Enter mail address to whom you want to transfer data of {userName}
      </p>

      <input
        type="email"
        placeholder="Enter mail address"
        value={email}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
          setEmail(e.target.value)
        }
        className="w-full p-3 border border-gray-300 rounded-lg mb-6 focus:ring-2 focus:ring-orange-500 focus:border-transparent"
      />

      <button
        onClick={handleNext}
        disabled={!email}
        className="w-full bg-orange-500 text-white py-3 rounded-lg hover:bg-orange-600 transition-colors disabled:bg-gray-300"
      >
        Next
      </button>
    </BaseModal>
  );
};

// 5. Delete Member Modal
const DeleteMemberModal: React.FC<DeleteMemberModalProps> = ({
  isOpen,
  onClose,
  userEmail = "nishant.jadhav@algooocean.com",
  userName = "Nishant Jadhav",
  role = "Admin",
  storage = "10 GB",
}) => {
  const handleDelete = (): void => {
    console.log("Deleting member:", userName);
    onClose();
  };

  return (
    <BaseModal isOpen={isOpen} onClose={onClose} title="Delete member">
      <p className="text-sm text-gray-600 mb-4">
        Are you sure you want to delete this user ? this action is irreversible.
      </p>

      <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg mb-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-indigo-600 rounded-full flex items-center justify-center text-white font-semibold">
            NJ
          </div>
          <div>
            <p className="font-medium text-gray-900">{userName}</p>
            <p className="text-sm text-gray-600">{userEmail}</p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-sm text-gray-600">{role}</p>
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            <span className="text-sm text-gray-600">{storage}</span>
          </div>
        </div>
      </div>

      <div className="flex items-start space-x-2 mb-6">
        <svg
          className="w-4 h-4 text-gray-600 mt-0.5"
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path
            fillRule="evenodd"
            d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
            clipRule="evenodd"
          />
        </svg>
        <p className="text-sm text-gray-600">
          This member will be notified that their account has been deleted & you
          will get back 1 license used to create this account.
        </p>
      </div>

      <button
        onClick={handleDelete}
        className="w-full bg-orange-500 text-white py-3 rounded-lg hover:bg-orange-600 transition-colors"
      >
        Delete member
      </button>
    </BaseModal>
  );
};

// 6. Delete Member with Transfer Modal
const DeleteMemberTransferModal: React.FC<DeleteMemberTransferModalProps> = ({
  isOpen,
  onClose,
  transferEmail = "",
}) => {
  const [transferOption, setTransferOption] = useState<string>("now");
  const [email, setEmail] = useState<string>(transferEmail);

  const handleNext = (): void => {
    console.log("Transfer option:", transferOption, "Email:", email);
    onClose();
  };

  return (
    <BaseModal isOpen={isOpen} onClose={onClose} title="Delete member">
      <p className="text-sm text-gray-600 mb-4">
        Transfer this member's content to another team member?
      </p>

      <div className="space-y-4 mb-6">
        <label className="flex items-start space-x-3 cursor-pointer">
          <input
            type="radio"
            name="transferOption"
            value="now"
            checked={transferOption === "now"}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              setTransferOption(e.target.value)
            }
            className="mt-1"
          />
          <div className="flex-1">
            <p className="font-medium text-gray-900">Transfer now</p>
            <p className="text-sm text-gray-600 mb-2">
              Multimedia content won't be transferred.
            </p>
            <input
              type="email"
              value={email}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                setEmail(e.target.value)
              }
              className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-orange-500 focus:border-transparent"
            />
          </div>
        </label>

        <label className="flex items-start space-x-3 cursor-pointer">
          <input
            type="radio"
            name="transferOption"
            value="later"
            checked={transferOption === "later"}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              setTransferOption(e.target.value)
            }
            className="mt-1"
          />
          <div>
            <p className="font-medium text-gray-900">Transfer later</p>
            <p className="text-sm text-gray-600">
              You can transfer content until Aug 11, 2026.
            </p>
          </div>
        </label>
      </div>

      <button
        onClick={handleNext}
        className="w-full bg-orange-500 text-white py-3 rounded-lg hover:bg-orange-600 transition-colors"
      >
        Next
      </button>
    </BaseModal>
  );
};

// 7. Suspend Member Modal
const SuspendMemberModal: React.FC<SuspendMemberModalProps> = ({
  isOpen,
  onClose,
  userEmail = "nishant.jadhav@algooocean.com",
  userName = "Nishant Jadhav",
  role = "Admin",
  storage = "10 GB",
}) => {
  const handleSuspend = (): void => {
    console.log("Suspending member:", userName);
    onClose();
  };

  return (
    <BaseModal isOpen={isOpen} onClose={onClose} title="Suspend member">
      <p className="text-sm text-gray-600 mb-4">
        Are you sure you want to suspend this user ?
      </p>

      <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg mb-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-indigo-600 rounded-full flex items-center justify-center text-white font-semibold">
            NJ
          </div>
          <div>
            <p className="font-medium text-gray-900">{userName}</p>
            <p className="text-sm text-gray-600">{userEmail}</p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-sm text-gray-600">{role}</p>
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            <span className="text-sm text-gray-600">{storage}</span>
          </div>
        </div>
      </div>

      <div className="flex items-start space-x-2 mb-6">
        <svg
          className="w-4 h-4 text-gray-600 mt-0.5"
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path
            fillRule="evenodd"
            d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
            clipRule="evenodd"
          />
        </svg>
        <p className="text-sm text-gray-600">
          This member will be notified that their account has been suspended and
          their devices will stop syncing. The account will continue to use a
          license and you can remove the suspension or delete the account at any
          time.
        </p>
      </div>

      <button
        onClick={handleSuspend}
        className="w-full bg-orange-500 text-white py-3 rounded-lg hover:bg-orange-600 transition-colors"
      >
        Save
      </button>
    </BaseModal>
  );
};

// 8. Select Admin Role Modal
const SelectAdminRoleModal: React.FC<SelectAdminRoleModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [selectedRole, setSelectedRole] = useState<string>("admin");

  const handleSave = (): void => {
    console.log("Selected role:", selectedRole);
    onClose();
  };

  const roles: Role[] = [
    {
      value: "admin",
      title: "Admin",
      description: "Manage everything and access all permissions",
    },
    {
      value: "member",
      title: "Member management",
      description: "Add, remove or manage member accounts",
    },
    {
      value: "billing",
      title: "Billing",
      description: "Make payment or buy licenses",
    },
  ];

  return (
    <BaseModal isOpen={isOpen} onClose={onClose} title="Select admin role">
      <div className="space-y-4 mb-6">
        {roles.map((role: Role) => (
          <label
            key={role.value}
            className="flex items-start space-x-3 cursor-pointer"
          >
            <input
              type="radio"
              name="adminRole"
              value={role.value}
              checked={selectedRole === role.value}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                setSelectedRole(e.target.value)
              }
              className="mt-1"
            />
            <div>
              <p className="font-medium text-gray-900">{role.title}</p>
              <p className="text-sm text-gray-600">{role.description}</p>
            </div>
          </label>
        ))}
      </div>

      <button
        onClick={handleSave}
        className="w-full bg-orange-500 text-white py-3 rounded-lg hover:bg-orange-600 transition-colors"
      >
        Save
      </button>
    </BaseModal>
  );
};

// 9. Reset Password Modal
const ResetPasswordModal: React.FC<ResetPasswordModalProps> = ({
  isOpen,
  onClose,
}) => {
  const handleReset = (): void => {
    console.log("Resetting password...");
    onClose();
  };

  return (
    <BaseModal isOpen={isOpen} onClose={onClose} title="Reset password">
      <div className="mb-6">
        <p className="text-sm text-gray-600 mb-4">
          This member will have to change their password the next time they sign
          in to Dropbox or link a new device.
        </p>
        <p className="text-sm text-gray-600">
          They can still access Dropbox through previously linked devices.
        </p>
      </div>

      <button
        onClick={handleReset}
        className="w-full bg-orange-500 text-white py-3 rounded-lg hover:bg-orange-600 transition-colors"
      >
        Reset password
      </button>
    </BaseModal>
  );
};

// 10. Edit Email Modal
const EditEmailModal: React.FC<EditEmailModalProps> = ({ isOpen, onClose }) => {
  const [newEmail, setNewEmail] = useState<string>("");
  const [confirmEmail, setConfirmEmail] = useState<string>("");
  const [error, setError] = useState<string>("");

  const handleSave = (): void => {
    if (!newEmail || !confirmEmail) {
      setError("Please fill in both fields");
      return;
    }
    if (newEmail !== confirmEmail) {
      setError("Emails do not match");
      return;
    }
    console.log("New email:", newEmail);
    onClose();
  };

  return (
    <BaseModal isOpen={isOpen} onClose={onClose} title="Edit email">
      <p className="text-sm text-gray-600 mb-4">
        Please enter and confirm new email id for this user
      </p>

      <input
        type="email"
        placeholder="Enter new email"
        value={newEmail}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
          setNewEmail(e.target.value)
        }
        className="w-full p-3 border border-gray-300 rounded-lg mb-4 focus:ring-2 focus:ring-orange-500 focus:border-transparent"
      />

      <input
        type="email"
        placeholder="Confirm new email"
        value={confirmEmail}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
          setConfirmEmail(e.target.value)
        }
        className="w-full p-3 border border-gray-300 rounded-lg mb-4 focus:ring-2 focus:ring-orange-500 focus:border-transparent"
      />

      {error && <p className="text-red-500 text-sm mb-4">{error}</p>}

      <button
        onClick={handleSave}
        className="w-full bg-orange-500 text-white py-3 rounded-lg hover:bg-orange-600 transition-colors"
      >
        Save
      </button>
    </BaseModal>
  );
};

// 11. Manage Team Folder Access Modal
const ManageTeamFolderModal: React.FC<ManageTeamFolderModalProps> = ({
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

// 12. Invite New Member Modal
const InviteNewMemberModal: React.FC<InviteNewMemberModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [formData, setFormData] = useState<FormData>({
    firstName: "",
    lastName: "",
    email: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});

  const handleChange = (field: keyof FormData, value: string): void => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
    if (errors[field]) {
      setErrors((prev) => ({
        ...prev,
        [field]: "",
      }));
    }
  };

  const handleNext = (): void => {
    const newErrors: FormErrors = {};
    if (!formData.firstName) newErrors.firstName = "First name is required";
    if (!formData.lastName) newErrors.lastName = "Last name is required";
    if (!formData.email) newErrors.email = "Email is required";
    if (!formData.message) newErrors.message = "Message is required";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    console.log("Inviting member:", formData);
    onClose();
  };

  const handleCancel = (): void => {
    setFormData({
      firstName: "",
      lastName: "",
      email: "",
      message: "",
    });
    setErrors({});
    onClose();
  };

  return (
    <BaseModal
      isOpen={isOpen}
      onClose={onClose}
      title="Invite new member"
      className="max-w-lg"
    >
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              First name*
            </label>
            <input
              type="text"
              placeholder="Enter first name"
              value={formData.firstName}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                handleChange("firstName", e.target.value)
              }
              className={`w-full p-3 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent ${
                errors.firstName ? "border-red-500" : "border-gray-300"
              }`}
            />
            {errors.firstName && (
              <p className="text-red-500 text-sm mt-1">{errors.firstName}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Last name*
            </label>
            <input
              type="text"
              placeholder="Enter last name"
              value={formData.lastName}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                handleChange("lastName", e.target.value)
              }
              className={`w-full p-3 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent ${
                errors.lastName ? "border-red-500" : "border-gray-300"
              }`}
            />
            {errors.lastName && (
              <p className="text-red-500 text-sm mt-1">{errors.lastName}</p>
            )}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Email*
          </label>
          <input
            type="email"
            placeholder="Enter email address"
            value={formData.email}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              handleChange("email", e.target.value)
            }
            className={`w-full p-3 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent ${
              errors.email ? "border-red-500" : "border-gray-300"
            }`}
          />
          {errors.email && (
            <p className="text-red-500 text-sm mt-1">{errors.email}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Message*
          </label>
          <textarea
            placeholder="Enter message"
            rows={4}
            value={formData.message}
            onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) =>
              handleChange("message", e.target.value)
            }
            className={`w-full p-3 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent resize-none ${
              errors.message ? "border-red-500" : "border-gray-300"
            }`}
          />
          {errors.message && (
            <p className="text-red-500 text-sm mt-1">{errors.message}</p>
          )}
        </div>
      </div>

      <div className="flex space-x-3 mt-6">
        <button
          onClick={handleCancel}
          className="flex-1 py-3 px-4 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
        >
          Cancel
        </button>
        <button
          onClick={handleNext}
          className="flex-1 bg-orange-500 text-white py-3 px-4 rounded-lg hover:bg-orange-600 transition-colors"
        >
          Next
        </button>
      </div>
    </BaseModal>
  );
};

// Demo Component to showcase all modals
const ModalDemo: React.FC = () => {
  const [activeModal, setActiveModal] = useState<string>("");

  interface ModalInfo {
    id: string;
    title: string;
    component: React.ComponentType<any>;
  }

  const modals: ModalInfo[] = [
    {
      id: "empty-space",
      title: "Empty Space (OTP)",
      component: EmptySpaceModal,
    },
    {
      id: "manage-space",
      title: "Manage Space Limit",
      component: ManageSpaceLimitModal,
    },
    {
      id: "storage-failed",
      title: "Storage Update Failed",
      component: StorageUpdateFailedModal,
    },
    {
      id: "transfer-space",
      title: "Transfer Empty Space",
      component: TransferEmptySpaceModal,
    },
    {
      id: "delete-member",
      title: "Delete Member",
      component: DeleteMemberModal,
    },
    {
      id: "delete-transfer",
      title: "Delete Member Transfer",
      component: DeleteMemberTransferModal,
    },
    {
      id: "suspend-member",
      title: "Suspend Member",
      component: SuspendMemberModal,
    },
    {
      id: "admin-role",
      title: "Select Admin Role",
      component: SelectAdminRoleModal,
    },
    {
      id: "reset-password",
      title: "Reset Password",
      component: ResetPasswordModal,
    },
    { id: "edit-email", title: "Edit Email", component: EditEmailModal },
    {
      id: "team-folder",
      title: "Manage Team Folder",
      component: ManageTeamFolderModal,
    },
    {
      id: "invite-member",
      title: "Invite New Member",
      component: InviteNewMemberModal,
    },
  ];

  const openModal = (modalId: string): void => {
    setActiveModal(modalId);
  };

  const closeModal = (): void => {
    setActiveModal("");
  };

  return (
    <div className="p-8 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">
        TypeScript Modal Components Demo
      </h1>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-8">
        {modals.map((modal: ModalInfo) => (
          <button
            key={modal.id}
            onClick={() => openModal(modal.id)}
            className="p-4 bg-white rounded-lg shadow hover:shadow-md transition-shadow border border-gray-200 text-left"
          >
            <h3 className="font-medium text-gray-900 text-sm">{modal.title}</h3>
          </button>
        ))}
      </div>

      {/* Render active modal */}
      {modals.map((modal: ModalInfo) => {
        const ModalComponent = modal.component;
        return (
          <ModalComponent
            key={modal.id}
            isOpen={activeModal === modal.id}
            onClose={closeModal}
          />
        );
      })}

      <div className="bg-white p-6 rounded-lg shadow">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">
          TypeScript Usage Instructions
        </h2>
        <div className="space-y-3 text-sm text-gray-600">
          <p>
            <strong>Export components from this file:</strong>
          </p>
          <pre className="bg-gray-50 p-2 rounded text-xs">
            {`// Export individual components with full TypeScript support
export { 
  EmptySpaceModal, 
  ManageSpaceLimitModal, 
  DeleteMemberModal,
  type EmptySpaceModalProps,
  type ManageSpaceLimitModalProps,
  type DeleteMemberModalProps
};`}
          </pre>

          <p>
            <strong>Use with TypeScript:</strong>
          </p>
          <pre className="bg-gray-50 p-2 rounded text-xs">
            {`const [showModal, setShowModal] = useState<boolean>(false);

<EmptySpaceModal 
  isOpen={showModal} 
  onClose={() => setShowModal(false)}
  userEmail="user@example.com"
  userName="John Doe"
/>`}
          </pre>

          <p>
            <strong>TypeScript Features:</strong>
          </p>
          <ul className="list-disc list-inside space-y-1">
            <li>Fully typed props with interfaces</li>
            <li>Type-safe event handlers</li>
            <li>Proper typing for form data and validation</li>
            <li>Generic types for reusable components</li>
            <li>IntelliSense support for all props</li>
            <li>Compile-time error checking</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default ModalDemo;
