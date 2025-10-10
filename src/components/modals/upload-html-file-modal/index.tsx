"use client";
import { useState } from "react";
import { BaseModal } from "../base-modal";
// Upload HTML File Modal
interface UploadHTMLFileModalProps {
  isOpen: boolean;
  onClose: () => void;
  domain: string;
  onNext: () => void;
}

export const UploadHTMLFileModal: React.FC<UploadHTMLFileModalProps> = ({
  isOpen,
  onClose,
  domain,
  onNext,
}) => {
  const [verificationError, setVerificationError] = useState<boolean>(false);

  const handleDownload = (): void => {
    console.log("Downloading HTML verification file");
  };

  const handleVerify = (): void => {
    // Simulate verification
    // setVerificationError(true);
    onNext();
  };

  return (
    <BaseModal isOpen={isOpen} onClose={onClose} title="Verify Domain">
      <div className="mb-6">
        <h3 className="text-sm text-gray-600 mb-4">Verify {domain}</h3>
        <h2 className="text-xl font-semibold text-gray-900">
          Upload HTML File
        </h2>
      </div>

      <div className="space-y-6">
        <div>
          <p className="text-sm mb-2">
            <span className="font-semibold text-gray-900">Step 1 :</span>{" "}
            <span className="text-gray-600">
              This HTML file has a unique verification code tied to your
              account. After you download the file, upload it to your website.
            </span>
          </p>
          <button
            onClick={handleDownload}
            className="w-full p-3 border border-gray-300 rounded-lg text-sm text-gray-700 hover:bg-gray-50 transition-colors"
          >
            Download HTML verification file
          </button>
        </div>

        <div>
          <p className="text-sm mb-3">
            <span className="font-semibold text-gray-900">Step 2 :</span>{" "}
            <span className="text-gray-600">
              Click on verify domain once you have uploaded the HTML file.
            </span>
          </p>
          <button
            onClick={handleVerify}
            className="px-6 py-2.5 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors text-sm font-medium"
          >
            Verify domain
          </button>
        </div>

        {verificationError && (
          <p className="text-sm text-red-500">
            Failed to verify domain, please check if you have followed all
            steps.
          </p>
        )}
      </div>
    </BaseModal>
  );
};
