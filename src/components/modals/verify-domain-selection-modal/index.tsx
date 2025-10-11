"use client";
import { BaseModal } from "../base-modal";
import { VerifyDomainFlowContext } from "@/libs/modal-flow";
import Image from "next/image";
import { useState } from "react";

interface VerifyDomainSelectionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNext?: (data?: any) => void;
  onBack?: () => void;
  onConfirm?: (data?: any) => void;
  context: VerifyDomainFlowContext;
  domain?: string;
  domainId?: string;
}

export const VerifyDomainSelectionModal: React.FC<
  VerifyDomainSelectionModalProps
> = ({ isOpen, onClose, onNext, domain }) => {
  const [selectedMethod, setSelectedMethod] = useState<"html" | "meta" | null>(
    null
  );

  const handleNext = () => {
    if (!selectedMethod) {
      alert("Please select a verification method");
      return;
    }

    // Frontend se selected method pass karte hain
    if (!onNext) return;
    onNext({ selectedMethod });
  };

  return (
    <BaseModal isOpen={isOpen} onClose={onClose} title="" className="max-w-md">
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="text-center">
          <h2 className="text-xl font-semibold text-gray-900 mb-2">
            Verify Domain
          </h2>
          <p className="text-sm text-gray-600">
            Select how you want to verify <strong>{domain}</strong>
          </p>
        </div>

        {/* Verification Options */}
        <div className="space-y-4">
          {/* HTML Upload Option */}
          <label
            className={`block p-4 border rounded-lg cursor-pointer transition-colors ${
              selectedMethod === "html"
                ? "border-blue-500 bg-blue-50"
                : "border-gray-200 hover:border-gray-300"
            }`}
          >
            <input
              type="radio"
              name="verificationMethod"
              value="html"
              checked={selectedMethod === "html"}
              onChange={() => setSelectedMethod("html")}
              className="sr-only"
            />
            <div className="flex items-start space-x-3">
              <Image
                width={20}
                height={20}
                src={"/images/icons/tag.svg"}
                alt={"meta-tag"}
              />
              <div>
                <div className="font-medium text-gray-900">
                  Upload HTML File
                </div>
                <div className="text-sm text-gray-600 mt-1">
                  Download and upload an HTML verification file to your domain's
                  root directory
                </div>
                <div className="text-xs text-gray-500 mt-1">
                  📁 Upload file to: https://{domain}/verification.html
                </div>
              </div>
            </div>
          </label>

          {/* Meta Tag Option */}
          <label
            className={`block p-4 border rounded-lg cursor-pointer transition-colors ${
              selectedMethod === "meta"
                ? "border-blue-500 bg-blue-50"
                : "border-gray-200 hover:border-gray-300"
            }`}
          >
            <input
              type="radio"
              name="verificationMethod"
              value="meta"
              checked={selectedMethod === "meta"}
              onChange={() => setSelectedMethod("meta")}
              className="sr-only"
            />
            <div className="flex items-start space-x-3">
              <Image
                width={20}
                height={20}
                src={"/images/icons/filehtml.svg"}
                alt={"meta-tag"}
              />
              <div>
                <div className="font-medium text-gray-900">Add Meta Tag</div>
                <div className="text-sm text-gray-600 mt-1">
                  Add a verification meta tag to your website's homepage
                  &lt;head&gt; section
                </div>
                <div className="text-xs text-gray-500 mt-1">
                  🏷️ Add to: https://{domain}/index.html
                </div>
              </div>
            </div>
          </label>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-between pt-4">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm text-gray-600 hover:text-gray-800 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleNext}
            disabled={!selectedMethod}
            className={`px-6 py-2 text-sm font-medium rounded-lg transition-colors ${
              selectedMethod
                ? "bg-blue-600 hover:bg-blue-700 text-white"
                : "bg-gray-200 text-gray-400 cursor-not-allowed"
            }`}
          >
            Continue
          </button>
        </div>
      </div>
    </BaseModal>
  );
};
