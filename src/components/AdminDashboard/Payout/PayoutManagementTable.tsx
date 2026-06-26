import React, { useState, useEffect, useRef } from "react";
import { Search, ChevronDown, RefreshCw, AlertCircle } from "lucide-react";
import { useGetPayoutsQuery } from "@/redux/features/admin/adminPayout/adminPayoutApi";

const PayoutManagementTable: React.FC = () => {
  // Search & Filter states
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");

  // Dropdown open states
  const [isStatusOpen, setIsStatusOpen] = useState(false);

  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // Refs for tracking dropdown elements
  const statusFilterRef = useRef<HTMLDivElement>(null);

  // Debounce search query
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(searchQuery);
      setCurrentPage(1); // Reset to first page on search
    }, 400);

    return () => {
      clearTimeout(handler);
    };
  }, [searchQuery]);

  // Click outside to close dropdowns
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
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

  // Fetch payouts data via RTK Query
  const { data, isLoading, isFetching, error, refetch } = useGetPayoutsQuery({
    page: currentPage,
    limit: itemsPerPage,
    search: debouncedSearch || undefined,
    status: statusFilter !== "all" ? statusFilter : undefined,
  });

  const handleSearchChange = (val: string) => {
    setSearchQuery(val);
  };

  const handleStatusSelect = (val: string) => {
    setStatusFilter(val);
    setCurrentPage(1);
    setIsStatusOpen(false);
  };

  const handleResetFilters = () => {
    setSearchQuery("");
    setDebouncedSearch("");
    setStatusFilter("all");
    setCurrentPage(1);
  };

  const payoutsList = data?.data?.payouts || [];
  const meta = data?.data?.meta;
  const totalItems = meta?.total || 0;
  const totalPages = meta?.totalPages || 1;
  const showingLabel =
    meta?.showingLabel ||
    `Showing ${meta?.from || 0} to ${meta?.to || 0} of ${totalItems} payouts`;

  // Helper styles for Payout Status
  const getStatusBadgeStyles = (status: string) => {
    const normalized = status.toUpperCase();
    if (
      normalized === "PAID" ||
      normalized === "COMPLETED" ||
      normalized === "SUCCESS"
    ) {
      return "text-[#137333] bg-[#E6F4EA] border-[#E6F4EA]";
    }
    return "text-[#B54708] bg-[#FFF9F2] border-[#FFF9F2]";
  };

  // Skeleton table rows
  const renderSkeletons = () => (
    <>
      {[...Array(6)].map((_, idx) => (
        <tr key={idx} className="animate-pulse border-b border-gray-100">
          {/* Column 1: Teacher (text lines only, no avatar) */}
          <td className="px-6 py-5">
            <div className="flex flex-col">
              <div className="h-4 bg-gray-200 rounded w-28 mb-1.5"></div>
              <div className="h-3 bg-gray-100 rounded w-36"></div>
            </div>
          </td>
          {/* Column 2: Amount */}
          <td className="px-6 py-5">
            <div className="h-4 bg-gray-200 rounded w-12"></div>
          </td>
          {/* Column 3: Method */}
          <td className="px-6 py-5">
            <div className="h-4 bg-gray-200 rounded w-20"></div>
          </td>
          {/* Column 4: Date */}
          <td className="px-6 py-5">
            <div className="h-4 bg-gray-200 rounded w-24"></div>
          </td>
          {/* Column 5: Status (badge) */}
          <td className="px-6 py-5 text-right">
            <div className="h-6 bg-gray-200 rounded-full w-20 ml-auto"></div>
          </td>
        </tr>
      ))}
    </>
  );

  const isFilterActive = searchQuery || statusFilter !== "all";

  return (
    <div className="relative w-full space-y-6">
      {/* Filters Bar */}
      <div className="bg-white border border-gray-100 rounded-xl p-4 md:p-6 shadow-[0px_1px_3px_0px_rgba(16,24,40,0.05)]">
        <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
          {/* Search Input */}
          <div className="relative w-full lg:flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-gray-400" />
            <input
              type="text"
              placeholder="Search by Teacher Name or Email..."
              value={searchQuery}
              onChange={(e) => handleSearchChange(e.target.value)}
              className="w-full bg-[#F8F9FA] border border-[#E4E7EC] rounded-lg pl-11 pr-4 py-2.5 text-sm text-[#101828] placeholder-gray-400 focus:outline-none focus:border-[#124E66] transition-colors font-sans"
            />
          </div>

          {/* Status Filters */}
          <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
            {/* Status Dropdown */}
            <div className="relative w-full sm:w-48" ref={statusFilterRef}>
              <button
                onClick={() => setIsStatusOpen(!isStatusOpen)}
                className="w-full bg-white border border-[#E4E7EC] rounded-lg px-4 py-2.5 text-sm text-[#344054] font-medium flex items-center justify-between hover:bg-gray-50 transition-colors focus:outline-none cursor-pointer font-sans"
              >
                <span className="truncate">
                  {statusFilter === "all"
                    ? "All Statuses"
                    : statusFilter === "ON_HOLD"
                      ? "On Hold"
                      : "Paid/Completed"}
                </span>
                <ChevronDown
                  className={`w-4 h-4 text-gray-500 transition-transform duration-200 ${isStatusOpen ? "rotate-180" : ""}`}
                />
              </button>

              {isStatusOpen && (
                <div className="absolute right-0 mt-1.5 w-full bg-white border border-[#E4E7EC] rounded-lg shadow-lg py-1 z-20 animate-in fade-in duration-100">
                  {["all", "ON_HOLD", "PAID"].map((status) => (
                    <button
                      key={status}
                      onClick={() => handleStatusSelect(status)}
                      className={`w-full px-4 py-2 text-left text-sm font-sans hover:bg-gray-50 transition-colors cursor-pointer ${
                        statusFilter === status
                          ? "text-[#124E66] bg-[#ECFDF5] font-semibold"
                          : "text-gray-700"
                      }`}
                    >
                      {status === "all"
                        ? "All Statuses"
                        : status === "ON_HOLD"
                          ? "On Hold"
                          : "Paid/Completed"}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Reset Button */}
            {isFilterActive && (
              <button
                onClick={handleResetFilters}
                className="w-full sm:w-auto px-4 py-2.5 text-sm text-rose-600 bg-rose-50 border border-rose-200 rounded-lg hover:bg-rose-100 font-medium transition-colors cursor-pointer font-sans"
              >
                Reset
              </button>
            )}

            {/* Refetch Trigger */}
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

      {/* Error State */}
      {error && (
        <div className="bg-rose-50 border border-rose-200 rounded-xl p-5 flex items-start gap-3 shadow-[0px_1px_3px_0px_rgba(16,24,40,0.05)]">
          <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <h4 className="font-semibold text-rose-900 font-sans text-sm">
              Failed to Load Payouts
            </h4>
            <p className="text-rose-700 font-sans text-sm">
              An error occurred while communicating with the server. Please
              check your connection and try again.
            </p>
            <button
              onClick={() => refetch()}
              className="mt-2 text-sm font-semibold text-rose-900 underline hover:text-rose-950 font-sans"
            >
              Retry Connection
            </button>
          </div>
        </div>
      )}

      {/* Table Container Card */}
      {!error && (
        <div className="flex h-full w-full flex-col overflow-x-auto border border-[#E0E0E0] rounded-[12px] bg-white shadow-[0px_1px_3px_rgba(16,24,40,0.05)]">
          <div className="grid grid-cols-1 lg:grid-cols-1 xl:grid-cols-4 gap-5 grow">
            <div className="xl:col-span-4 w-full h-full">
              <div className="overflow-x-auto h-full flex flex-col">
                <table className="w-full border-collapse text-left">
                  <thead>
                    <tr className="bg-[#EAEAEA] border-b border-[#DCDCDC]">
                      <th className="px-6 py-4 text-sm font-semibold text-gray-700 font-sans whitespace-nowrap">
                        Teacher
                      </th>
                      <th className="px-6 py-4 text-sm font-semibold text-gray-700 font-sans whitespace-nowrap">
                        Amount
                      </th>
                      <th className="px-6 py-4 text-sm font-semibold text-gray-700 font-sans whitespace-nowrap">
                        Method
                      </th>
                      <th className="px-6 py-4 text-sm font-semibold text-gray-700 font-sans whitespace-nowrap">
                        Date
                      </th>
                      <th className="px-6 py-4 text-sm font-semibold text-gray-700 font-sans whitespace-nowrap text-right">
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EAEAEA]">
                    {isLoading ? (
                      renderSkeletons()
                    ) : payoutsList.length === 0 ? (
                      <tr>
                        <td
                          colSpan={5}
                          className="px-6 py-16 text-center text-gray-500 font-sans"
                        >
                          <div className="flex flex-col items-center justify-center space-y-2">
                            <AlertCircle className="w-8 h-8 text-gray-300" />
                            <span className="font-medium text-gray-600">
                              No payouts found
                            </span>
                            <span className="text-sm text-gray-400 max-w-xs">
                              There are no payouts matching the selected
                              criteria.
                            </span>
                          </div>
                        </td>
                      </tr>
                    ) : (
                      payoutsList.map((payout) => (
                        <tr
                          key={payout.payoutId}
                          className={`hover:bg-[#F9FAFB] transition-colors duration-150 ${isFetching ? "opacity-60" : ""}`}
                        >
                          {/* Teacher details */}
                          <td className="px-6 py-5 whitespace-nowrap">
                            <div className="flex flex-col">
                              <span className="font-semibold text-gray-900 text-[15px] leading-tight font-sans">
                                {payout.teacher.name}
                              </span>
                              <span className="text-sm text-gray-400 font-sans mt-1">
                                {payout.teacher.email}
                              </span>
                            </div>
                          </td>

                          <td className="px-6 py-5 text-sm sm:text-[15px] text-[#344054] font-medium font-sans whitespace-nowrap">
                            {payout.amountLabel}
                          </td>

                          <td className="px-6 py-5 text-sm sm:text-[15px] text-[#475467] font-sans whitespace-nowrap">
                            {payout.method}
                          </td>

                          <td className="px-6 py-5 text-sm sm:text-[15px] text-[#475467] font-sans whitespace-nowrap">
                            {payout.dateLabel}
                          </td>

                          {/* Status Badge */}
                          <td className="px-6 py-5 text-right whitespace-nowrap">
                            <span
                              className={`inline-flex items-center px-4 py-1.5 text-sm font-semibold rounded-full border font-sans ${getStatusBadgeStyles(payout.status)}`}
                            >
                              {payout.statusLabel}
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
      {!error && data && totalItems > 0 && (
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white border border-gray-100 rounded-xl p-4 shadow-[0px_1px_3px_0px_rgba(16,24,40,0.05)]">
          <span className="text-sm text-gray-500">{showingLabel}</span>

          <div className="flex items-center gap-2">
            {/* Previous Page Button */}
            <button
              onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
              disabled={currentPage === 1 || isFetching}
              className="border border-[#D0D5DD] px-3.5 py-1.5 rounded-lg text-sm font-semibold text-gray-700 bg-white hover:bg-gray-50 transition-colors cursor-pointer select-none disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Previous
            </button>

            {/* Number Buttons */}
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
                  className={`w-9 h-9 rounded-lg text-sm font-semibold flex items-center justify-center transition-all cursor-pointer ${
                    currentPage === pageNum
                      ? "bg-[#052318] text-white"
                      : "border border-[#D0D5DD] text-gray-700 bg-white hover:bg-gray-50"
                  } disabled:opacity-50`}
                >
                  {pageNum}
                </button>
              );
            })}

            {/* Next Page Button */}
            <button
              onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
              disabled={currentPage === totalPages || isFetching}
              className="border border-[#D0D5DD] px-3.5 py-1.5 rounded-lg text-sm font-semibold text-gray-700 bg-white hover:bg-gray-50 transition-colors cursor-pointer select-none disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default PayoutManagementTable;
