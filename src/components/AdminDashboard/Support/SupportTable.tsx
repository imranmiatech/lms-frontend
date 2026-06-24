import React, { useState, useRef, useEffect } from "react";
import { ChevronDown, X, Search, RefreshCw, AlertCircle } from "lucide-react";
import Swal from "sweetalert2";
import {
  useGetSupportTicketsQuery,
  useUpdateTicketStatusMutation,
  useSendTicketReplyMutation,
} from "@/redux/features/admin/supportContact/supportContactApi";
import {
  TicketStatus,
  SupportTicket,
} from "@/redux/features/admin/supportContact/supportContactType";

const SupportTable: React.FC = () => {
  // Search & Filter states
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");

  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 7;

  // Active status dropdown state (holds the ID of the ticket whose status dropdown is open)
  const [activeDropdownId, setActiveDropdownId] = useState<string | null>(null);

  // Modal dialog states
  const [selectedTicket, setSelectedTicket] = useState<SupportTicket | null>(
    null,
  );
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Reply form states
  const [replySubject, setReplySubject] = useState("");
  const [replyMessage, setReplyMessage] = useState("");
  const [replyStatus, setReplyStatus] = useState<TicketStatus>("PENDING");

  // Dropdown reference to close it when clicking outside
  const dropdownRef = useRef<HTMLDivElement>(null);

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

  // Click outside listener for the status dropdown
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setActiveDropdownId(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Sync reply form states when selected ticket opens
  useEffect(() => {
    if (selectedTicket) {
      setReplySubject(`Re: ${selectedTicket.subject}`);
      setReplyMessage("");
      setReplyStatus(selectedTicket.status);
    }
  }, [selectedTicket]);

  // Fetch support tickets data via RTK Query
  const { data, isLoading, isFetching, error, refetch } =
    useGetSupportTicketsQuery({
      page: currentPage,
      limit: itemsPerPage,
      search: debouncedSearch || undefined,
      status: statusFilter !== "all" ? statusFilter : undefined,
    });

  // Mutations
  const [updateTicketStatus] = useUpdateTicketStatusMutation();
  const [sendTicketReply, { isLoading: isReplying }] =
    useSendTicketReplyMutation();

  // Handle status updates from inline table dropdown
  const handleStatusChange = async (
    ticketId: string,
    newStatus: TicketStatus,
  ) => {
    try {
      await updateTicketStatus({ ticketId, status: newStatus }).unwrap();
      setActiveDropdownId(null);

      const Toast = Swal.mixin({
        toast: true,
        position: "top-end",
        showConfirmButton: false,
        timer: 1500,
        timerProgressBar: true,
      });
      Toast.fire({
        icon: "success",
        title: `Ticket status updated to ${newStatus.charAt(0) + newStatus.slice(1).toLowerCase()}`,
      });
    } catch (err: any) {
      console.error("Failed to update status:", err);
      Swal.fire({
        title: "Error",
        text:
          err?.data?.message || "Failed to update status. Please try again.",
        icon: "error",
        confirmButtonColor: "#052318",
      });
    }
  };

  // Open modal handler
  const handleViewTicket = (ticket: SupportTicket) => {
    setSelectedTicket(ticket);
    setIsModalOpen(true);
  };

  // Close modal handler
  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedTicket(null);
  };

  // Handle Send Reply action from the modal
  const handleSendReplySubmit = async () => {
    if (!selectedTicket) return;
    try {
      await sendTicketReply({
        ticketId: selectedTicket.ticketId,
        subject: replySubject,
        message: replyMessage,
        status: replyStatus,
      }).unwrap();

      handleCloseModal();

      Swal.fire({
        title: "Reply Sent!",
        text: `Your reply for Ticket ${selectedTicket.ticketCode} has been sent successfully.`,
        icon: "success",
        confirmButtonColor: "#052318",
        customClass: {
          popup: "rounded-2xl font-sans",
          title: "font-sans text-xl font-bold text-gray-900",
          htmlContainer: "font-sans text-sm text-gray-500",
          confirmButton: "rounded-lg font-semibold text-sm px-4 py-2",
        },
      });
    } catch (err: any) {
      console.error("Failed to send reply:", err);
      Swal.fire({
        title: "Error Sending Reply",
        text:
          err?.data?.message ||
          "Something went wrong while sending the support response.",
        icon: "error",
        confirmButtonColor: "#052318",
      });
    }
  };

  // Extract query data lists and metadata
  const ticketsList = data?.data?.tickets || [];
  const meta = data?.data?.meta;
  const totalItems = meta?.total || 0;
  const totalPages = meta?.totalPages || 1;
  const showingLabel =
    meta?.showingLabel ||
    `Showing ${meta?.from || 0} to ${meta?.to || 0} of ${totalItems} tickets`;

  // Status badge styling helper
  // const getStatusBadgeStyles = (status: TicketStatus) => {
  //   switch (status) {
  //     case "RESOLVED":
  //       return "text-emerald-700 bg-emerald-50 border-emerald-200";
  //     case "PENDING":
  //       return "text-amber-700 bg-amber-50 border-amber-200";
  //     case "OPEN":
  //     default:
  //       return "text-blue-700 bg-blue-50 border-blue-200";
  //   }
  // };

  // Status indicator dot color helper
  const getStatusDotColor = (status: TicketStatus) => {
    switch (status) {
      case "RESOLVED":
        return "bg-emerald-500";
      case "PENDING":
        return "bg-amber-500";
      case "OPEN":
      default:
        return "bg-blue-500";
    }
  };

  // Skeleton rows loader
  const renderSkeletons = () => (
    <>
      {[...Array(6)].map((_, idx) => (
        <tr key={idx} className="animate-pulse border-b border-gray-100">
          <td className="px-6 py-5">
            <div className="h-5 bg-gray-200 rounded w-24 mb-1.5"></div>
            <div className="h-3 bg-gray-100 rounded w-16"></div>
          </td>
          <td className="px-6 py-5">
            <div className="h-4 bg-gray-200 rounded w-32 mb-1.5"></div>
            <div className="h-3 bg-gray-100 rounded w-44"></div>
          </td>
          <td className="px-6 py-5">
            <div className="h-4 bg-gray-200 rounded w-40"></div>
          </td>
          <td className="px-6 py-5 text-right">
            <div className="h-4 bg-gray-200 rounded w-12 ml-auto"></div>
          </td>
          <td className="px-6 py-5">
            <div className="h-4 bg-gray-200 rounded w-24 mb-1.5"></div>
            <div className="h-3 bg-gray-100 rounded w-16"></div>
          </td>
          <td className="px-6 py-5 text-center">
            <div className="h-6 bg-gray-200 rounded-full w-20 mx-auto"></div>
          </td>
          <td className="px-6 py-5 text-center">
            <div className="h-4 bg-gray-200 rounded w-10 mx-auto"></div>
          </td>
        </tr>
      ))}
    </>
  );

  const isFilterActive = searchQuery || statusFilter !== "all";

  const handleResetFilters = () => {
    setSearchQuery("");
    setDebouncedSearch("");
    setStatusFilter("all");
    setCurrentPage(1);
  };

  return (
    <div className="w-full space-y-6 relative">
      {/* Filters Bar */}
      <div className="bg-white border border-gray-100 rounded-xl p-4 md:p-6 shadow-[0px_1px_3px_0px_rgba(16,24,40,0.05)]">
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
          {/* Search Input */}
          <div className="relative w-full md:flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-gray-400" />
            <input
              type="text"
              placeholder="Search by ticket code, subject, user or message..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full bg-[#F8F9FA] border border-[#E4E7EC] rounded-lg pl-11 pr-4 py-2.5 text-sm text-[#101828] placeholder-gray-400 focus:outline-none focus:border-emerald-600 transition-colors font-sans"
            />
          </div>

          {/* Status Tabs and Refresh */}
          <div className="flex flex-wrap items-center gap-3 w-full md:w-auto justify-between md:justify-end">
            <div className="flex items-center bg-gray-100 p-1 rounded-lg">
              {(["all", "OPEN", "PENDING", "RESOLVED"] as const).map(
                (status) => (
                  <button
                    key={status}
                    onClick={() => {
                      setStatusFilter(status);
                      setCurrentPage(1);
                    }}
                    className={`px-3 py-1.5 rounded-md text-sm font-semibold font-sans transition-all cursor-pointer ${
                      statusFilter === status
                        ? "bg-white text-gray-900 shadow-sm"
                        : "text-gray-500 hover:text-gray-800"
                    }`}
                  >
                    {status === "all"
                      ? "All"
                      : status.charAt(0) + status.slice(1).toLowerCase()}
                  </button>
                ),
              )}
            </div>

            {/* Reset Button */}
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
              Failed to Load Support Tickets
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
        <div className="flex h-full w-full flex-col overflow-x-auto border border-[#E3E3E4] rounded-lg bg-white shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-1 xl:grid-cols-4 gap-5 grow">
            <div className="xl:col-span-4 w-full h-full">
              <div className="overflow-x-auto h-full flex flex-col">
                <table className="w-full border-collapse text-left">
                  <thead>
                    <tr className="bg-[#EAEAEA] border-b border-gray-100">
                      <th className="px-6 py-4 text-sm font-semibold text-gray-700 font-sans whitespace-nowrap">
                        Ticket Code
                      </th>
                      <th className="px-6 py-4 text-sm font-semibold text-gray-700 font-sans whitespace-nowrap">
                        User
                      </th>
                      <th className="px-6 py-4 text-sm font-semibold text-gray-700 font-sans whitespace-nowrap">
                        Subject
                      </th>
                      <th className="px-6 py-4 text-sm font-semibold text-gray-700 font-sans whitespace-nowrap text-right">
                        Amount
                      </th>
                      <th className="px-6 py-4 text-sm font-semibold text-gray-700 font-sans whitespace-nowrap">
                        Created
                      </th>
                      <th className="px-6 py-4 text-sm font-semibold text-gray-700 font-sans whitespace-nowrap text-center">
                        Status
                      </th>
                      <th className="px-6 py-4 text-sm font-semibold text-gray-700 font-sans whitespace-nowrap text-center">
                        Action
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {isLoading ? (
                      renderSkeletons()
                    ) : ticketsList.length === 0 ? (
                      <tr>
                        <td
                          colSpan={7}
                          className="px-6 py-16 text-center text-gray-500 font-sans"
                        >
                          <div className="flex flex-col items-center justify-center space-y-2">
                            <AlertCircle className="w-8 h-8 text-gray-300" />
                            <span className="font-semibold text-gray-700">
                              No support tickets found
                            </span>
                            <span className="text-sm text-gray-400 max-w-xs">
                              There are no support tickets matching the selected
                              search criteria or status.
                            </span>
                          </div>
                        </td>
                      </tr>
                    ) : (
                      ticketsList.map((item) => (
                        <tr
                          key={item.ticketId}
                          className={`hover:bg-gray-50/50 transition-colors duration-150 relative ${
                            activeDropdownId === item.ticketId ? "z-30" : "z-10"
                          } ${isFetching ? "opacity-60" : ""}`}
                        >
                          {/* Ticket Code Column */}
                          <td className="px-6 py-4 font-medium text-gray-900 text-sm font-sans whitespace-nowrap">
                            <div className="flex flex-col">
                              <span className="font-semibold text-gray-900">
                                {item.ticketCode}
                              </span>
                              <span
                                className="text-[10px] text-gray-400 font-mono mt-0.5 select-all"
                                title="Click to copy full ID"
                              >
                                ID: {item.ticketId.substring(0, 8)}...
                              </span>
                            </div>
                          </td>

                          {/* User Profile Column */}
                          <td className="px-6 py-4 whitespace-nowrap font-sans">
                            <div className="flex flex-col">
                              <span className="font-semibold text-gray-900 text-[14px] leading-tight">
                                {item.user.name}
                              </span>
                              <span className="text-sm text-gray-500 mt-0.5">
                                {item.user.email}
                              </span>
                              {item.user.phone && (
                                <span className="text-[10px] text-gray-400 mt-0.5">
                                  {item.user.phone}
                                </span>
                              )}
                            </div>
                          </td>

                          {/* Subject Column */}
                          <td className="px-6 py-4 text-sm text-gray-900 font-sans max-w-xs truncate">
                            {item.subject}
                          </td>

                          {/* Amount Column */}
                          <td className="px-6 py-4 text-sm text-gray-900 font-semibold font-sans text-right whitespace-nowrap">
                            {item.amountLabel || "-"}
                          </td>

                          {/* Created Date & Time Column */}
                          <td className="px-6 py-4 whitespace-nowrap font-sans">
                            <div className="flex flex-col">
                              <span className="text-sm font-medium text-gray-900">
                                {item.createdDateLabel}
                              </span>
                              <span className="text-sm text-gray-400 mt-0.5">
                                {item.createdTimeLabel}
                              </span>
                            </div>
                          </td>

                          {/* Status Dropdown/Badge Column */}
                          <td
                            className={`px-6 py-4 whitespace-nowrap text-center relative ${
                              activeDropdownId === item.ticketId
                                ? "z-30"
                                : "z-10"
                            }`}
                          >
                            <div
                              className="inline-block w-28"
                              ref={
                                activeDropdownId === item.ticketId
                                  ? dropdownRef
                                  : null
                              }
                            >
                              <button
                                onClick={() =>
                                  setActiveDropdownId(
                                    activeDropdownId === item.ticketId
                                      ? null
                                      : item.ticketId,
                                  )
                                }
                                className="w-full flex items-center justify-between gap-2 px-3 py-2 text-sm font-semibold text-gray-700 bg-white border border-[#E4E7EC] rounded-lg shadow-[0px_1px_2px_rgba(16,24,40,0.05)] hover:bg-gray-50 transition-all cursor-pointer focus:outline-none focus:ring-2 focus:ring-emerald-500/10"
                              >
                                <div className="flex items-center gap-1.5">
                                  <span
                                    className={`w-2 h-2 rounded-full shrink-0 ${getStatusDotColor(
                                      item.status,
                                    )}`}
                                  />
                                  <span className="text-gray-900">
                                    {item.statusLabel}
                                  </span>
                                </div>
                                <ChevronDown className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                              </button>

                              {/* Dropdown Options */}
                              {activeDropdownId === item.ticketId && (
                                <div className="absolute left-1/2 -translate-x-1/2 mt-1.5 w-28 bg-white border border-[#E4E7EC] rounded-lg shadow-lg p-1 z-30 animate-in fade-in slide-in-from-top-1 duration-100">
                                  {(
                                    ["OPEN", "PENDING", "RESOLVED"] as const
                                  ).map((st) => (
                                    <button
                                      key={st}
                                      onClick={() =>
                                        handleStatusChange(item.ticketId, st)
                                      }
                                      className={`w-full flex items-center gap-2 px-2 py-1.5 text-left text-sm font-semibold rounded-md hover:bg-gray-50 transition-colors cursor-pointer ${
                                        item.status === st
                                          ? "text-[#124E66] bg-[#ECFDF5]"
                                          : "text-gray-700"
                                      }`}
                                    >
                                      <span
                                        className={`w-1.5 h-1.5 rounded-full ${getStatusDotColor(st)}`}
                                      />
                                      {st === "OPEN"
                                        ? "Open"
                                        : st === "PENDING"
                                          ? "Pending"
                                          : "Resolved"}
                                    </button>
                                  ))}
                                </div>
                              )}
                            </div>
                          </td>

                          {/* Action Column */}
                          <td className="px-6 py-4 text-center whitespace-nowrap">
                            <button
                              onClick={() => handleViewTicket(item)}
                              className="text-sm font-semibold text-blue-600 hover:text-blue-800 transition-colors cursor-pointer font-sans"
                            >
                              View
                            </button>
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

      {/* Ticket Details & Reply Modal Dialog */}
      {isModalOpen && selectedTicket && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
          <div
            className="bg-white rounded-3xl p-6 md:p-8 max-w-[600px] w-full shadow-2xl relative space-y-5 font-sans animate-in zoom-in-95 duration-200 max-h-[90vh] overflow-y-auto student-table-scroll"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button cross */}
            <button
              onClick={handleCloseModal}
              className="absolute top-6 right-6 p-1.5 text-gray-400 hover:text-red-500 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5 text-red-500 stroke-[2.5]" />
            </button>

            {/* Header / Ticket Code & Date */}
            <div className="flex justify-between items-start border-b border-gray-100 pb-4 pr-8">
              <div>
                <span className="text-sm font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">
                  {selectedTicket.ticketCode}
                </span>
                <h2 className="text-xl font-bold text-gray-900 mt-2">
                  Support Request
                </h2>
              </div>
              <div className="text-right text-sm text-gray-500 font-sans">
                <div>{selectedTicket.createdDateLabel}</div>
                <div>{selectedTicket.createdTimeLabel}</div>
              </div>
            </div>

            {/* User details */}
            <div className="grid grid-cols-2 gap-4 bg-gray-50 p-4 rounded-2xl text-sm text-gray-600 border border-gray-100 font-sans">
              <div>
                <span className="block font-semibold text-gray-400 uppercase tracking-wide">
                  Customer
                </span>
                <span className="font-bold text-gray-800 text-[13px]">
                  {selectedTicket.user.name}
                </span>
              </div>
              <div>
                <span className="block font-semibold text-gray-400 uppercase tracking-wide">
                  Email
                </span>
                <span className="font-bold text-gray-800 text-[13px]">
                  {selectedTicket.user.email}
                </span>
              </div>
              {selectedTicket.user.phone && (
                <div className="col-span-2">
                  <span className="block font-semibold text-gray-400 uppercase tracking-wide">
                    Phone
                  </span>
                  <span className="font-bold text-gray-800 text-[13px]">
                    {selectedTicket.user.phone}
                  </span>
                </div>
              )}
            </div>

            {/* Subject & original Message */}
            <div className="space-y-3">
              <div className="space-y-1">
                <label className="text-[13px] font-semibold text-gray-500 font-sans">
                  Subject
                </label>
                <div className="bg-[#E6F4EA] border border-[#CEEAD6] text-[#137333] px-4 py-3 rounded-2xl text-[14px] font-semibold">
                  {selectedTicket.subject}
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[13px] font-semibold text-gray-500 font-sans">
                  Message
                </label>
                <div className="bg-gray-50 text-gray-700 px-4 py-3.5 rounded-2xl text-[13.5px] leading-relaxed border border-gray-100 max-h-36 overflow-y-auto">
                  {selectedTicket.message}
                </div>
              </div>
            </div>

            {/* Reply Form */}
            <div className="border-t border-gray-100 pt-4 space-y-3">
              <h3 className="text-sm font-bold text-gray-800 font-sans">
                Send Response Reply
              </h3>

              <div className="space-y-1">
                <label className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">
                  Reply Subject
                </label>
                <input
                  type="text"
                  value={replySubject}
                  onChange={(e) => setReplySubject(e.target.value)}
                  className="w-full bg-white border border-[#E4E7EC] rounded-xl px-4 py-2.5 text-sm text-gray-900 focus:outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-500/10 font-sans"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">
                  Reply Message
                </label>
                <textarea
                  value={replyMessage}
                  onChange={(e) => setReplyMessage(e.target.value)}
                  placeholder="Type your reply message to the customer..."
                  rows={4}
                  className="w-full bg-white border border-[#E4E7EC] rounded-xl px-4 py-3 text-sm text-gray-900 focus:outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-500/10 resize-none font-sans"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">
                    Update Status To
                  </label>
                  <select
                    value={replyStatus}
                    onChange={(e) =>
                      setReplyStatus(e.target.value as TicketStatus)
                    }
                    className="w-full bg-white border border-[#E4E7EC] rounded-xl px-3 py-2.5 text-sm text-gray-900 focus:outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-500/10 font-sans cursor-pointer"
                  >
                    <option value="OPEN">Open</option>
                    <option value="PENDING">Pending</option>
                    <option value="RESOLVED">Resolved</option>
                  </select>
                </div>
                <div className="pt-5">
                  <button
                    onClick={handleSendReplySubmit}
                    disabled={isReplying || !replyMessage.trim()}
                    className="w-full bg-[#052318] text-white py-2.5 px-4 rounded-xl text-sm font-bold hover:bg-[#083524] transition-all disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer shadow-sm font-sans"
                  >
                    {isReplying ? (
                      <>
                        <RefreshCw className="w-4 h-4 animate-spin" />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <span>Send Reply</span>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SupportTable;
