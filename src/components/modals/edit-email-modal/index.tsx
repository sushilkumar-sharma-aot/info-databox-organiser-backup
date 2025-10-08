"use client";
import { useState } from "react";
import { BaseModal } from "../base-modal";
import { EditEmailModalProps } from "@/types";

export const EditEmailModal: React.FC<EditEmailModalProps> = ({
  isOpen,
  onClose,
}) => {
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
