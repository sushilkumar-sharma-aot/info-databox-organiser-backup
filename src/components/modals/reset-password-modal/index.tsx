"use client";
import { BaseModal } from "../base-modal";
import { ResetPasswordModalProps } from "@/types";
export const ResetPasswordModal: React.FC<ResetPasswordModalProps> = ({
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
