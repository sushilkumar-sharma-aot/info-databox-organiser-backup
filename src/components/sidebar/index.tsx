"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { useState } from "react";

import addCircle from "../../../public/images/icons/add-circle.svg";
import folderAccept from "../../../public/images/icons/folder-accept.svg";
import logo from "../../../public/images/logos/InfoDataBox-logo.svg";
import MoreHorizontal from "../../../public/images/icons/more-horizontal.svg";
import menuItems from "./data.json";
import { MenuItem } from "@/types/index";

import StorageBar from "../storage";

/* ------------------ SUBFUNCTIONS ------------------ */
function SidebarMenu({
  pathname,
  setIsOpen,
  items = menuItems,
}: {
  pathname: string;
  setIsOpen: (open: boolean) => void;
  items?: MenuItem[];
}) {
  const [expandedItems, setExpandedItems] = useState<{
    [key: string]: boolean;
  }>({});

  const handleExpand = (href: string) => {
    setExpandedItems((prev) => ({
      ...prev,
      [href]: !prev[href],
    }));
  };

  return (
    <nav className="">
      {items.map((item) => {
        const hasChildren = item.children && item.children.length > 0;
        const isExpanded = expandedItems[item.href] || false;

        return (
          <div key={item.href}>
            <Link href={item.href} onClick={() => setIsOpen(false)}>
              <div
                className={`flex items-center justify-between gap-2 p-2 h-9 mb-1 rounded text-sm hover:bg-[#DCDCDC] cursor-pointer transition-colors ${
                  pathname === item.href ? "bg-[#DCDCDC]" : ""
                }`}
              >
                <span className="flex items-center gap-2">
                  <Image
                    src={item.icon}
                    alt={item.name}
                    width={18}
                    height={18}
                  />
                  {item.name}
                </span>

                {hasChildren && (
                  <button
                    onClick={() => handleExpand(item.href)}
                    className="p-1 transform transition-transform duration-200"
                  >
                    <svg
                      className={`w-3 h-3 fill-none stroke-current text-gray-700 ${
                        isExpanded ? "rotate-180" : "rotate-0"
                      }`}
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </button>
                )}
              </div>
            </Link>

            {/* Render children only when expanded */}
            {hasChildren && isExpanded && (
              <div className="ml-6">
                <SidebarMenu
                  pathname={pathname}
                  setIsOpen={setIsOpen}
                  items={item.children}
                />
              </div>
            )}
          </div>
        );
      })}
    </nav>
  );
}

function Logo() {
  return (
    <Image
      src={logo}
      alt="InfoDataBox Logo"
      width={150}
      height={100} // ratio ke hisaab se
      className="m-2 mb-4"
    />
  );
}

function QuickAccess() {
  return (
    <div className="p-4 pb-2">
      <h5 className="text-base mb-2">Quick access</h5>
      <div className="flex items-center justify-between">
        <div className="flex items/-center space-x-2">
          <Image src={folderAccept} alt="folder" width={18} height={18} />
          <span className="text-xs text-gray-700">Monthly report Q...</span>
        </div>
        <button className="p-1 hover:bg-gray-100 rounded transition-colors">
          <Image
            src={MoreHorizontal}
            alt="more options"
            width={18}
            height={18}
          />
        </button>
      </div>
    </div>
  );
}

/* ------------------ MAIN COMPONENT ------------------ */
export default function Sidebar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState<boolean>(false);

  return (
    <>
      {/* Hamburger for mobile */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="lg:hidden p-2 m-2 fixed top-2 left-2 z-50 bg-white rounded shadow-md"
      >
        <div className="w-6 h-[2px] bg-black mb-1"></div>
        <div className="w-6 h-[2px] bg-black mb-1"></div>
        <div className="w-6 h-[2px] bg-black"></div>
      </button>

      {/* Dark overlay for mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div className="h-screen">
        <div
          className={`fixed lg:static top-0 left-0 z-50 w-[208px] h-screen bg-white border-r border-[#EEEEEE] p-2 flex flex-col
          ${isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}
        >
          {Logo()}
          {SidebarMenu({ pathname, setIsOpen })}
        </div>
      </div>
    </>
  );
}
