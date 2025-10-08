// app/dashboard/page.tsx
"use client";

import React, { useState } from "react";
import result from "./payment-data.json";
import SubscriptionPlan from "./subscription-plan";

const Loader = dynamic(() => import("@/components/loader"));

import dynamic from "next/dynamic";
import Image from "next/image";
import { InviteNewMemberModal } from "@/components/modals/invite-new-member-modal";
const MemberList = dynamic(() => import("./list"), {
  loading: () => <Loader />,
});

const handleCancelPlan = () => {
  alert("Plan cancelled!");
};

const handleBuyLicenses = () => {
  alert("Redirecting to buy more licenses...");
};

const handleViewBenefits = () => {
  alert("Showing plan benefits...");
};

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

  return (
    <div className="min-h-screen bg-gray-50 p-6 bg-white  ">
      {/* Header */}
      <div className="mb-8 ">
        <h1 className="text-3xl  text-gray-900 mb-2">Algoocean Technologies</h1>
      </div>

      <div className="flex items-center border-t border-gray-300 justify-between h-20">
        <div className="text-lg">Members</div>
        <div className="flex">
          <button
            onClick={() => setShowInviteModal(true)}
            className="bg-primary cursor-pointer text-white  rounded px-4 py-2"
          >
            Invite new member
          </button>
          <button className="border-1 border-gray-300 cursor-pointer rounded px-4 py-2 mx-4">
            settings
          </button>
        </div>
      </div>
      <InviteNewMemberModal
        isOpen={showInviteModal}
        onClose={() => setShowInviteModal(false)}
      />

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
