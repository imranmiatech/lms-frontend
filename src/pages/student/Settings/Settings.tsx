import React from "react";
import ProfileInformation from "./components/ProfileInformation";
import Security from "./components/Security";
import DangerZone from "./components/DangerZone";
import NotificationPreferences from "./components/NotificationPreferences";

export default function SettingsPage() {
  return (
    <div className="w-full flex flex-col pb-10">
      {/* Header */}
      <div className="mb-6 sm:mb-8">
        <h1 className="text-[24px] sm:text-[28px] font-semibold text-[#111827] mb-1 sm:mb-2">
          Settings
        </h1>
        <p className="text-[14px] sm:text-[15px] text-[#6B7280]">
          Manage your account preferences
        </p>
      </div>

      {/* Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
        {/* Left Column */}
        <div className="flex flex-col gap-6">
          <ProfileInformation />
          <Security />
          <DangerZone />
        </div>

        {/* Right Column */}
        <div className="flex flex-col gap-6">
          <NotificationPreferences />
        </div>
      </div>
    </div>
  );
}
