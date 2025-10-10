// app/dashboard/page.tsx
"use client";

import React, { useState } from "react";
import result from "./data.json";

const Loader = dynamic(() => import("@/components/loader"));

import dynamic from "next/dynamic";
import Image from "next/image";
import { InviteNewMemberModal } from "@/components/modals/invite-new-member-modal";
import Link from "next/link";
const MemberList = dynamic(() => import("./list"), {
  loading: () => <Loader />,
});

// Icons as React components (since you'll get them from Figma)
console.log(result);
let resultData;

export default function MemberPage({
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
