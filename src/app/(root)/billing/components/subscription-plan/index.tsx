import Link from "next/link";
import React from "react";

// Define the interface for component props
interface SubscriptionPlanProps {
  planName: string;
  price: number;
  currency?: string;
  billingCycle?: string;
  nextPaymentDate: string;
  renewalDate: string;
  currentLicenses: number;
  totalLicenses: number;
  onCancelPlan?: () => void;
  onBuyLicenses?: () => void;
  onViewBenefits?: () => void;
  className?: string;
}

const SubscriptionPlan: React.FC<SubscriptionPlanProps> = ({
  planName,
  price,
  currency = "$",
  billingCycle = "month",
  nextPaymentDate,
  renewalDate,
  currentLicenses,
  totalLicenses,
  onCancelPlan,
  onBuyLicenses,
  onViewBenefits,
  className = "",
}) => {
  // Calculate progress percentage
  const progressPercentage = (currentLicenses / totalLicenses) * 100;

  return (
    <div
      className={`bg-white rounded-lg shadow-lg border border-gray-200 p-4 sm:p-6 max-w-full sm:max-w-full mx-auto mb-4 ${className}`}
    >
      {/* Header with renewal date */}
      <div className="bg-secondary text-white text-xs sm:text-sm py-2 px-4 rounded-t-lg -mx-4 sm:-mx-6 -mt-4 sm:-mt-6 mb-4 sm:mb-6">
        Last renewed on {renewalDate}
      </div>

      {/* Plan details */}
      <div className="space-y-3 sm:space-y-4">
        <div className="flex justify-between items-center">
          <span className="text-gray-600 font-medium text-sm sm:text-base">
            Plan:
          </span>
          <span className="font-semibold text-gray-900 text-sm sm:text-base">
            {planName}
          </span>
        </div>

        <div className="flex justify-between items-center">
          <span className="text-gray-600 font-medium text-sm sm:text-base">
            Price:
          </span>
          <span className="font-semibold text-gray-900 text-sm sm:text-base">
            {currency}
            {price} /{billingCycle}
          </span>
        </div>

        <div className="flex justify-between items-center">
          <span className="text-gray-600 font-medium text-sm sm:text-base">
            Next Payment:
          </span>
          <span className="font-semibold text-gray-900 text-sm sm:text-base">
            {nextPaymentDate}
          </span>
        </div>

        {/* RESPONSIVE GRID SECTION */}
        <div className="grid grid-cols-12 gap-4">
          {/* License usage progress - Responsive columns */}
          <div className="col-span-12 lg:col-span-6 xl:col-span-6 space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-gray-600 font-medium text-sm sm:text-base">
                {currentLicenses}/{totalLicenses} Licenses
              </span>
              <span className="text-xs text-gray-500 lg:hidden">
                {Math.round(progressPercentage)}%
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2 sm:h-3">
              <div
                className="bg-green-500 h-2 sm:h-3 rounded-full transition-all duration-300"
                style={{ width: `${progressPercentage}%` }}
              ></div>
            </div>
          </div>

          {/* Action buttons - Responsive layout */}
          <div className="col-span-12 lg:col-span-6 xl:col-span-6 text-right">
            <div className="flex flex-row  gap-4 sm:gap-4 pt-4 lg:pt-0 justify-end items-center">
              {onCancelPlan && (
                <button
                  onClick={onCancelPlan}
                  className="text-gray-600 hover:text-gray-800 underline text-sm font-medium transition-colors"
                >
                  Cancel plan
                </button>
              )}

              {onBuyLicenses && (
                <Link href={"/registration/step3"}>
                  <button
                    onClick={onBuyLicenses}
                    className="bg-white cursor-pointer hover:bg-gray-200 border border-gray-300  text-gray-700 px-3 sm:px-4 py-2 rounded-md text-sm font-medium transition-colors whitespace-nowrap"
                  >
                    Buy licenses
                  </button>
                </Link>
              )}

              {onViewBenefits && (
                <Link href={`/registration/step2?active-plan=${"pro"}`}>
                  <button
                    onClick={onViewBenefits}
                    className="bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 px-3 sm:px-4 py-2 rounded-md text-sm font-medium transition-colors whitespace-nowrap"
                  >
                    View Benefits
                  </button>
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SubscriptionPlan;
