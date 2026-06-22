import React, { useState, useEffect, useRef } from "react";
import {
  Search,
  ChevronDown,
  Calendar,
  RefreshCw,
  AlertCircle,
  Clock,
} from "lucide-react";
import { useGetBookingsQuery } from "@/redux/features/admin/adminBooking/adminBookingAPi";

const BookingManagementTable: React.FC = () => {
  // Search & Filter states
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<string>("all");

  // Dropdown open states
  const [isTypeOpen, setIsTypeOpen] = useState(false);
  const [isStatusOpen, setIsStatusOpen] = useState(false);

  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // Refs for tracking dropdown elements
  const typeFilterRef = useRef<HTMLDivElement>(null);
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

  // Fetch bookings data via RTK Query
  const { data, isLoading, isFetching, error, refetch } = useGetBookingsQuery({
    page: currentPage,
    limit: itemsPerPage,
    search: debouncedSearch || undefined,
    type: typeFilter !== "all" ? typeFilter : undefined,
    status: statusFilter !== "all" ? statusFilter : undefined,
  });

  const handleSearchChange = (val: string) => {
    setSearchQuery(val);
  };

  const handleTypeSelect = (val: string) => {
    setTypeFilter(val);
    setCurrentPage(1);
    setIsTypeOpen(false);
  };

  const handleStatusSelect = (val: string) => {
    setStatusFilter(val);
    setCurrentPage(1);
    setIsStatusOpen(false);
  };

  const handleResetFilters = () => {
    setSearchQuery("");
    setDebouncedSearch("");
    setTypeFilter("all");
    setStatusFilter("all");
    setCurrentPage(1);
  };

  const bookingsList = data?.data?.bookings || [];
  const meta = data?.data?.meta;
  const totalItems = meta?.total || 0;
  const totalPages = meta?.totalPages || 1;
  const showingLabel =
    meta?.showingLabel ||
    `Showing ${meta?.from || 0} to ${meta?.to || 0} of ${totalItems} bookings`;

  // Helper styles for Booking Type
  const getTypeBadgeStyles = (type: string) => {
    if (type === "PRIVATE") {
      return "text-indigo-700 bg-indigo-50 border-indigo-200";
    }
    return "text-teal-700 bg-teal-50 border-teal-200";
  };

  // Helper styles for Booking Status
  const getStatusBadgeStyles = (status: string) => {
    const normalized = status.toUpperCase();
    if (normalized === "PAID" || normalized === "ACTIVE") {
      return "text-emerald-700 bg-emerald-50 border-emerald-200";
    }
    if (normalized === "PENDING") {
      return "text-amber-700 bg-amber-50 border-amber-200";
    }
    if (normalized === "CANCELLED" || normalized === "REFUNDED") {
      return "text-rose-700 bg-rose-50 border-rose-200";
    }
    return "text-gray-600 bg-gray-50 border-gray-200";
  };

  // Skeleton table rows
  const renderSkeletons = () => (
    <>
      {[...Array(6)].map((_, idx) => (
        <tr key={idx} className="animate-pulse border-b border-gray-100">
          <td className="px-6 py-5">
            <div className="h-5 bg-gray-200 rounded w-40 mb-2"></div>
            <div className="h-3 bg-gray-100 rounded w-24"></div>
          </td>
          <td className="px-6 py-5">
            <div className="h-6 bg-gray-200 rounded-full w-16"></div>
          </td>
          <td className="px-6 py-5">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-gray-200"></div>
              <div>
                <div className="h-4 bg-gray-200 rounded w-28 mb-1.5"></div>
                <div className="h-3 bg-gray-100 rounded w-36"></div>
              </div>
            </div>
          </td>
          <td className="px-6 py-5">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-gray-200"></div>
              <div>
                <div className="h-4 bg-gray-200 rounded w-28 mb-1.5"></div>
                <div className="h-3 bg-gray-100 rounded w-36"></div>
              </div>
            </div>
          </td>
          <td className="px-6 py-5">
            <div className="h-4 bg-gray-200 rounded w-28 mb-1.5"></div>
            <div className="h-3 bg-gray-100 rounded w-20"></div>
          </td>
          <td className="px-6 py-5">
            <div className="h-5 bg-gray-200 rounded w-12 font-semibold"></div>
          </td>
          <td className="px-6 py-5 text-center">
            <div className="h-6 bg-gray-200 rounded-full w-20 mx-auto"></div>
          </td>
        </tr>
      ))}
    </>
  );

  const isFilterActive =
    searchQuery || typeFilter !== "all" || statusFilter !== "all";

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
              placeholder="Search by Teacher, Student, Session..."
              value={searchQuery}
              onChange={(e) => handleSearchChange(e.target.value)}
              className="w-full bg-[#F8F9FA] border border-[#E4E7EC] rounded-lg pl-11 pr-4 py-2.5 text-sm text-[#101828] placeholder-gray-400 focus:outline-none focus:border-[#124E66] transition-colors font-sans"
            />
          </div>

          {/* Type & Status Filters */}
          <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
            {/* Type Dropdown */}
            <div className="relative w-full sm:w-44" ref={typeFilterRef}>
              <button
                onClick={() => setIsTypeOpen(!isTypeOpen)}
                className="w-full bg-[#F8F9FA] border border-[#E4E7EC] rounded-lg px-4 py-2.5 text-sm text-[#344054] font-medium flex items-center justify-between hover:bg-gray-50 transition-colors focus:outline-none cursor-pointer font-sans"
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
                  {["all", "PRIVATE", "GROUP"].map((type) => (
                    <button
                      key={type}
                      onClick={() => handleTypeSelect(type)}
                      className={`w-full px-4 py-2 text-left text-sm font-sans hover:bg-gray-50 transition-colors cursor-pointer ${
                        typeFilter === type
                          ? "text-[#124E66] bg-[#ECFDF5] font-semibold"
                          : "text-gray-700"
                      }`}
                    >
                      {type === "all"
                        ? "All Types"
                        : type === "PRIVATE"
                          ? "Private Session"
                          : "Group Class"}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Status Dropdown */}
            <div className="relative w-full sm:w-44" ref={statusFilterRef}>
              <button
                onClick={() => setIsStatusOpen(!isStatusOpen)}
                className="w-full bg-[#F8F9FA] border border-[#E4E7EC] rounded-lg px-4 py-2.5 text-sm text-[#344054] font-medium flex items-center justify-between hover:bg-gray-50 transition-colors focus:outline-none cursor-pointer font-sans"
              >
                <span className="truncate">
                  {statusFilter === "all"
                    ? "All Statuses"
                    : statusFilter === "PAID"
                      ? "Active"
                      : "Pending"}
                </span>
                <ChevronDown
                  className={`w-4 h-4 text-gray-500 transition-transform duration-200 ${isStatusOpen ? "rotate-180" : ""}`}
                />
              </button>

              {isStatusOpen && (
                <div className="absolute right-0 mt-1.5 w-full bg-white border border-[#E4E7EC] rounded-lg shadow-lg py-1 z-20 animate-in fade-in duration-100">
                  {["all", "PAID", "PENDING"].map((status) => (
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
                        : status === "PAID"
                          ? "Active"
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
              Failed to Load Bookings
            </h4>
            <p className="text-rose-700 font-sans text-xs">
              An error occurred while communicating with the server. Please
              check your connection and try again.
            </p>
            <button
              onClick={() => refetch()}
              className="mt-2 text-xs font-semibold text-rose-900 underline hover:text-rose-950 font-sans"
            >
              Retry Connection
            </button>
          </div>
        </div>
      )}

      {/* Table Container Card */}
      {!error && (
        <div className="flex h-full w-full flex-col overflow-x-auto border border-[#E3E3E4] rounded-lg bg-white shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-1 xl:grid-cols-4 gap-5 grow">
            <div className="xl:col-span-4 w-full h-full">
              <div className="overflow-x-auto h-full flex flex-col">
                <table className="w-full border-collapse text-left">
                  <thead>
                    <tr className="bg-[#EAEAEA] border-b border-gray-100">
                      <th className="px-6 py-4 text-sm font-semibold text-gray-700 font-sans whitespace-nowrap">
                        Booking ID / Session
                      </th>
                      <th className="px-6 py-4 text-sm font-semibold text-gray-700 font-sans whitespace-nowrap">
                        Type
                      </th>
                      <th className="px-6 py-4 text-sm font-semibold text-gray-700 font-sans whitespace-nowrap">
                        Teacher
                      </th>
                      <th className="px-6 py-4 text-sm font-semibold text-gray-700 font-sans whitespace-nowrap">
                        Student
                      </th>
                      <th className="px-6 py-4 text-sm font-semibold text-gray-700 font-sans whitespace-nowrap">
                        Date & Time
                      </th>
                      <th className="px-6 py-4 text-sm font-semibold text-gray-700 font-sans whitespace-nowrap">
                        Amount
                      </th>
                      <th className="px-6 py-4 text-sm font-semibold text-gray-700 font-sans whitespace-nowrap text-center">
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {isLoading ? (
                      renderSkeletons()
                    ) : bookingsList.length === 0 ? (
                      <tr>
                        <td
                          colSpan={7}
                          className="px-6 py-16 text-center text-gray-500 font-sans"
                        >
                          <div className="flex flex-col items-center justify-center space-y-2">
                            <AlertCircle className="w-8 h-8 text-gray-300" />
                            <span className="font-medium text-gray-600">
                              No bookings found
                            </span>
                            <span className="text-xs text-gray-400 max-w-xs">
                              There are no bookings matching the selected search
                              criteria or filters.
                            </span>
                          </div>
                        </td>
                      </tr>
                    ) : (
                      bookingsList.map((booking) => (
                        <tr
                          key={booking.bookingId}
                          className={`hover:bg-gray-50/50 transition-colors duration-150 ${isFetching ? "opacity-60" : ""}`}
                        >
                          {/* Booking ID & Name */}
                          <td className="px-6 py-4 font-sans">
                            <div className="flex flex-col">
                              <span className="font-semibold text-gray-900 text-[15px] leading-tight">
                                {booking.bookingCode}
                              </span>
                              <span
                                className="text-[11px] text-gray-400 font-mono mt-1 select-all"
                                title="Click to copy full ID"
                              >
                                ID: {booking.bookingId.substring(0, 8)}...
                              </span>
                            </div>
                          </td>

                          {/* Booking Type */}
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span
                              className={`inline-flex items-center px-2.5 py-0.5 text-xs font-semibold rounded-full border ${getTypeBadgeStyles(booking.type)}`}
                            >
                              {booking.typeLabel}
                            </span>
                          </td>

                          {/* Teacher details */}
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center gap-3">
                              <div className="w-8 h-8 rounded-full bg-[#124E66]/10 text-[#124E66] flex items-center justify-center font-bold text-xs shrink-0 select-none">
                                {booking.teacher.name.charAt(0).toUpperCase()}
                              </div>
                              <div className="flex flex-col">
                                <span className="font-semibold text-gray-900 text-[14px] leading-tight">
                                  {booking.teacher.name}
                                </span>
                                <span className="text-xs text-gray-500 mt-0.5">
                                  {booking.teacher.email}
                                </span>
                              </div>
                            </div>
                          </td>

                          {/* Student details */}
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center gap-3">
                              <div className="w-8 h-8 rounded-full bg-[#052318]/10 text-[#052318] flex items-center justify-center font-bold text-xs shrink-0 select-none">
                                {booking.student.name.charAt(0).toUpperCase()}
                              </div>
                              <div className="flex flex-col">
                                <span className="font-semibold text-gray-900 text-[14px] leading-tight">
                                  {booking.student.name}
                                </span>
                                <span className="text-xs text-gray-500 mt-0.5">
                                  {booking.student.email}
                                </span>
                              </div>
                            </div>
                          </td>

                          {/* Date & Time */}
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex flex-col font-sans">
                              <div className="flex items-center gap-1.5 text-sm font-medium text-gray-900">
                                <Calendar className="w-3.5 h-3.5 text-gray-400" />
                                <span>{booking.dateTime.dateLabel}</span>
                              </div>
                              <div className="flex items-center gap-1.5 text-xs text-gray-400 mt-1">
                                {booking.dateTime.timeLabel ? (
                                  <>
                                    <Clock className="w-3 h-3 text-gray-300" />
                                    <span>
                                      {booking.dateTime.timeLabel}
                                      {booking.dateTime.timeZone &&
                                        ` ${booking.dateTime.timeZone}`}
                                      {booking.dateTime.durationMinutes &&
                                        ` (${booking.dateTime.durationMinutes} min)`}
                                    </span>
                                  </>
                                ) : (
                                  <span>No time specified</span>
                                )}
                              </div>
                            </div>
                          </td>

                          {/* Amount Paid */}
                          <td className="px-6 py-4 whitespace-nowrap font-sans">
                            <span className="font-semibold text-gray-900 text-[14px]">
                              {booking.amountLabel}
                            </span>
                          </td>

                          {/* Status Badge */}
                          <td className="px-6 py-4 text-center whitespace-nowrap">
                            <span
                              className={`inline-flex items-center px-3 py-1 text-xs font-semibold rounded-full font-sans border ${getStatusBadgeStyles(booking.status)}`}
                            >
                              {booking.statusLabel}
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
          <span className="text-sm text-gray-500 font-sans">
            {showingLabel}
          </span>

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

              // Only display around the current page if pages count is large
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

export default BookingManagementTable;
