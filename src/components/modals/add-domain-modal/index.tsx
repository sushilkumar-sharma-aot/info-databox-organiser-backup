"use client"
import { useState } from "react";
import { BaseModal } from "../base-modal";
interface AddDomainModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (domain: string) => void;
}

export const AddDomainModal: React.FC<AddDomainModalProps> = ({
  isOpen,
  onClose,
  onSave,
}) => {
  const [domain, setDomain] = useState<string>("");

  const handleSave = (): void => {
    if (domain.trim()) {
      onSave(domain);
      setDomain("");
      onClose();
    }
  };

  const handleCancel = (): void => {
    setDomain("");
    onClose();
  };

  return (
    <BaseModal isOpen={isOpen} onClose={onClose} title="Add domain">
      <input
        type="text"
        placeholder="Enter your domain"
        value={domain}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
          setDomain(e.target.value)
        }
        className="w-full p-3 border border-gray-300 rounded-lg mb-6 text-sm focus:ring-2 focus:ring-orange-500 focus:border-transparent"
      />

      <div className="flex gap-3 justify-end">
        <button
          onClick={handleCancel}
          className="px-5 py-2.5 border border-gray-300 text-gray-900 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium"
        >
          Cancel
        </button>
        <button
          onClick={handleSave}
          className="px-5 py-2.5 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors text-sm font-medium"
        >
          Save
        </button>
      </div>
    </BaseModal>
  );
};
