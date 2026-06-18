import React, { useState } from "react";
import { initialPayouts, PayoutItem } from "@/data/payoutsData";

const PayoutManagementTable: React.FC = () => {
  // Pagination states (page size of 7 matches screenshot height)
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 7;

  // Load payouts list from state
  const [payouts] = useState<PayoutItem[]>(initialPayouts);

  // Pagination calculations
  const totalItems = payouts.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage) || 1;
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedPayouts = payouts.slice(startIndex, startIndex + itemsPerPage);

  const displayStart = totalItems === 0 ? 0 : startIndex + 1;
  const displayEnd = Math.min(startIndex + itemsPerPage, totalItems);

  return (
    <div className="w-full space-y-6">
      
      {/* Header Panel */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 font-sans tracking-tight">
          Payout Management
        </h1>
        <p className="text-sm text-gray-500 font-sans mt-0.5">
          Manage teacher payouts and payment processing.
        </p>
      </div>

      {/* Table Container Card */}
      <div className="bg-white border border-gray-100 rounded-xl shadow-[0px_1px_3px_0px_rgba(16,24,40,0.05)] overflow-hidden">
        <div className="overflow-x-auto student-table-scroll">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="bg-[#EAEAEA] border-b border-gray-100">
                <th className="px-6 py-4 text-sm font-semibold text-gray-700 font-sans whitespace-nowrap">
                  Teacher
                </th>
                <th className="px-6 py-4 text-sm font-semibold text-gray-700 font-sans whitespace-nowrap text-right">
                  Amount
                </th>
                <th className="px-6 py-4 text-sm font-semibold text-gray-700 font-sans whitespace-nowrap">
                  Method
                </th>
                <th className="px-6 py-4 text-sm font-semibold text-gray-700 font-sans whitespace-nowrap">
                  Date
                </th>
                <th className="px-6 py-4 text-sm font-semibold text-gray-700 font-sans whitespace-nowrap text-center">
                  Status
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {paginatedPayouts.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-gray-500 font-sans">
                    No payouts found.
                  </td>
                </tr>
              ) : (
                paginatedPayouts.map((item) => (
                  <tr
                    key={item.id}
                    className="hover:bg-gray-50/50 transition-colors duration-150"
                  >
                    {/* Teacher Details */}
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex flex-col">
                        <span className="font-semibold text-gray-900 text-[14px] font-sans leading-tight">
                          {item.teacherName}
                        </span>
                        <span className="text-xs text-gray-500 font-sans mt-0.5">
                          {item.teacherEmail}
                        </span>
                      </div>
                    </td>

                    {/* Amount */}
                    <td className="px-6 py-4 text-sm text-gray-900 font-semibold font-sans text-right">
                      ${item.amount.toLocaleString()}
                    </td>

                    {/* Method */}
                    <td className="px-6 py-4 text-sm text-gray-600 font-sans">
                      {item.method}
                    </td>

                    {/* Date */}
                    <td className="px-6 py-4 text-sm text-gray-900 font-sans">
                      {item.date}
                    </td>

                    {/* Status Badge */}
                    <td className="px-6 py-4 text-center whitespace-nowrap">
                      <span
                        className="inline-flex items-center px-3 py-1 text-xs font-semibold rounded-full font-sans text-[#10B981] bg-[#ECFDF5] border border-[#D1FADF]"
                      >
                        {item.status}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pagination Footer */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-4 bg-white border border-gray-100 rounded-xl p-4 shadow-[0px_1px_3px_0px_rgba(16,24,40,0.05)]">
        
        <span className="text-sm text-gray-500 font-sans">
          Showing {displayStart} to {displayEnd} of {totalItems} payouts
        </span>

        <div className="flex items-center gap-2">
          
          {/* Previous Page Button */}
          <button
            onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
            disabled={currentPage === 1}
            className="border border-[#D0D5DD] px-3.5 py-1.5 rounded-lg text-sm font-semibold text-gray-700 bg-white hover:bg-gray-50 transition-colors cursor-pointer select-none disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Previous
          </button>

          {/* Number Buttons */}
          {Array.from({ length: totalPages }).map((_, idx) => {
            const pageNum = idx + 1;
            return (
              <button
                key={pageNum}
                onClick={() => setCurrentPage(pageNum)}
                className={`w-9 h-9 rounded-lg text-sm font-semibold flex items-center justify-center transition-all cursor-pointer ${
                  currentPage === pageNum
                    ? "bg-[#052318] text-white"
                    : "border border-[#D0D5DD] text-gray-700 bg-white hover:bg-gray-50"
                }`}
              >
                {pageNum}
              </button>
            );
          })}

          {/* Next Page Button */}
          <button
            onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
            disabled={currentPage === totalPages}
            className="border border-[#D0D5DD] px-3.5 py-1.5 rounded-lg text-sm font-semibold text-gray-700 bg-white hover:bg-gray-50 transition-colors cursor-pointer select-none disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Next
          </button>

        </div>

      </div>

    </div>
  );
};

export default PayoutManagementTable;