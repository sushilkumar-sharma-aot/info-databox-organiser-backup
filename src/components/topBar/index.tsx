import Link from "next/link";
import React from "react";
import { UserContext } from "@/types";

function TopBar({ title, path }: { title: string; path: string }) {
  return (
    <div>
      <div className="mb-8 ">
        <h1 className="text-3xl  text-gray-900 mb-2">{title}</h1>
      </div>

      <div className="flex items-center border-t border-gray-300 justify-between h-20">
        <div className="text-lg">{path}</div>
      </div>
    </div>
  );
}

export default TopBar;
