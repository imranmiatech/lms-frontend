import SectionTitleDashboard from "@/common/SectionTitleDashboard";
import PayoutManagementTable from "@/components/AdminDashboard/Payout/PayoutManagementTable";

const PayoutsPages = () => {
  return (
    <div className="space-y-6">
      <SectionTitleDashboard
        title="Payout Management"
        description="Manage teacher payouts and payment processing."
      />
      <PayoutManagementTable />
    </div>
  );
};

export default PayoutsPages;
