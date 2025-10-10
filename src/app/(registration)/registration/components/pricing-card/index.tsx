"use client";
// components/PricingCard.tsx
import React from "react";
import { PricingPlan } from "@/types";
import { Button } from "../button";
import { CheckIcon } from "../check-icon";
import { useRouter } from "next/navigation";

interface PricingCardProps {
  plan: PricingPlan;
  onSelect?: (planId: string) => void;
  isActivePlan?: boolean; // Optional - default false
}

export const PricingCard: React.FC<PricingCardProps> = ({
  plan,
  onSelect,
  isActivePlan = false, // ✅ Default to false if not provided
}) => {
  const router = useRouter();

  const handleSelect = () => {
    // ✅ Safe check - only prevent navigation if explicitly true
    if (isActivePlan === true) return;

    onSelect?.(plan.id);
    router.push("/registration/step3");
  };

  return (
    <div
      className={`relative rounded-xl p-6 sm:p-8 ${
        plan.isPopular
          ? "bg-[#3D3C70] text-white shadow-xl ring-1 ring-indigo-600"
          : "bg-white text-gray-900 shadow-lg ring-1 ring-gray-200"
      }`}
    >
      {plan.isPopular && (
        <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
          <span className="inline-flex items-center px-4 py-1 rounded-full text-sm font-medium bg-white text-secondary">
            Most Popular
          </span>
        </div>
      )}

      <div className="text-center">
        <h3
          className={`text-lg font-semibold tracking-wide uppercase ${
            plan.isPopular ? "text-white" : "text-gray-900"
          }`}
        >
          {plan.name}
        </h3>

        <div className="mt-4 flex items-center justify-center">
          <span className="text-5xl font-bold tracking-tight">
            ${plan.price}
          </span>
          {plan.originalPrice && plan.originalPrice > plan.price && (
            <span
              className={`ml-3 text-xl line-through ${
                plan.isPopular ? "text-indigo-200" : "text-gray-500"
              }`}
            >
              ${plan.originalPrice}
            </span>
          )}
        </div>

        <p
          className={`mt-2 text-sm ${
            plan.isPopular ? "text-indigo-100" : "text-gray-500"
          }`}
        >
          {plan.period}
        </p>
      </div>

      <div className="mt-8">
        <Button
          variant={isActivePlan ? "outline" : plan.buttonVariant}
          size="md"
          fullWidth
          onClick={handleSelect}
          disabled={isActivePlan} // ✅ Only true when explicitly set
          className={
            isActivePlan
              ? "bg-gray-300 text-gray-600 cursor-not-allowed hover:bg-gray-300 focus:ring-gray-300"
              : plan.isPopular
              ? "bg-white text-secondary hover:bg-gray-50 focus:ring-white"
              : "bg-secondary"
          }
        >
          {/* ✅ Only show "Active Plan" when isActivePlan is explicitly true */}
          {isActivePlan ? "Active Plan" : plan.buttonText}
        </Button>
      </div>

      <ul className="mt-8 space-y-4">
        {plan.features.map((feature, index) => (
          <li key={index} className="flex items-start">
            <CheckIcon
              size={16}
              className={`mt-0.5 mr-3 ${
                plan.isPopular
                  ? "text-indigo-200"
                  : feature.included
                  ? "text-secondary"
                  : "text-secondary "
              }`}
            />
            <span
              className={`text-sm leading-6 ${
                plan.isPopular
                  ? "text-white"
                  : feature.included
                  ? "text-gray-700"
                  : "text-gray-700"
              }`}
            >
              {feature.text}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
};
