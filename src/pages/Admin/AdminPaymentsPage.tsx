import PaymentHistoryTable from "@/components/AdminDashboard/AdminPayement/PaymentHistoryTable";
import PaymentStats from "@/components/AdminDashboard/AdminPayement/PaymentStats";

export default function AdminPaymentsPage() {
  return (
    <div className="w-full flex flex-col pb-10">
      {/* Header */}
      <div className="mb-6 sm:mb-8">
        <h1 className="text-[24px] sm:text-[28px] font-semibold text-[#111827] mb-1 sm:mb-2">
          Payments & Billing
        </h1>
        <p className="text-[14px] sm:text-[15px] text-[#6B7280]">
          View and manage your upcoming lessons
        </p>
      </div>

      {/* Stats Section */}
      <PaymentStats />

      {/* Table Section */}
      <PaymentHistoryTable />
    </div>
  );
}
