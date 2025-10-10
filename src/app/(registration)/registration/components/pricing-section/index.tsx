// components/PricingSection.tsx
import React from "react";
import { PricingComponentProps } from "@/types";
import { PricingCard } from "../pricing-card";

export const PricingSection: React.FC<PricingComponentProps> = ({
  plans,
  onPlanSelect,
  activePlan,
}) => {
  console.log(activePlan);
  const currentPlan = activePlan ?? "";
  return (
    <div className=" ">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Pricing Cards */}
        <div className="mt-12 sm:mt-16 lg:mt-20">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:gap-12">
            {plans.map((plan) => (
              <div key={plan.id} className="flex flex-col">
                <PricingCard
                  isActivePlan={plan.id === currentPlan}
                  plan={plan}
                  onSelect={onPlanSelect}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
