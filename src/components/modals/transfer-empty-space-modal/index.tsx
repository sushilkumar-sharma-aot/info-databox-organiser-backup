"use client";
import { TransferEmptySpaceModalProps } from "@/types";
import { useState } from "react";
import { BaseModal } from "../base-modal";

export const TransferEmptySpaceModal: React.FC<
  TransferEmptySpaceModalProps
> = ({ isOpen, onClose, onNext, userName = "Nishant Jadhav" }) => {
  const [email, setEmail] = useState<string>("");

  const handleNext = (): void => {
    if (!email) return;
    console.log("Transfer to:", email);
    onNext?.({ transferEmail: email });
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
