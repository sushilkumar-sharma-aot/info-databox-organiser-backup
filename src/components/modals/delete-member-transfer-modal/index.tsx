"use client";
import { useState } from "react";
import { BaseModal } from "../base-modal";
import { DeleteMemberTransferModalProps } from "@/types";

export const DeleteMemberTransferModal: React.FC<
  DeleteMemberTransferModalProps
> = ({ isOpen, onClose, onConfirm, transferEmail = "" }) => {
  const [transferOption, setTransferOption] = useState<string>("now");
  const [email, setEmail] = useState<string>(transferEmail);

  const handleNext = (): void => {
    if (transferOption == "now" && !email) {
      alert("Please select a verification method");
      return;
    }
    console.log("Transfer option:", transferOption, "Email:", email);
    onConfirm?.();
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
