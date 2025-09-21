"use client";
import Image from "next/image";
import UserAvatar from "@/components/UserAvatar";
import { AdminTab } from "@/types";

interface SidebarProps {
  activeTab: AdminTab;
  setActiveTab: (tab: AdminTab) => void;
}

export function Sidebar({ activeTab, setActiveTab }: SidebarProps) {
  return (
    <aside className="bg-gradient-to-b from-[var(--brand)] to-white border-b lg:border-r border-gray-200 flex flex-col lg:w-56">
      <div className="flex flex-col items-start w-full p-4 space-y-6">
        <div>
          <Image src="/alma.png" alt="Alma Logo" width={120} height={40} />
        </div>
        <nav className="flex flex-col items-start space-y-2 w-full">
          <button
            type="button"
            onClick={() => setActiveTab(AdminTab.PROSPECTS)}
            className={`block rounded-md px-3 py-2 cursor-pointer transition-colors ${
              activeTab === AdminTab.PROSPECTS
                ? "font-semibold text-gray-900"
                : "text-gray-700"
            }`}
            aria-current={activeTab === AdminTab.PROSPECTS ? "page" : undefined}
          >
            Leads
          </button>
          <button
            type="button"
            onClick={() => setActiveTab(AdminTab.SETTINGS)}
            className={`block rounded-md px-3 py-2 cursor-pointer transition-colors ${
              activeTab === AdminTab.SETTINGS
                ? "font-semibold text-gray-900"
                : "text-gray-700"
            }`}
            aria-current={activeTab === AdminTab.SETTINGS ? "page" : undefined}
          >
            Settings
          </button>
        </nav>
      </div>
      <div className="flex items-center space-x-4 p-4 border-t border-gray-200 lg:border-t-0 lg:mt-auto">
        <UserAvatar name="Admin" />
        <p className="text-sm font-semibold text-gray-800">Admin</p>
      </div>
    </aside>
  );
}
