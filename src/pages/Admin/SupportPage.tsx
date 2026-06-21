import SectionTitleDashboard from "@/common/SectionTitleDashboard";
import SupportTable from "@/components/AdminDashboard/Support/SupportTable";

const SupportPage = () => {
  return (
    <div className="space-y-6">
      <SectionTitleDashboard
        title="Support Tickets"
        description="Manage customer support requests."
      />
      <SupportTable />
    </div>
  );
};

export default SupportPage;
