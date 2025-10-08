"use client";
import { ManageSpaceLimitModalProps } from "@/types";
import { useState } from "react";
import { BaseModal } from "../base-modal";

export const ManageSpaceLimitModal: React.FC<ManageSpaceLimitModalProps> = ({
  isOpen,
  onClose,
  onNext,
  defaultLimit = "1024",
  context,
}) => {
  const [newLimit, setNewLimit] = useState<string>("");
  const [error, setError] = useState<string>("");
  const handleSave = (): void => {
    if (!newLimit) {
      setError("Please enter a space limit");
      return;
    }
    console.log(newLimit + " this idata in in modal");
    // onNext(context, { newLimit: newLimit.trim() });
    onNext?.({ newLimit: newLimit.trim() });
    // onClose();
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
          <p className="font-medium text-gray-900">{context.name}</p>
          <p className="text-sm text-indigo-600">{context.email}</p>
        </div>
      </div>

      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Default Space Limit
        </label>
        <div className="flex items-center">
          <input
            type="text"
            value={context.storageLimit}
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
