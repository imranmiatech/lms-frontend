import React, { useState } from "react";
import AdminPersonalInformation from "./AdminPersonalInformation";
import SecuritySettings from "./SecuritySettings";
import BillingInformation from "./BillingInformation";
// import PlatformSettings from "./PlatformSettings";
// import PrivacyPolicy from "./PrivacyPolicy";
import NotificationSettings from "./NotificationSettings";

type TabType =
  | "profile"
  | "security"
  | "billing"
  // | "platform"
  // | "privacy"
  | "notification";

const SettingsTab: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabType>("profile");

  const tabs: { id: TabType; label: string }[] = [
    { id: "profile", label: "Profile Info" },
    { id: "security", label: "Security" },
    { id: "billing", label: "Billing" },
    // { id: "platform", label: "Platform" },
    // { id: "privacy", label: "Privacy" },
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
      // case "platform":
      //   return <PlatformSettings />;
      // case "privacy":
      //   return <PrivacyPolicy />;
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
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;

            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`relative w-full py-4 lg:py-5 px-4 text-center text-sm font-semibold cursor-pointer border-b-2 hover:bg-gray-100 transition-all duration-200 ${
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
      <div className="bg-white border border-gray-100 rounded-2xl p-4 sm:p-6 shadow-sm">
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
//     { id: "platform", label: "Platform" },
//     { id: "privacy", label: "Privacy" },
//     { id: "notification", label: "Notification" },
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
//       {/* Tabs Navigation */}
//       <div className="bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden">
//         <div className="grid grid-cols-6">
//           {tabs.map((tab) => {
//             const isActive = activeTab === tab.id;

//             return (
//               <button
//                 key={tab.id}
//                 onClick={() => setActiveTab(tab.id)}
//                 className={`relative py-5 cursor-pointer text-sm font-semibold border-b-2 transition-all duration-200 ${
//                   isActive
//                     ? "text-[#E27E36] border-[#E27E36]"
//                     : "text-[#667085] border-transparent"
//                 }`}
//               >
//                 {tab.label}
//               </button>
//             );
//           })}
//         </div>
//       </div>

//       {/* Content Area */}
//       <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm">
//         {renderActiveComponent()}
//       </div>
//     </div>
//   );
// };

// export default SettingsTab;
