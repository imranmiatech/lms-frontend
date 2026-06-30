import { useState } from "react";
import { CloudDownload, Loader2 } from "lucide-react";
import Pagination from "./Pagination";
import { useGetStudentPaymentsQuery, useLazyGetStudentPaymentsQuery } from "@/redux/features/studentDashboard/payments/paymentsApi";
import { generateInvoice } from "@/utils/generateInvoice";
import { useAppSelector } from "@/redux/hooks/redux-hook";

export default function PaymentHistoryTable() {
  const currentUser = useAppSelector((state) => state.auth.user);
  const [currentPage, setCurrentPage] = useState(1);
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [typeFilter, setTypeFilter] = useState("ALL");
  const itemsPerPage = 10;

  const { data, isLoading, isError } = useGetStudentPaymentsQuery({
    page: currentPage,
    limit: itemsPerPage,
    status: statusFilter,
    type: typeFilter,
  });

  const [triggerGetPayments, { isFetching: isDownloading }] = useLazyGetStudentPaymentsQuery();

  const handleDownloadAll = async () => {
    try {
      const response = await triggerGetPayments({
        page: 1,
        limit: 1000,
        status: statusFilter,
        type: typeFilter,
      }).unwrap();

      const transactions = response.data;
      if (!transactions || transactions.length === 0) return;

      const headers = ["Invoice", "Transaction ID", "Course", "Teacher", "Amount", "Type", "Date", "Status", "Payment Provider"];
      const csvRows = [headers.join(",")];

      transactions.forEach((tx) => {
        const row = [
          `"${tx.invoice}"`,
          `"${tx.transactionId}"`,
          `"${tx.course.title.replace(/"/g, '""')}"`,
          `"${tx.teacher.name}"`,
          tx.amount,
          `"${tx.type.toUpperCase()}"`,
          `"${new Date(tx.date).toLocaleDateString()}"`,
          `"${tx.status.toUpperCase()}"`,
          `"${tx.paymentMethod.provider}"`
        ];
        csvRows.push(row.join(","));
      });

      const blob = new Blob([csvRows.join("\n")], { type: "text/csv" });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `transactions_${new Date().getTime()}.csv`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    } catch (err) {
      console.error("Failed to download CSV", err);
    }
  };

  const handleDownloadSingle = (tx: any) => {
    generateInvoice(tx, currentUser?.name);
  };

  const currentTableData = data?.data ?? [];
  const meta = data?.meta;
  const totalPages = meta?.totalPages ?? 1;

  return (
    <>
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm w-full overflow-hidden">
        {/* Table Header Section */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 sm:p-6 border-b border-gray-100 gap-4">
          <h2 className="text-[16px] sm:text-[18px] font-semibold text-[#374151]">
            Payment History
          </h2>
          
          <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
            {/* Filters */}
            <select
              value={typeFilter}
              onChange={(e) => {
                setTypeFilter(e.target.value);
                setCurrentPage(1);
              }}
              className="px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-[13px] text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/20"
            >
              <option value="ALL">All Types</option>
              <option value="GROUP">Group Class</option>
              <option value="PRIVATE">Private Lesson</option>
            </select>

            <select
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value);
                setCurrentPage(1);
              }}
              className="px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-[13px] text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/20"
            >
              <option value="ALL">All Status</option>
              <option value="PAID">Paid</option>
              <option value="PENDING">Pending</option>
              <option value="FAILED">Failed</option>
              <option value="CANCELLED">Cancelled</option>
            </select>

            <button 
              onClick={handleDownloadAll}
              disabled={isDownloading || isLoading}
              className="px-3 py-2 sm:px-4 flex items-center gap-2 border border-gray-300 rounded-lg text-[13px] sm:text-[14px] text-[#374151] font-medium hover:bg-gray-50 transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ml-auto sm:ml-0"
            >
              {isDownloading ? <Loader2 size={16} className="animate-spin" /> : <CloudDownload size={16} />}
              Download All
            </button>
          </div>
        </div>

        {/* Table Content (Scrollable on mobile) */}
        <div className="w-full overflow-x-auto">
          <div className="min-w-[1100px]">
            {/* Table Headers */}
            <div className="grid grid-cols-8 gap-4 px-6 py-4 bg-[#F9FAFB] border-b border-gray-100">
              <div className="text-[12px] font-semibold text-gray-500 uppercase tracking-wider">
                Invoice
              </div>
              <div className="text-[12px] font-semibold text-gray-500 uppercase tracking-wider">
                Payment Method
              </div>
              <div className="text-[12px] font-semibold text-gray-500 uppercase tracking-wider">
                Teacher
              </div>
              <div className="text-[12px] font-semibold text-gray-500 uppercase tracking-wider">
                Type
              </div>
              <div className="text-[12px] font-semibold text-gray-500 uppercase tracking-wider">
                Amount
              </div>
              <div className="text-[12px] font-semibold text-gray-500 uppercase tracking-wider">
                Date
              </div>
              <div className="text-[12px] font-semibold text-gray-500 uppercase tracking-wider text-center">
                Status
              </div>
              <div className="text-[12px] font-semibold text-gray-500 uppercase tracking-wider text-right">
                Action
              </div>
            </div>

            {/* Table Rows */}
            <div className="flex flex-col">
              {isLoading ? (
                <div className="flex items-center justify-center py-16">
                  <Loader2 className="w-8 h-8 text-gray-400 animate-spin" />
                </div>
              ) : isError ? (
                <div className="py-16 text-center text-red-500 text-sm">
                  Failed to load payment history.
                </div>
              ) : currentTableData.length === 0 ? (
                <div className="py-16 text-center text-gray-400 text-sm italic">
                  No payment history found.
                </div>
              ) : (
                currentTableData.map((row, index) => (
                  <div
                    key={row.transactionId || index}
                    className="grid grid-cols-8 gap-4 px-6 py-4 items-center border-b border-gray-100 hover:bg-gray-50 transition-colors bg-white"
                  >
                    <div className="text-[14px] font-semibold text-[#111827]">
                      {row.invoice}
                    </div>

                    <div className="flex items-center gap-2">
                      <div className="w-auto px-2 h-5 bg-[#E2E8F0] rounded flex items-center justify-center text-[10px] font-bold text-[#1E3A8A] uppercase">
                        {row.paymentMethod?.provider || "N/A"}
                      </div>
                      <span className="text-[14px] text-[#4B5563] tracking-wider">
                        {row.paymentMethod?.last4 ? `**** ${row.paymentMethod.last4}` : ""}
                      </span>
                    </div>

                    <div>
                      <span className="text-[14px] font-medium text-[#0E3128] underline decoration-[#0E3128] underline-offset-2 cursor-pointer hover:opacity-80">
                        {row.teacher?.name || "N/A"}
                      </span>
                    </div>

                    <div className="text-[13px] font-medium text-gray-700 capitalize">
                      {row.type}
                    </div>

                    <div className="text-[14px] font-bold text-[#374151]">
                      €{row.amount?.toFixed(2) || "0.00"}
                    </div>

                    <div className="text-[13px] text-gray-600">
                      {new Date(row.date).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" })}
                    </div>

                    <div className="flex justify-center">
                      <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wide
                        ${row.status === "paid" ? "bg-emerald-50 text-emerald-600 border border-emerald-100" :
                          row.status === "pending" ? "bg-amber-50 text-amber-600 border border-amber-100" :
                          row.status === "failed" ? "bg-red-50 text-red-600 border border-red-100" :
                          "bg-gray-100 text-gray-600 border border-gray-200"
                        }
                      `}>
                        {row.status}
                      </span>
                    </div>

                    <div className="flex items-center justify-end">
                      <button 
                        onClick={() => handleDownloadSingle(row)}
                        className="text-[#F97316] hover:bg-[#FFF7ED] p-2 rounded-lg transition-colors cursor-pointer"
                        title="Download Invoice"
                      >
                        <CloudDownload size={20} strokeWidth={2} />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Pagination Footer */}
      {!isLoading && !isError && meta && meta.totalPages > 1 && (
        <div className="mt-4">
          <Pagination 
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
            totalItems={meta.total}
            itemsPerPage={meta.limit}
          />
        </div>
      )}
    </>
  );
}
