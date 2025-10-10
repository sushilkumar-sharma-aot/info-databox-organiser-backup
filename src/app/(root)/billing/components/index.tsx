// app/dashboard/page.tsx
"use client";

import React, { useState } from "react";
import result from "./payment-data.json";
import SubscriptionPlan from "./subscription-plan";

const Loader = dynamic(() => import("@/components/loader"));

import dynamic from "next/dynamic";
import Image from "next/image";
import { InviteNewMemberModal } from "@/components/modals/invite-new-member-modal";
import Link from "next/link";
import TopBar from "@/components/topBar";
const MemberList = dynamic(() => import("./list"), {
  loading: () => <Loader />,
});

export default function BillingPage({
  page,
  limit,
  searchParams,
}: {
  page: number;
  limit: number;
  searchParams: Record<string, string | string[]>;
}) {
  // Mock data - replace with real data from your API
  const [showInviteModal, setShowInviteModal] = useState<boolean>(false);

  const handleCancelPlan = () => {
    alert("Plan cancelled!");
  };

  const handleBuyLicenses = () => {
    console.log("Redirecting to buy more licenses...");
  };

  const handleViewBenefits = () => {
    // alert("Showing plan benefits...");
    console.log("redirect to step2");
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6 bg-white  ">
      {/* Header */}
      <TopBar title="Algoocean Technologies" path="Billing" />
      <SubscriptionPlan
        planName="Business Pro"
        price={30}
        currency="$"
        billingCycle="month"
        nextPaymentDate="23 October 2024"
        renewalDate="20-12-2023"
        currentLicenses={20}
        totalLicenses={50}
        onCancelPlan={handleCancelPlan}
        onBuyLicenses={handleBuyLicenses}
        onViewBenefits={handleViewBenefits}
      />
      {result.length > 0 ? (
        <MemberList
          result={result}
          resultCount={result.length}
          page={page}
          searchParams={searchParams}
          limit={limit}
        />
      ) : (
        <div className="flex items-center justify-center my-10">
          <Image
            src={"/images/no-member-found.svg"}
            alt="no-member-found"
            width={350}
            height={350}
          />
        </div>
      )}
    </div>
  );
}
