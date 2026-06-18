import SectionTitleDashboard from "@/common/SectionTitleDashboard";
import PaymentHistoryTable from "@/components/AdminDashboard/AdminPayement/PaymentHistoryTable";
import PaymentStats from "@/components/AdminDashboard/AdminPayement/PaymentStats";

export default function AdminPaymentsPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <SectionTitleDashboard
        title="Payments & Billing"
        description="View and manage your upcoming lessons"
      />
      {/* Stats Section */}
      <PaymentStats />

      {/* Table Section */}
      <PaymentHistoryTable />
    </div>
  );
}
