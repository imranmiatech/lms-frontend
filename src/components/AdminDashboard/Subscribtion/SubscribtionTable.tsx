import React, { useState } from "react";
import { Search, RefreshCw, AlertCircle, Mail } from "lucide-react";
import { useGetSubscriptionsQuery } from "@/redux/features/admin/adminSubscribtion/adminSubscribtionApi";

const SubscribtionTable: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 7;

  const { data, isLoading, isFetching, error, refetch } = useGetSubscriptionsQuery();

  const subscriptionsList = data || [];

  // Filter subscriptions by email
  const filteredList = subscriptionsList.filter((item) =>
    item.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Pagination calculations
  const totalItems = filteredList.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage) || 1;
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = Math.min(startIndex + itemsPerPage, totalItems);
  const currentItems = filteredList.slice(startIndex, endIndex);

  const showingLabel = `Showing ${totalItems ? startIndex + 1 : 0} to ${endIndex} of ${totalItems} subscriptions`;

  const formatDate = (dateStr: string) => {
    try {
      const date = new Date(dateStr);
      return date.toLocaleDateString(undefined, {
        year: "numeric",
        month: "short",
        day: "numeric",
      });
    } catch (e) {
      return dateStr;
    }
  };

  const formatTime = (dateStr: string) => {
    try {
      const date = new Date(dateStr);
      return date.toLocaleTimeString(undefined, {
        hour: "2-digit",
        minute: "2-digit",
      });
    } catch (e) {
      return "";
    }
  };

  const renderSkeletons = () => (
    <>
      {[...Array(6)].map((_, idx) => (
        <tr key={idx} className="animate-pulse border-b border-gray-100">
          <td className="px-6 py-5">
            <div className="h-5 bg-gray-200 rounded w-64 mb-1"></div>
            <div className="h-3 bg-gray-100 rounded w-36"></div>
          </td>
          <td className="px-6 py-5">
            <div className="h-4 bg-gray-200 rounded w-32 mb-1"></div>
            <div className="h-3 bg-gray-100 rounded w-20"></div>
          </td>
        </tr>
      ))}
    </>
  );

  const isFilterActive = searchQuery !== "";

  const handleResetFilters = () => {
    setSearchQuery("");
    setCurrentPage(1);
  };

  return (
    <div className="w-full space-y-6 relative">
      {/* Title Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 font-sans">
            Newsletter Subscriptions
          </h1>
          <p className="text-sm text-gray-500 font-sans mt-1">
            Manage and view users subscribed to the brand newsletter.
          </p>
        </div>
      </div>

      {/* Filters Bar */}
      <div className="bg-white border border-gray-100 rounded-xl p-4 md:p-6 shadow-[0px_1px_3px_0px_rgba(16,24,40,0.05)]">
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
          {/* Search Input */}
          <div className="relative w-full md:flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-gray-400" />
            <input
              type="text"
              placeholder="Search by subscriber email..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full bg-[#F8F9FA] border border-[#E4E7EC] rounded-lg pl-11 pr-4 py-2.5 text-sm text-[#101828] placeholder-gray-400 focus:outline-none focus:border-emerald-600 transition-colors font-sans"
            />
          </div>

          {/* Action buttons */}
          <div className="flex items-center gap-3 w-full md:w-auto justify-end">
            {isFilterActive && (
              <button
                onClick={handleResetFilters}
                className="px-4 py-2.5 text-sm text-rose-600 bg-rose-50 border border-rose-200 rounded-lg hover:bg-rose-100 font-semibold transition-colors cursor-pointer font-sans"
              >
                Reset
              </button>
            )}

            {/* Refetch button */}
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

      {/* Error Alert Panel */}
      {error && (
        <div className="bg-rose-50 border border-rose-200 rounded-xl p-5 flex items-start gap-3 shadow-[0px_1px_3px_0px_rgba(16,24,40,0.05)]">
          <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <h4 className="font-semibold text-rose-900 font-sans text-sm">
              Failed to Load Subscriptions
            </h4>
            <p className="text-rose-700 font-sans text-sm">
              An error occurred while communicating with the server. Please check your connection and try again.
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
        <div className="flex h-full w-full flex-col overflow-x-auto border border-[#E3E3E4] rounded-lg bg-white shadow-sm">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="bg-[#EAEAEA] border-b border-gray-100">
                <th className="px-6 py-4 text-sm font-semibold text-gray-700 font-sans whitespace-nowrap">
                  Subscriber Email
                </th>
                <th className="px-6 py-4 text-sm font-semibold text-gray-700 font-sans whitespace-nowrap">
                  Subscribed Date & Time
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {isLoading ? (
                renderSkeletons()
              ) : currentItems.length === 0 ? (
                <tr>
                  <td
                    colSpan={2}
                    className="px-6 py-16 text-center text-gray-500 font-sans"
                  >
                    <div className="flex flex-col items-center justify-center space-y-2">
                      <Mail className="w-8 h-8 text-gray-300" />
                      <span className="font-semibold text-gray-700">
                        No subscribers found
                      </span>
                      <span className="text-sm text-gray-400 max-w-xs">
                        There are no newsletter subscriptions matching the selected criteria.
                      </span>
                    </div>
                  </td>
                </tr>
              ) : (
                currentItems.map((item) => (
                  <tr
                    key={item.id}
                    className={`hover:bg-gray-50/50 transition-colors duration-150 ${
                      isFetching ? "opacity-60" : ""
                    }`}
                  >
                    {/* Email Column */}
                    <td className="px-6 py-4 font-semibold text-gray-900 text-sm font-sans whitespace-nowrap">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-emerald-50 text-emerald-800 flex items-center justify-center shrink-0">
                          <Mail className="w-4 h-4" />
                        </div>
                        <div className="flex flex-col">
                          <span className="text-gray-900">{item.email}</span>
                          <span className="text-[11px] text-gray-400 font-mono select-all">
                            ID: {item.id}
                          </span>
                        </div>
                      </div>
                    </td>

                    {/* Date Time Column */}
                    <td className="px-6 py-4 whitespace-nowrap font-sans">
                      <div className="flex flex-col">
                        <span className="text-sm font-medium text-gray-900">
                          {formatDate(item.createdAt)}
                        </span>
                        <span className="text-sm text-gray-400 mt-0.5">
                          {formatTime(item.createdAt)}
                        </span>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* Pagination Footer */}
      {!error && !isLoading && totalItems > 0 && (
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-4 bg-white border border-gray-100 rounded-xl p-4 shadow-[0px_1px_3px_0px_rgba(16,24,40,0.05)]">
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

export default SubscribtionTable;
