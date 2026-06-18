import SettingsTab from "./SettingsTab";
import SectionTitleDashboard from "@/common/SectionTitleDashboard";

const Settings = () => {
  return (
    <div>
      <SectionTitleDashboard
        title="Settings"
        description="Manage and configure essential platform settings."
      />
      <div className="mt-8">
        <SettingsTab />
      </div>
    </div>
  );
};

export default Settings;
