"use client";
import { BaseModal } from "../base-modal";
import { SuspendMemberModalProps } from "@/types";

export const SuspendMemberModal: React.FC<SuspendMemberModalProps> = ({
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
