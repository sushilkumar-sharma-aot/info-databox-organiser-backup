// components/dashboard/LicenseUsageCard.tsx
import React from "react";
import { LicenseUsage } from "@/types";
import { CircularProgress } from "../circular-progress";
import { LegendItem } from "../legend-item";
import Link from "next/link";

interface LicenseUsageCardProps {
  licenseData: LicenseUsage;
  onBuyLicenses: () => void;
}

export const LicenseUsageCard: React.FC<LicenseUsageCardProps> = ({
  licenseData,
  onBuyLicenses,
}) => {
  const usedLicenses =
    licenseData.active + licenseData.invited + licenseData.suspended;

  return (
    <div className="bg-white rounded-lg p-6 shadow-sm ">
      <div className="flex flex-row  justify-between">
        <div className="w-full">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">
              License usage
            </h3>
          </div>

          <p className="text-sm text-gray-600 mb-6">
            {licenseData.vacant} vacant licenses available to use
          </p>

          <div className="flex items-center justify-between">
            <div className="flex items-center flex-col md:flex-row space-x-4">
              <LegendItem
                color="bg-indigo-600"
                label="Active"
                count={licenseData.active}
              />
              <LegendItem
                color="bg-yellow-500"
                label="Invited"
                count={licenseData.invited}
              />
              <LegendItem
                color="bg-red-500"
                label="Suspended"
                count={licenseData.suspended}
              />
            </div>
          </div>
          <Link href={"/registration/step2"}>
            <button
              onClick={onBuyLicenses}
              className="w-fit cursor-pointer mt-6 bg-gray-100 border-1 border-gray-200 hover:bg-gray-200 text-gray-700 font-medium py-2 px-4 rounded-lg transition-colors duration-200"
            >
              Buy licenses
            </button>
          </Link>
        </div>

        <div className="">
          <CircularProgress
            used={usedLicenses}
            total={licenseData.total}
            active={10}
            invited={10}
            suspended={10}
            label="Licenses"
            size={140}
            strokeWidth={10}
          />
        </div>
      </div>
    </div>
  );
};
