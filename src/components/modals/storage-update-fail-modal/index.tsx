"use client";
import { useState } from "react";
import { StorageUpdateFailedModalProps } from "@/types";
import { BaseModal } from "../base-modal";

export const StorageUpdateFailedModal: React.FC<
  StorageUpdateFailedModalProps
> = ({ isOpen, onClose, onNext, storageUsed = "8" }) => {
  const [selectedOption, setSelectedOption] = useState<string>("empty");

  const handleNext = (): void => {
    console.log("Selected option:", selectedOption);
    onNext?.({ selectedMethod: selectedOption });
    // onClose();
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
