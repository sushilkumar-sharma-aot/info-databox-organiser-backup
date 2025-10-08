"use client";

import { useState } from "react";
import { EmptySpaceModalProps } from "@/types";
import { BaseModal } from "../base-modal";
export const EmptySpaceModal: React.FC<EmptySpaceModalProps> = ({
  isOpen,
  onClose,
  onNext,
  userEmail = "nishant.jadhav@algooocean.com",
  userName = "Nishant Jadhav",
}) => {
  const [otp, setOtp] = useState<string>("");

  const handleResendOTP = (): void => {
    console.log("Resending OTP...");
  };

  const handleConfirm = (): void => {
    console.log("OTP confirmed:", otp);
    onNext({ otp: otp });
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
