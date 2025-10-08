"use client";
import Link from "next/link";
import { useState } from "react";
interface CompanyDetailsProps {
  className?: string;
}

export const CompanyDetails: React.FC<CompanyDetailsProps> = ({
  className = "",
}) => {
  const [organisationName, setOrganisationName] = useState(
    "Algooccean Technologies pvt ltd"
  );
  const [vatGstNumber, setVatGstNumber] = useState("");

  const handleManageDomains = () => {
    console.log("Manage domains clicked");
  };

  return (
    <div
      className={`w-full bg-white rounded-lg border border-gray-200 ${className}`}
    >
      <div className="border-b border-gray-200 px-6 py-4">
        <h2 className="text-sm font-semibold text-gray-900 tracking-wide uppercase">
          Company Details
        </h2>
      </div>

      <div className="px-6 py-6 space-y-6">
        <div className="space-y-2">
          <label
            htmlFor="organisation-name"
            className="block text-base font-medium text-gray-900"
          >
            Organisation name<span className="text-red-500">*</span>
          </label>
          <input
            id="organisation-name"
            type="text"
            value={organisationName}
            onChange={(e) => setOrganisationName(e.target.value)}
            className="w-full px-4 py-2.5 bg-white border border-gray-300 rounded-lg text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            placeholder="Enter organisation name"
            required
          />
        </div>

        <div className="space-y-2">
          <label
            htmlFor="vat-gst-number"
            className="block text-base font-medium text-gray-900"
          >
            VAT / GST number
          </label>
          <input
            id="vat-gst-number"
            type="text"
            value={vatGstNumber}
            onChange={(e) => setVatGstNumber(e.target.value)}
            className="w-full px-4 py-2.5 bg-white border border-gray-300 rounded-lg text-sm text-gray-400 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            placeholder="Enter GST number"
          />
        </div>

        <div className="space-y-3 pt-2">
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
            <div className="flex-1">
              <h3 className="text-base font-medium text-gray-900 mb-1">
                Domains
              </h3>
              <p className="text-sm text-gray-600">
                Add email domains your team owns and manage verified domains.
                You can use invite enforcement for verified domains
              </p>
            </div>
            <Link href={"/setting/manage-domains"}>
              <button
                onClick={handleManageDomains}
                className="inline-flex items-center justify-center px-4 py-2 bg-white border border-gray-300 rounded-lg text-sm font-medium text-gray-900 hover:bg-gray-50 hover:border-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all whitespace-nowrap"
              >
                Manage domains
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
