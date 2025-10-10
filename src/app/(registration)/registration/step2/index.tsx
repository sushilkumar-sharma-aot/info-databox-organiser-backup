"use client";
import React from "react";
import { PricingSection } from "../components/pricing-section";
import { PricingPlan } from "@/types";
import TitleAndSubtitle from "../components/title-and-subtitle";

const pricingPlans: PricingPlan[] = [
  {
    id: "free",
    name: "Free Plan",
    price: 0,
    period: "",
    buttonText: "Start 7-day free trial",
    buttonVariant: "secondary",
    features: [
      { text: "Storage: 2 GB", included: true },
      { text: "Monthly Bandwidth: 5 GB", included: true },
      { text: "Max File Size: 100 MB", included: true },
      { text: "Devices Supported: 1", included: true },
      { text: "File Sharing: Basic link sharing", included: true },
      { text: "File Versioning: No", included: false },
      { text: "Auto Backup: Manual only", included: true },
      { text: "Security: Standard encryption", included: true },
    ],
  },
  {
    id: "basic",
    name: "Basic Plan",
    price: 99,
    originalPrice: 119,
    period: "per month",
    buttonText: "Buy now",
    buttonVariant: "primary",
    features: [
      { text: "Storage: 2 GB", included: true },
      { text: "Monthly Bandwidth: 5 GB", included: true },
      { text: "Max File Size: 100 MB", included: true },
      { text: "Devices Supported: 1", included: true },
      { text: "File Sharing: Basic link sharing", included: true },
      { text: "File Versioning: No", included: false },
      { text: "Auto Backup: Manual only", included: true },
      { text: "Security: Standard encryption", included: true },
    ],
  },
  {
    id: "pro",
    name: "Pro Plan",
    price: 299,
    originalPrice: 399,
    period: "per month",
    isPopular: true,
    buttonText: "Contact now",
    buttonVariant: "outline",
    features: [
      { text: "Storage: 2 GB", included: true },
      { text: "Monthly Bandwidth: 5 GB", included: true },
      { text: "Max File Size: 100 MB", included: true },
      { text: "Devices Supported: 1", included: true },
      { text: "File Sharing: Basic link sharing", included: true },
      { text: "File Versioning: No", included: false },
      { text: "Auto Backup: Manual only", included: true },
      { text: "Security: Standard encryption", included: true },
    ],
  },
];

export default function Step2({ activePlan }: { activePlan?: string }) {
  const handlePlanSelect = (planId: string) => {
    console.log("Selected plan:", planId);
    // Add your logic here (e.g., redirect to checkout, open modal, etc.)
  };

  return (
    <div className="min-h-screen mb-15">
      {/* Pricing Section */}
      <TitleAndSubtitle
        title="Transparent pricing for all."
        subtitle="Choose the best plan for your needs"
      />
      <PricingSection
        plans={pricingPlans}
        onPlanSelect={handlePlanSelect}
        activePlan={activePlan}
      />
    </div>
  );
}
