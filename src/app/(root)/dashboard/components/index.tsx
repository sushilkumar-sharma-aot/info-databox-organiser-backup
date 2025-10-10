// app/dashboard/page.tsx
"use client";

import React, { useState } from "react";
import result from "@/app/(root)/members/components/data.json";
import { StatsCard } from "./stats-card";
import { LicenseUsageCard } from "./license-usage-card";
import { StorageUsageCard } from "./storage-usage-card";
const Loader = dynamic(() => import("@/components/loader"));
import IconContainer from "@/components/icon-container";

import dynamic from "next/dynamic";
import Image from "next/image";
const MemberList = dynamic(() => import("./list"), {
  loading: () => <Loader />,
});

const UserIcon = () => (
  <IconContainer src="/images/icons/active-member.svg" alt="User icon" />
);

let resultData;
if (result.length > 4) {
  resultData = result.splice(0, 4);
}

const UserPlusIcon = () => (
  <IconContainer src="/images/icons/invited-member.svg" alt="User icon" />
);

const UserXIcon = () => (
  <IconContainer src="/images/icons/suspended-member.svg" alt="User icon" />
);

const ShieldIcon = () => (
  <IconContainer src="/images/icons/admin.svg" alt="User icon" />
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
  const [stats] = useState({
    activeMembers: 1000,
    invitedMembers: 122,
    suspendedMembers: 20,
    admins: 10,
  });

  const [licenseData] = useState({
    active: 15,
    invited: 7,
    suspended: 8,
    total: 50,
    vacant: 20,
  });

  const [storageData] = useState({
    used: 150,
    total: 1000,
    unit: "GB",
  });

  const [members, setMembers] = useState([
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
        <h1 className="text-3xl  text-gray-900 mb-2">Algoocean Technologies</h1>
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
