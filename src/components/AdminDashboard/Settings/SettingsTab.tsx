import React, { useState } from "react";
import AdminPersonalInformation from "./AdminPersonalInformation";
import SecuritySettings from "./SecuritySettings";
import BillingInformation from "./BillingInformation";
import PlatformSettings from "./PlatformSettings";
import PrivacyPolicy from "./PrivacyPolicy";
import NotificationSettings from "./NotificationSettings";

type TabType = "profile" | "security" | "billing" | "platform" | "privacy" | "notification";

const SettingsTab: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabType>("profile");

  const tabs = [
    { id: "profile", label: "Profile Info" },
    { id: "security", label: "Security" },
    { id: "billing", label: "Billing" },
    { id: "platform", label: "Platform Settings" },
    { id: "privacy", label: "Privacy" },
    { id: "notification", label: "Notification" },
  ] as const;

  const renderActiveComponent = () => {
    switch (activeTab) {
      case "profile":
        return <AdminPersonalInformation />;
      case "security":
        return <SecuritySettings />;
      case "billing":
        return <BillingInformation />;
      case "platform":
        return <PlatformSettings />;
      case "privacy":
        return <PrivacyPolicy />;
      case "notification":
        return <NotificationSettings />;
      default:
        return <AdminPersonalInformation />;
    }
  };

  return (
    <div className="space-y-8">
      {/* Tabs Header Navigation */}
      <div className="border-b border-gray-100 overflow-x-auto scrollbar-none">
        <div className="flex gap-8 min-w-max pb-0.5 px-1">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`pb-4 text-[14.5px] font-sans font-medium transition-all relative select-none cursor-pointer outline-none ${
                  isActive
                    ? "text-[#101828] font-bold"
                    : "text-gray-400 hover:text-gray-600"
                }`}
              >
                {tab.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-[#E27E36] rounded-t-full" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Tab Panel Content */}
      <div className="animate-in fade-in-50 duration-200">
        {renderActiveComponent()}
      </div>
    </div>
  );
};

export default SettingsTab;