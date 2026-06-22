import React, { useState, useEffect, useRef } from "react";
import { Search, ChevronDown, RefreshCw, AlertCircle } from "lucide-react";
import { useGetPaymentOverviewQuery } from "@/redux/features/admin/adminPayment/adminPaymentApi";

const AdminPaymentHistoryTable: React.FC = () => {
  // Search & Filter states
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 10;

  // Dropdown states
  const [isTypeOpen, setIsTypeOpen] = useState(false);
  const [isStatusOpen, setIsStatusOpen] = useState(false);

  // Refs for tracking dropdown elements
  const typeFilterRef = useRef<HTMLDivElement>(null);
  const statusFilterRef = useRef<HTMLDivElement>(null);

  // Debounce search query
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(searchQuery);
      setCurrentPage(1); // Reset to page 1 on search
    }, 400);

    return () => clearTimeout(handler);
  }, [searchQuery]);

  // Click outside to close dropdowns
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        typeFilterRef.current &&
        !typeFilterRef.current.contains(event.target as Node)
      ) {
        setIsTypeOpen(false);
      }
      if (
        statusFilterRef.current &&
        !statusFilterRef.current.contains(event.target as Node)
      ) {
        setIsStatusOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Fetch data dynamically via RTK query
  const { data, isLoading, isFetching, error, refetch } =
    useGetPaymentOverviewQuery({
      page: currentPage,
      limit: itemsPerPage,
      search: debouncedSearch || undefined,
      type: typeFilter !== "all" ? typeFilter : undefined,
      status: statusFilter !== "all" ? statusFilter : undefined,
    });

  const transactions = data?.data?.transactions || [];
  const meta = data?.data?.meta;
  const totalItems = meta?.total || 0;
  const totalPages = meta?.totalPages || 1;
  const showingLabel =
    meta?.showingLabel ||
    `Showing ${meta?.from || 0} to ${meta?.to || 0} of ${totalItems} users`;

  const handleResetFilters = () => {
    setSearchQuery("");
    setTypeFilter("all");
    setStatusFilter("all");
    setCurrentPage(1);
  };

  const isFilterActive =
    searchQuery || typeFilter !== "all" || statusFilter !== "all";

  // Helper styles for Type Badge matching screenshot
  const getTypeBadgeStyles = (type: string) => {
    const normalized = type.toUpperCase();
    if (normalized === "PRIVATE") {
      return "text-[#2563EB] bg-[#EFF6FF] border-[#DBEAFE]";
    }
    return "text-[#EA580C] bg-[#FFF7ED] border-[#FFEDD5]";
  };

  // Helper styles for Status Badge matching screenshot
  const getStatusBadgeStyles = (status: string) => {
    const normalized = status.toUpperCase();
    if (
      normalized === "PAID" ||
      normalized === "SUCCESS" ||
      normalized === "COMPLETED" ||
      normalized === "ACTIVE"
    ) {
      return "text-[#10B981] bg-[#ECFDF5] border-[#D1FADF]";
    }
    if (normalized === "PENDING") {
      return "text-[#EA580C] bg-[#FFF7ED] border-[#FFEDD5]";
    }
    return "text-gray-600 bg-gray-50 border-gray-200";
  };

  // Skeleton rows matching the screenshot structure during loading
  const renderSkeletons = () => (
    <>
      {[...Array(6)].map((_, idx) => (
        <tr key={idx} className="animate-pulse border-b border-gray-100">
          <td className="px-6 py-5">
            <div className="h-4 bg-gray-200 rounded w-24"></div>
          </td>
          <td className="px-6 py-5">
            <div className="h-4 bg-gray-200 rounded w-28 mb-1.5"></div>
            <div className="h-3 bg-gray-100 rounded w-36"></div>
          </td>
          <td className="px-6 py-5">
            <div className="h-4 bg-gray-200 rounded w-28 mb-1.5"></div>
            <div className="h-3 bg-gray-100 rounded w-36"></div>
          </td>
          <td className="px-6 py-5">
            <div className="h-4 bg-gray-200 rounded w-12"></div>
          </td>
          <td className="px-6 py-5">
            <div className="h-6 bg-gray-200 rounded-full w-16"></div>
          </td>
          <td className="px-6 py-5">
            <div className="h-4 bg-gray-200 rounded w-24"></div>
          </td>
          <td className="px-6 py-5">
            <div className="h-6 bg-gray-200 rounded-full w-16"></div>
          </td>
        </tr>
      ))}
    </>
  );

  return (
    <div className="w-full space-y-6 font-sans">
      {/* Search & Filters (Clean placement above the main table card) */}
      <div className="bg-white border border-gray-100 rounded-xl p-4 md:p-6 shadow-[0px_1px_3px_0px_rgba(16,24,40,0.05)]">
        <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
          {/* Search Box */}
          <div className="relative w-full lg:flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-gray-400" />
            <input
              type="text"
              placeholder="Search by Teacher, Student or Code..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#F8F9FA] border border-[#E4E7EC] rounded-lg pl-11 pr-4 py-2.5 text-sm text-[#101828] placeholder-gray-400 focus:outline-none focus:border-[#124E66] transition-colors"
            />
          </div>

          {/* Type & Status Filters */}
          <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
            {/* Type Filter */}
            <div className="relative w-full sm:w-44" ref={typeFilterRef}>
              <button
                onClick={() => setIsTypeOpen(!isTypeOpen)}
                className="w-full bg-[#F8F9FA] border border-[#E4E7EC] rounded-lg px-4 py-2.5 text-sm text-[#344054] font-medium flex items-center justify-between hover:bg-gray-50 transition-colors focus:outline-none cursor-pointer"
              >
                <span className="truncate">
                  {typeFilter === "all"
                    ? "All Types"
                    : typeFilter === "PRIVATE"
                      ? "Private"
                      : "Group"}
                </span>
                <ChevronDown
                  className={`w-4 h-4 text-gray-500 transition-transform duration-200 ${isTypeOpen ? "rotate-180" : ""}`}
                />
              </button>

              {isTypeOpen && (
                <div className="absolute right-0 mt-1.5 w-full bg-white border border-[#E4E7EC] rounded-lg shadow-lg py-1 z-20 animate-in fade-in duration-100">
                  {["all", "PRIVATE", "GROUP"].map((t) => (
                    <button
                      key={t}
                      onClick={() => {
                        setTypeFilter(t);
                        setCurrentPage(1);
                        setIsTypeOpen(false);
                      }}
                      className={`w-full px-4 py-2 text-left text-sm hover:bg-gray-50 transition-colors cursor-pointer ${
                        typeFilter === t
                          ? "text-[#124E66] bg-[#ECFDF5] font-semibold"
                          : "text-gray-700"
                      }`}
                    >
                      {t === "all"
                        ? "All Types"
                        : t === "PRIVATE"
                          ? "Private Session"
                          : "Group Class"}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Status Filter */}
            <div className="relative w-full sm:w-44" ref={statusFilterRef}>
              <button
                onClick={() => setIsStatusOpen(!isStatusOpen)}
                className="w-full bg-[#F8F9FA] border border-[#E4E7EC] rounded-lg px-4 py-2.5 text-sm text-[#344054] font-medium flex items-center justify-between hover:bg-gray-50 transition-colors focus:outline-none cursor-pointer"
              >
                <span className="truncate">
                  {statusFilter === "all"
                    ? "All Statuses"
                    : statusFilter === "PAID"
                      ? "Paid"
                      : "Pending"}
                </span>
                <ChevronDown
                  className={`w-4 h-4 text-gray-500 transition-transform duration-200 ${isStatusOpen ? "rotate-180" : ""}`}
                />
              </button>

              {isStatusOpen && (
                <div className="absolute right-0 mt-1.5 w-full bg-white border border-[#E4E7EC] rounded-lg shadow-lg py-1 z-20 animate-in fade-in duration-100">
                  {["all", "PAID", "PENDING"].map((s) => (
                    <button
                      key={s}
                      onClick={() => {
                        setStatusFilter(s);
                        setCurrentPage(1);
                        setIsStatusOpen(false);
                      }}
                      className={`w-full px-4 py-2 text-left text-sm hover:bg-gray-50 transition-colors cursor-pointer ${
                        statusFilter === s
                          ? "text-[#124E66] bg-[#ECFDF5] font-semibold"
                          : "text-gray-700"
                      }`}
                    >
                      {s === "all"
                        ? "All Statuses"
                        : s === "PAID"
                          ? "Paid"
                          : "Pending"}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Reset Button */}
            {isFilterActive && (
              <button
                onClick={handleResetFilters}
                className="w-full sm:w-auto px-4 py-2.5 text-sm text-rose-600 bg-rose-50 border border-rose-200 rounded-lg hover:bg-rose-100 font-medium transition-colors cursor-pointer"
              >
                Reset
              </button>
            )}

            {/* Refresh Button */}
            <button
              onClick={() => refetch()}
              disabled={isFetching}
              className="p-2.5 bg-gray-50 border border-gray-200 rounded-lg text-gray-500 hover:bg-gray-100 hover:text-gray-700 transition-colors cursor-pointer flex items-center justify-center disabled:opacity-50"
              title="Refresh Data"
            >
              <RefreshCw
                className={`w-4 h-4 ${isFetching ? "animate-spin" : ""}`}
              />
            </button>
          </div>
        </div>
      </div>

      {/* Connection Error Message */}
      {error && (
        <div className="bg-rose-50 border border-rose-200 rounded-xl p-5 flex items-start gap-3 shadow-[0px_1px_3px_0px_rgba(16,24,40,0.05)]">
          <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <h4 className="font-semibold text-rose-900 text-sm">
              Failed to Load Payments
            </h4>
            <p className="text-rose-700 text-xs">
              An error occurred while communicating with the server. Please
              check your connection and try again.
            </p>
          </div>
        </div>
      )}

      {/* Main Table Card (Designed exactly like the screenshot) */}
      {!error && (
        <div className="flex h-full w-full flex-col overflow-x-auto border border-[#E3E3E4] rounded-lg bg-white shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-1 xl:grid-cols-4 gap-5 grow">
            <div className="xl:col-span-4 w-full h-full">
              <div className="overflow-x-auto h-full flex flex-col">
                <table className="w-full border-collapse text-left">
                  <thead>
                    <tr className="bg-[#EAEAEA] rounded-[8px]">
                      <th className="px-6 py-4.5 text-[14px] font-semibold text-[#374151] whitespace-nowrap first:rounded-l-[8px] last:rounded-r-[8px]">
                        Transaction ID
                      </th>
                      <th className="px-6 py-4.5 text-[14px] font-semibold text-[#374151] whitespace-nowrap">
                        Teacher
                      </th>
                      <th className="px-6 py-4.5 text-[14px] font-semibold text-[#374151] whitespace-nowrap">
                        Student
                      </th>
                      <th className="px-6 py-4.5 text-[14px] font-semibold text-[#374151] whitespace-nowrap">
                        Amount
                      </th>
                      <th className="px-6 py-4.5 text-[14px] font-semibold text-[#374151] whitespace-nowrap">
                        Type
                      </th>
                      <th className="px-6 py-4.5 text-[14px] font-semibold text-[#374151] whitespace-nowrap">
                        Date
                      </th>
                      <th className="px-6 py-4.5 text-[14px] font-semibold text-[#374151] whitespace-nowrap">
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F3F4F6] bg-white">
                    {isLoading ? (
                      renderSkeletons()
                    ) : transactions.length === 0 ? (
                      <tr>
                        <td
                          colSpan={7}
                          className="px-6 py-16 text-center text-gray-500"
                        >
                          <div className="flex flex-col items-center justify-center space-y-2">
                            <AlertCircle className="w-8 h-8 text-gray-300" />
                            <span className="font-semibold text-gray-600">
                              No transactions found
                            </span>
                          </div>
                        </td>
                      </tr>
                    ) : (
                      transactions.map((row) => (
                        <tr
                          key={row.transactionId}
                          className={`hover:bg-gray-50/50 transition-colors duration-150 ${isFetching ? "opacity-60" : ""}`}
                        >
                          {/* Transaction ID */}
                          <td className="px-6 py-5 text-[14px] text-[#374151] whitespace-nowrap">
                            {row.transactionCode}
                          </td>

                          {/* Teacher */}
                          <td className="px-6 py-5 whitespace-nowrap">
                            <div className="flex flex-col">
                              <span className="font-semibold text-[#111827] text-[14px] leading-tight">
                                {row.teacher.name}
                              </span>
                              <span className="text-[12px] text-[#6B7280] mt-1">
                                {row.teacher.email}
                              </span>
                            </div>
                          </td>

                          {/* Student */}
                          <td className="px-6 py-5 whitespace-nowrap">
                            <div className="flex flex-col">
                              <span className="font-semibold text-[#111827] text-[14px] leading-tight">
                                {row.student.name}
                              </span>
                              <span className="text-[12px] text-[#6B7280] mt-1">
                                {row.student.email}
                              </span>
                            </div>
                          </td>

                          {/* Amount */}
                          <td className="px-6 py-5 text-[14px] text-[#111827] font-semibold whitespace-nowrap">
                            {row.amountLabel}
                          </td>

                          {/* Type Badge */}
                          <td className="px-6 py-5 whitespace-nowrap">
                            <span
                              className={`inline-flex items-center px-4 py-1 text-[13px] font-semibold rounded-full border ${getTypeBadgeStyles(row.type)}`}
                            >
                              {row.typeLabel}
                            </span>
                          </td>

                          {/* Date */}
                          <td className="px-6 py-5 text-[14px] text-[#374151] whitespace-nowrap">
                            {row.dateLabel}
                          </td>

                          {/* Status Badge */}
                          <td className="px-6 py-5 whitespace-nowrap">
                            <span
                              className={`inline-flex items-center px-3 py-1 text-[13px] font-semibold rounded-full border ${getStatusBadgeStyles(row.status)}`}
                            >
                              {row.statusLabel}
                            </span>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Pagination Footer */}
      {!error && !isLoading && totalItems > 0 && (
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-6">
          <span className="text-[14px] text-[#374151] font-sans">
            {showingLabel}
          </span>

          <div className="flex items-center gap-2">
            {/* Previous Button */}
            <button
              onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
              disabled={currentPage === 1 || isFetching}
              className="border border-[#D0D5DD] px-4 py-2 rounded-lg text-[14px] font-semibold text-[#374151] bg-white hover:bg-gray-50 transition-colors cursor-pointer select-none disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Previous
            </button>

            {/* Page numbers */}
            {Array.from({ length: totalPages }).map((_, idx) => {
              const pageNum = idx + 1;

              if (
                totalPages > 6 &&
                Math.abs(currentPage - pageNum) > 2 &&
                pageNum !== 1 &&
                pageNum !== totalPages
              ) {
                if (pageNum === 2 || pageNum === totalPages - 1) {
                  return (
                    <span key={pageNum} className="px-1 text-gray-400">
                      ...
                    </span>
                  );
                }
                return null;
              }

              return (
                <button
                  key={pageNum}
                  onClick={() => setCurrentPage(pageNum)}
                  disabled={isFetching}
                  className={`w-9 h-9 rounded-lg text-[14px] font-semibold flex items-center justify-center transition-all cursor-pointer ${
                    currentPage === pageNum
                      ? "bg-[#0E3128] text-white"
                      : "border border-[#D0D5DD] text-[#374151] bg-white hover:bg-gray-50"
                  } disabled:opacity-50`}
                >
                  {pageNum}
                </button>
              );
            })}

            {/* Next Button */}
            <button
              onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
              disabled={currentPage === totalPages || isFetching}
              className="border border-[#D0D5DD] px-4 py-2 rounded-lg text-[14px] font-semibold text-[#374151] bg-white hover:bg-gray-50 transition-colors cursor-pointer select-none disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminPaymentHistoryTable;
