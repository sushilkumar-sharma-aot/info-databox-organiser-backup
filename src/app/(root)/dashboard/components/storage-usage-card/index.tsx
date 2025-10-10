// components/dashboard/StorageUsageCard.tsx
import React from "react";
import { StorageUsage } from "@/types";
import { StorageBar } from "../storage-bar";
import Image from "next/image";
import Link from "next/link";

interface StorageUsageCardProps {
  storageData: StorageUsage;
  onManageStorage: () => void;
}

export const StorageUsageCard: React.FC<StorageUsageCardProps> = ({
  storageData,
  onManageStorage,
}) => {
  return (
    <div className="bg-white rounded-lg p-6 shadow-sm ">
      <div>
        <div className="flex items-center  mb-6  h-full ">
          <div className="flex-1 flex flex-col justify-between h-full  rounded-lg ">
            <StorageBar
              used={storageData.used}
              total={storageData.total}
              unit={storageData.unit}
            />
          </div>

          <div className="ml-6">
            <div className="w-30 h-30 relative  ">
              {/* Database icon illustration */}
              <Image
                src={"/images/database.svg"}
                alt="InfoDataBox Logo"
                width={200}
                height={200} // ratio ke hisaab se
                className="m-2 mb-4"
              />
            </div>
          </div>
        </div>
        <Link href={"/members"}>
          <button
            onClick={onManageStorage}
            className="w-fit cursor-pointer bg-gray-100 border-1 border-gray-200 hover:bg-gray-200 text-gray-700 font-medium py-2 px-4 rounded-lg transition-colors duration-200 self-start" // self-start for left alignment
          >
            Manage storage
          </button>
        </Link>
      </div>
    </div>
  );
};
