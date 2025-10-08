// app/dashboard/page.tsx
"use client";

import React, { useState } from "react";
import result from "@/app/(root)/members/components/data.json";
import { StatsCard } from "./stats-card";
import { LicenseUsageCard } from "./license-usage-card";
import { StorageUsageCard } from "./storage-usage-card";
const Loader = dynamic(() => import("@/components/loader"));

import dynamic from "next/dynamic";
import Image from "next/image";
const MemberList = dynamic(() => import("./list"), {
  loading: () => <Loader />,
});

// Icons as React components (since you'll get them from Figma)
const UserIcon = () => (
  <svg
    className="w-6 h-6"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
    />
  </svg>
);

let resultData;
if (result.length > 4) {
  resultData = result.splice(0, 4);
}

const UserPlusIcon = () => (
  <svg
    className="w-6 h-6"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z"
    />
  </svg>
);

const UserXIcon = () => (
  <svg
    className="w-6 h-6"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M13 7a4 4 0 11-8 0 4 4 0 018 0zM9 14a6 6 0 00-6 6v1h12v-1a6 6 0 00-6-6zM21 12h-6"
    />
  </svg>
);

const ShieldIcon = () => (
  <svg
    className="w-6 h-6"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
    />
  </svg>
);

export default function SharedPage({
  page,
  limit,
  searchParams,
}: {
  page: number;
  limit: number;
  searchParams: Record<string, string | string[]>;
}) {
  // Mock data - replace with real data from your API
  const [stats] = useState<DashboardStats>({
    activeMembers: 1000,
    invitedMembers: 122,
    suspendedMembers: 20,
    admins: 10,
  });

  const [licenseData] = useState<LicenseUsage>({
    active: 15,
    invited: 7,
    suspended: 8,
    total: 50,
    vacant: 20,
  });

  const [storageData] = useState<StorageUsage>({
    used: 150,
    total: 1000,
    unit: "GB",
  });

  const [members, setMembers] = useState<Member[]>([
    {
      id: "03",
      name: "Jay Jadhav",
      email: "jay.jadhav@algocean.com",
      role: "Member",
      storageUsed: 9,
      storageLimit: 10,
      isActive: true,
    },
    {
      id: "04",
      name: "Ajinkya Akant",
      email: "ajinkya.akant@algocean.com",
      role: "Member",
      storageUsed: 7,
      storageLimit: 10,
      isActive: true,
    },
    {
      id: "06",
      name: "Nishant Jadhav",
      email: "nishant.jadhav@algocean.com",
      role: "Member",
      storageUsed: 6.5,
      storageLimit: 10,
      isActive: true,
    },
  ]);

  const handleMemberUpdate = (id: string, updates: Partial<Member>) => {
    setMembers((prev) =>
      prev.map((member) =>
        member.id === id ? { ...member, ...updates } : member
      )
    );
  };

  const handleBuyLicenses = () => {
    console.log("Buy licenses clicked");
    // Implement license purchase logic
  };

  const handleManageStorage = () => {
    console.log("Manage storage clicked");
    // Implement storage management logic
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">
          Algoocean Technologies
        </h1>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatsCard
          title="Active Members"
          count={stats.activeMembers}
          icon={<UserIcon />}
        />
        <StatsCard
          title="Invited Members"
          count={stats.invitedMembers}
          icon={<UserPlusIcon />}
        />
        <StatsCard
          title="Suspended Members"
          count={stats.suspendedMembers}
          icon={<UserXIcon />}
        />
        <StatsCard title="Admins" count={stats.admins} icon={<ShieldIcon />} />
      </div>

      {/* License and Storage Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <LicenseUsageCard
          licenseData={licenseData}
          onBuyLicenses={handleBuyLicenses}
        />
        <StorageUsageCard
          storageData={storageData}
          onManageStorage={handleManageStorage}
        />
      </div>

      {/* Members Table */}
      {/* <MembersTable
        members={members}
        onMemberUpdate={handleMemberUpdate}
      /> */}
      <div className="mb-4">Members storage utilization</div>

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
