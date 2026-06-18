import SectionTitleDashboard from "@/common/SectionTitleDashboard";
import SupportTable from "@/components/AdminDashboard/Support/SupportTable";

const SupportPage = () => {
  return (
    <div className="space-y-6">
      <SectionTitleDashboard
        title="Group Classes"
        description="Manage group learning sessions and classes."
      />
      <SupportTable />
    </div>
  );
};

export default SupportPage;
