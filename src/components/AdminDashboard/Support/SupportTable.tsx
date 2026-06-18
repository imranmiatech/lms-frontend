import React, { useState, useRef, useEffect } from "react";
import { ChevronDown, X } from "lucide-react";
import Swal from "sweetalert2";
import { initialSupportTickets, SupportTicketItem } from "@/data/supportTicketsData";

const SupportTable: React.FC = () => {
  // Local support tickets list state
  const [tickets, setTickets] = useState<SupportTicketItem[]>(initialSupportTickets);

  // Pagination states (page size of 7 matches screenshot height)
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 7;

  // Active status dropdown state (holds the ID of the ticket whose status dropdown is open)
  const [activeDropdownId, setActiveDropdownId] = useState<string | null>(null);

  // Modal dialog states
  const [selectedTicket, setSelectedTicket] = useState<SupportTicketItem | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Dropdown reference to close it when clicking outside
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setActiveDropdownId(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Handle status updates
  const handleStatusChange = (ticketId: string, newStatus: "Resolved" | "Pending" | "Open") => {
    setTickets((prev) =>
      prev.map((t) => (t.id === ticketId ? { ...t, status: newStatus } : t))
    );
    setActiveDropdownId(null);
    
    // Optional success toast
    const Toast = Swal.mixin({
      toast: true,
      position: "top-end",
      showConfirmButton: false,
      timer: 1500,
      timerProgressBar: true,
    });
    Toast.fire({
      icon: "success",
      title: `Ticket status updated to ${newStatus}`,
    });
  };

  // Open modal handler
  const handleViewTicket = (ticket: SupportTicketItem) => {
    setSelectedTicket(ticket);
    setIsModalOpen(true);
  };

  // Close modal handler
  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedTicket(null);
  };

  // Handle Send action from the dialog modal
  const handleSendResponse = () => {
    if (!selectedTicket) return;
    
    // Close the modal
    handleCloseModal();

    // Show beautiful completion confirmation
    Swal.fire({
      title: "Response Sent!",
      text: `Your support response for Ticket ${selectedTicket.id} has been submitted successfully.`,
      icon: "success",
      confirmButtonColor: "#052318",
      customClass: {
        popup: "rounded-2xl font-sans",
        title: "font-sans text-xl font-bold text-gray-900",
        htmlContainer: "font-sans text-sm text-gray-500",
        confirmButton: "rounded-lg font-semibold text-sm px-4 py-2"
      }
    });
  };

  // Pagination calculations
  const totalItems = tickets.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage) || 1;
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedTickets = tickets.slice(startIndex, startIndex + itemsPerPage);

  const displayStart = totalItems === 0 ? 0 : startIndex + 1;
  const displayEnd = Math.min(startIndex + itemsPerPage, totalItems);

  // Status badge CSS helper
  const getStatusClasses = (status: "Resolved" | "Pending" | "Open") => {
    switch (status) {
      case "Resolved":
        return "text-emerald-700 bg-emerald-50 border border-emerald-100 hover:bg-emerald-100/70";
      case "Pending":
        return "text-amber-700 bg-amber-50 border border-amber-100 hover:bg-amber-100/70";
      case "Open":
        return "text-blue-700 bg-blue-50 border border-blue-100 hover:bg-blue-100/70";
      default:
        return "text-gray-700 bg-gray-50 border border-gray-100";
    }
  };

  return (
    <div className="w-full space-y-6 relative">
      
      {/* Header Panel */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 font-sans tracking-tight">
          Support Tickets
        </h1>
        <p className="text-sm text-gray-500 font-sans mt-0.5">
          Manage customer support requests.
        </p>
      </div>

      {/* Table Container Card */}
      <div className="bg-white border border-gray-100 rounded-xl shadow-[0px_1px_3px_0px_rgba(16,24,40,0.05)] overflow-hidden">
        <div className="overflow-x-auto student-table-scroll">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="bg-[#EAEAEA] border-b border-gray-100">
                {/* Note: First column is labeled "Amount" in screenshot but contains Ticket IDs */}
                <th className="px-6 py-4 text-sm font-semibold text-gray-700 font-sans whitespace-nowrap">
                  Amount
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
              {paginatedTickets.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-6 py-12 text-center text-gray-500 font-sans">
                    No support tickets found.
                  </td>
                </tr>
              ) : (
                paginatedTickets.map((item) => (
                  <tr
                    key={item.id}
                    className="hover:bg-gray-50/50 transition-colors duration-150"
                  >
                    {/* Ticket ID Column (labeled Amount in mockup header) */}
                    <td className="px-6 py-4 font-medium text-gray-900 text-sm font-sans whitespace-nowrap">
                      {item.id}
                    </td>

                    {/* User Profile Column */}
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex flex-col">
                        <span className="font-semibold text-gray-900 text-[14px] font-sans leading-tight">
                          {item.userName}
                        </span>
                        <span className="text-xs text-gray-500 font-sans mt-0.5">
                          {item.userEmail}
                        </span>
                      </div>
                    </td>

                    {/* Subject Column */}
                    <td className="px-6 py-4 text-sm text-gray-900 font-sans max-w-xs truncate">
                      {item.subject}
                    </td>

                    {/* Actual Amount Column */}
                    <td className="px-6 py-4 text-sm text-gray-900 font-semibold font-sans text-right whitespace-nowrap">
                      ${item.amount.toLocaleString()}
                    </td>

                    {/* Created Date & Time Column */}
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex flex-col font-sans">
                        <span className="text-sm font-medium text-gray-900">{item.createdDate}</span>
                        <span className="text-xs text-gray-400 mt-0.5">{item.createdTime}</span>
                      </div>
                    </td>

                    {/* Status Dropdown/Badge Column */}
                    <td className="px-6 py-4 text-center whitespace-nowrap z-10 relative">
                      <div className="inline-block" ref={activeDropdownId === item.id ? dropdownRef : null}>
                        <button
                          onClick={() =>
                            setActiveDropdownId(activeDropdownId === item.id ? null : item.id)
                          }
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-full font-sans transition-all duration-150 cursor-pointer ${getStatusClasses(
                            item.status
                          )}`}
                        >
                          <span>{item.status}</span>
                          <ChevronDown className="w-3.5 h-3.5 opacity-70" />
                        </button>

                        {/* Custom status dropdown options dropdown */}
                        {activeDropdownId === item.id && (
                          <div className="absolute left-1/2 -translate-x-1/2 mt-1 w-28 bg-white border border-gray-100 rounded-lg shadow-lg py-1 z-30 animate-in fade-in slide-in-from-top-1 duration-100">
                            {(["Resolved", "Pending", "Open"] as const).map((st) => (
                              <button
                                key={st}
                                onClick={() => handleStatusChange(item.id, st)}
                                className={`w-full px-3 py-1.5 text-left text-xs font-sans hover:bg-gray-50 transition-colors cursor-pointer ${
                                  item.status === st ? "font-bold text-[#124E66]" : "text-gray-700"
                                }`}
                              >
                                {st}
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

      {/* Pagination Footer */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-4 bg-white border border-gray-100 rounded-xl p-4 shadow-[0px_1px_3px_0px_rgba(16,24,40,0.05)]">
        
        <span className="text-sm text-gray-500 font-sans">
          Showing {displayStart} to {displayEnd} of {totalItems} users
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

      {/* Ticket Details Modal Dialog */}
      {isModalOpen && selectedTicket && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55 backdrop-blur-xs animate-in fade-in duration-200">
          <div
            className="bg-white rounded-3xl p-6 md:p-8 max-w-[560px] w-full shadow-2xl relative space-y-6 font-sans animate-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button cross */}
            <button
              onClick={handleCloseModal}
              className="absolute top-6 right-6 p-1 text-gray-400 hover:text-red-500 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5 text-red-500 stroke-[2.5]" />
            </button>

            {/* Modal Title */}
            <h2 className="text-xl font-bold text-gray-900 tracking-tight font-sans">
              Issue ID: {selectedTicket.id}
            </h2>

            {/* Subject Field */}
            <div className="space-y-2">
              <label className="text-[13px] font-semibold text-gray-500 font-sans tracking-wide">
                Subject
              </label>
              <div className="bg-[#E6F4EA] border border-[#CEEAD6] text-[#137333] px-4 py-3.5 rounded-2xl text-[14.5px] font-medium font-sans">
                {selectedTicket.subject}
              </div>
            </div>

            {/* Message Field */}
            <div className="space-y-2">
              <label className="text-[13px] font-semibold text-gray-500 font-sans tracking-wide">
                Message
              </label>
              <div className="bg-[#F1F3F4] text-gray-700 px-4 py-4 rounded-2xl text-[14px] leading-relaxed font-sans min-h-[120px] max-h-60 overflow-y-auto select-text scrollbar-thin">
                {selectedTicket.message}
              </div>
            </div>

            {/* Send Action Button */}
            <div className="pt-2">
              <button
                onClick={handleSendResponse}
                className="w-full bg-[#052318] text-white py-3.5 px-4 rounded-2xl text-[14.5px] font-bold hover:bg-[#083524] transition-all cursor-pointer font-sans select-none text-center shadow-sm"
              >
                Send
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};

export default SupportTable;
