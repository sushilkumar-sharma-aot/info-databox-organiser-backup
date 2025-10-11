import Link from "next/link";
import React from "react";
import { UserContext } from "@/types";

interface TopBarProps {
  onStartFlow: (
    flowType: string,
    startStep: string,
    memberData?: UserContext
  ) => void;
}

function TopBar({ onStartFlow }: TopBarProps) {
  return (
    <div>
      <div className="mb-8 ">
        <h1 className="text-3xl  text-gray-900 mb-2">Algoocean Technologies</h1>
      </div>

      <div className="flex md:flex-row flex-col items-center border-t border-gray-300 justify-between h-20">
        <div className="text-lg">Members</div>
        <div className="flex">
          <button
            onClick={() => onStartFlow("newMember", "invite-new-member", {} as UserContext)}
            className="bg-primary cursor-pointer text-white  rounded px-4 py-2"
          >
            Invite new member
          </button>
          <Link href={"/setting"}>
            <button className="border-1 border-gray-300 cursor-pointer rounded px-4 py-2 mx-4">
              settings
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default TopBar;
