import SectionTitleDashboard from "@/common/SectionTitleDashboard";
import AdminPaymentHistoryTable from "@/components/AdminDashboard/AdminPayement/AdminPaymentHistoryTable";
import AdminPaymentStats from "@/components/AdminDashboard/AdminPayement/AdminPaymentStats";

export default function AdminPaymentsPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <SectionTitleDashboard
        title="Admin Payments & Billing"
        description="View and manage your upcoming lessons"
      />
      {/* Stats Section */}
      <AdminPaymentStats />

      {/* Table Section */}
      <AdminPaymentHistoryTable />
    </div>
  );
}
