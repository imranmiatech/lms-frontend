import React, { useState } from "react";
import AdminPersonalInformation from "./AdminPersonalInformation";
import SecuritySettings from "./SecuritySettings";
import BillingInformation from "./BillingInformation";
import PlatformSettings from "./PlatformSettings";
import PrivacyPolicy from "./PrivacyPolicy";
import NotificationSettings from "./NotificationSettings";

type TabType =
  | "profile"
  | "security"
  | "billing"
  | "platform"
  | "privacy"
  | "notification";

const SettingsTab: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabType>("profile");

  const tabs: { id: TabType; label: string }[] = [
    { id: "profile", label: "Profile Info" },
    { id: "security", label: "Security" },
    { id: "billing", label: "Billing" },
    { id: "platform", label: "Platform" },
    { id: "privacy", label: "Privacy" },
    { id: "notification", label: "Notification" },
  ];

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
    <div className="space-y-6">
      {/* Tabs Navigation */}
      <div className="bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden">
        <div className="grid grid-cols-6">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;

            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`relative py-5 cursor-pointer text-sm font-semibold border-b-2 transition-all duration-200 ${
                  isActive
                    ? "text-[#E27E36] border-[#E27E36]"
                    : "text-[#667085] border-transparent"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Content Area */}
      <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm">
        {renderActiveComponent()}
      </div>
    </div>
  );
};

export default SettingsTab;

// import React, { useState } from "react";
// import AdminPersonalInformation from "./AdminPersonalInformation";
// import SecuritySettings from "./SecuritySettings";
// import BillingInformation from "./BillingInformation";
// import PlatformSettings from "./PlatformSettings";
// import PrivacyPolicy from "./PrivacyPolicy";
// import NotificationSettings from "./NotificationSettings";

// type TabType =
//   | "profile"
//   | "security"
//   | "billing"
//   | "platform"
//   | "privacy"
//   | "notification";

// const SettingsTab: React.FC = () => {
//   const [activeTab, setActiveTab] = useState<TabType>("profile");

//   const tabs: { id: TabType; label: string }[] = [
//     { id: "profile", label: "Profile Info" },
//     { id: "security", label: "Security" },
//     { id: "billing", label: "Billing" },
//     { id: "platform", label: "Platform Settings" },
//     { id: "privacy", label: "Privacy Policy" },
//     { id: "notification", label: "Notifications" },
//   ];

//   const renderActiveComponent = () => {
//     switch (activeTab) {
//       case "profile":
//         return <AdminPersonalInformation />;
//       case "security":
//         return <SecuritySettings />;
//       case "billing":
//         return <BillingInformation />;
//       case "platform":
//         return <PlatformSettings />;
//       case "privacy":
//         return <PrivacyPolicy />;
//       case "notification":
//         return <NotificationSettings />;
//       default:
//         return <AdminPersonalInformation />;
//     }
//   };

//   return (
//     <div className="space-y-6">
//       {/* Settings Navigation */}
//       <div className="bg-white border border-gray-100 rounded-2xl p-2 shadow-[0px_1px_3px_0px_rgba(16,24,40,0.08)] overflow-x-auto">
//         <div className="flex items-center gap-2 min-w-max">
//           {tabs.map((tab) => {
//             const isActive = activeTab === tab.id;

//             return (
//               <button
//                 key={tab.id}
//                 onClick={() => setActiveTab(tab.id)}
//                 className={`relative px-5 py-3 rounded-xl text-sm font-semibold transition-all duration-300 whitespace-nowrap cursor-pointer
//                   ${
//                     isActive
//                       ? "bg-[#FFF4EC] text-[#E27E36] border border-[#F7D6BE] shadow-sm"
//                       : "text-[#667085] hover:bg-[#F9FAFB] hover:text-[#101828]"
//                   }`}
//               >
//                 {tab.label}

//                 {isActive && (
//                   <span className="absolute inset-x-0 -bottom-[9px] mx-auto w-8 h-1 bg-[#E27E36] rounded-full" />
//                 )}
//               </button>
//             );
//           })}
//         </div>
//       </div>

//       {/* Content Area */}
//       <div className="animate-in fade-in duration-300">
//         {renderActiveComponent()}
//       </div>
//     </div>
//   );
// };

// export default SettingsTab;

// import React, { useState } from "react";
// import AdminPersonalInformation from "./AdminPersonalInformation";
// import SecuritySettings from "./SecuritySettings";
// import BillingInformation from "./BillingInformation";
// import PlatformSettings from "./PlatformSettings";
// import PrivacyPolicy from "./PrivacyPolicy";
// import NotificationSettings from "./NotificationSettings";

// type TabType = "profile" | "security" | "billing" | "platform" | "privacy" | "notification";

// const SettingsTab: React.FC = () => {
//   const [activeTab, setActiveTab] = useState<TabType>("profile");

//   const tabs = [
//     { id: "profile", label: "Profile Info" },
//     { id: "security", label: "Security" },
//     { id: "billing", label: "Billing" },
//     { id: "platform", label: "Platform Settings" },
//     { id: "privacy", label: "Privacy" },
//     { id: "notification", label: "Notification" },
//   ] as const;

//   const renderActiveComponent = () => {
//     switch (activeTab) {
//       case "profile":
//         return <AdminPersonalInformation />;
//       case "security":
//         return <SecuritySettings />;
//       case "billing":
//         return <BillingInformation />;
//       case "platform":
//         return <PlatformSettings />;
//       case "privacy":
//         return <PrivacyPolicy />;
//       case "notification":
//         return <NotificationSettings />;
//       default:
//         return <AdminPersonalInformation />;
//     }
//   };

//   return (
//     <div className="space-y-8">
//       {/* Tabs Header Navigation */}
//       <div className="border-b border-gray-100 overflow-x-auto scrollbar-none">
//         <div className="flex gap-8 min-w-max pb-0.5 px-1">
//           {tabs.map((tab) => {
//             const isActive = activeTab === tab.id;
//             return (
//               <button
//                 key={tab.id}
//                 onClick={() => setActiveTab(tab.id)}
//                 className={`pb-4 text-[14.5px] font-sans font-medium transition-all relative select-none cursor-pointer outline-none ${
//                   isActive
//                     ? "text-[#101828] font-bold"
//                     : "text-gray-400 hover:text-gray-600"
//                 }`}
//               >
//                 {tab.label}
//                 {isActive && (
//                   <span className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-[#E27E36] rounded-t-full" />
//                 )}
//               </button>
//             );
//           })}
//         </div>
//       </div>

//       {/* Tab Panel Content */}
//       <div className="animate-in fade-in-50 duration-200">
//         {renderActiveComponent()}
//       </div>
//     </div>
//   );
// };

// export default SettingsTab;
