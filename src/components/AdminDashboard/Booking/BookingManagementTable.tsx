import React, { useState, useMemo, useRef } from "react";
import { Search, ChevronDown } from "lucide-react";
import { initialBookings, BookingItem } from "@/data/bookingsData";

const BookingManagementTable: React.FC = () => {
  // Toggle for the development annotations overlay matching the screenshot notes
  const [showDesignSpecs, setShowDesignSpecs] = useState(true);

  // Search & Filter states
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<string>("All");

  // Dropdown open state
  const [isCategoryOpen, setIsCategoryOpen] = useState(false);

  // Pagination states (page size of 7 matches screenshot height)
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 7;

  // Ref for tracking the dropdown element
  const categoryFilterRef = useRef<HTMLDivElement>(null);

  // Load from local state
  const [bookings] = useState<BookingItem[]>(initialBookings);

  // Extract unique categories from dataset
  const categoriesList = useMemo(() => {
    const cats = new Set(bookings.map((item) => item.category));
    return ["All", "Mathematics", "Dance", "Programming", "Science", "Language", ...Array.from(cats)].filter(
      (value, index, self) => self.indexOf(value) === index
    );
  }, [bookings]);

  // Filtered bookings calculation
  const filteredBookings = useMemo(() => {
    return bookings.filter((item) => {
      const query = searchQuery.toLowerCase();
      const matchesSearch =
        item.bookingName.toLowerCase().includes(query) ||
        item.teacherName.toLowerCase().includes(query) ||
        item.teacherEmail.toLowerCase().includes(query) ||
        item.studentName.toLowerCase().includes(query) ||
        item.studentEmail.toLowerCase().includes(query);

      const matchesCategory = categoryFilter === "All" || item.category === categoryFilter;

      return matchesSearch && matchesCategory;
    });
  }, [bookings, searchQuery, categoryFilter]);

  // Reset pagination when query or category changes
  const handleSearchChange = (val: string) => {
    setSearchQuery(val);
    setCurrentPage(1);
  };

  const handleCategorySelect = (val: string) => {
    setCategoryFilter(val);
    setCurrentPage(1);
    setIsCategoryOpen(false);
  };

  // Pagination calculations
  const totalItems = filteredBookings.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage) || 1;
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedBookings = filteredBookings.slice(startIndex, startIndex + itemsPerPage);

  const displayStart = totalItems === 0 ? 0 : startIndex + 1;
  const displayEnd = Math.min(startIndex + itemsPerPage, totalItems);

  return (
    <div className="relative w-full space-y-6">
      
      {/* Header Panel */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 font-sans tracking-tight">
            Booking Management
          </h1>
          <p className="text-sm text-gray-500 font-sans mt-0.5">
            View and manage all platform bookings and sessions.
          </p>
        </div>

      
      </div>

      {/* Main Grid: Layout changes depending on whether development specs are toggled */}
      <div className="grid grid-cols-1 xl:grid-cols-1 gap-8 items-start">
        
        {/* Table & Filters Section */}
        <div className={`space-y-6 transition-all duration-300`}>
          
          {/* Filters Bar */}
          <div className="bg-white border border-gray-100 rounded-xl p-4 md:p-6 shadow-[0px_1px_3px_0px_rgba(16,24,40,0.05)]">
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
              
              {/* Search input field */}
              <div className="relative w-full md:flex-1">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search by Teacher, Student...."
                  value={searchQuery}
                  onChange={(e) => handleSearchChange(e.target.value)}
                  className="w-full bg-[#F8F9FA] border border-[#E4E7EC] rounded-lg pl-11 pr-4 py-2.5 text-sm text-[#101828] placeholder-gray-400 focus:outline-none focus:border-[#124E66] transition-colors font-sans"
                />
              </div>

              {/* Category Dropdown (labeled "All Teacher" but lists categories) */}
              <div className="relative w-full md:w-auto" ref={categoryFilterRef}>
                <button
                  onClick={() => setIsCategoryOpen(!isCategoryOpen)}
                  className="w-full md:w-48 bg-[#F8F9FA] border border-[#E4E7EC] rounded-lg px-4 py-2.5 text-sm text-[#344054] font-medium flex items-center justify-between hover:bg-gray-50 transition-colors focus:outline-none cursor-pointer font-sans"
                >
                  <span className="truncate">
                    {categoryFilter === "All" ? "All Teacher" : categoryFilter}
                  </span>
                  <ChevronDown className={`w-4 h-4 text-gray-500 transition-transform duration-200 ${isCategoryOpen ? "rotate-180" : ""}`} />
                </button>

                {isCategoryOpen && (
                  <div className="absolute right-0 mt-1.5 w-56 bg-white border border-[#E4E7EC] rounded-lg shadow-lg py-1 z-20 max-h-60 overflow-y-auto scrollbar-thin animate-in fade-in duration-100">
                    {categoriesList.map((opt) => (
                      <button
                        key={opt}
                        onClick={() => handleCategorySelect(opt)}
                        className={`w-full px-4 py-2 text-left text-sm font-sans hover:bg-gray-50 transition-colors cursor-pointer ${
                          categoryFilter === opt
                            ? "text-[#124E66] bg-[#ECFDF5] font-semibold"
                            : "text-gray-700"
                        }`}
                      >
                        {opt === "All" ? "All Category" : opt}
                      </button>
                    ))}
                  </div>
                )}
              </div>

            </div>
          </div>

          {/* Table Container Card */}
          <div className="bg-white border border-gray-100 rounded-xl shadow-[0px_1px_3px_0px_rgba(16,24,40,0.05)] overflow-hidden">
            <div className="overflow-x-auto student-table-scroll">
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="bg-[#EAEAEA] border-b border-gray-100">
                    <th className="px-6 py-4 text-sm font-semibold text-gray-700 font-sans whitespace-nowrap">
                      Booking ID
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
                    <th className="px-6 py-4 text-sm font-semibold text-gray-700 font-sans whitespace-nowrap text-center">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {paginatedBookings.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="px-6 py-12 text-center text-gray-500 font-sans">
                        No bookings found matching the criteria.
                      </td>
                    </tr>
                  ) : (
                    paginatedBookings.map((item) => (
                      <tr
                        key={item.id}
                        className="hover:bg-gray-50/50 transition-colors duration-150"
                      >
                        {/* Booking ID (Course Name) */}
                        <td className="px-6 py-4 font-medium text-gray-900 text-[15px] font-sans">
                          {item.bookingName}
                        </td>

                        {/* Teacher details */}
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

                        {/* Student details */}
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex flex-col">
                            <span className="font-semibold text-gray-900 text-[14px] font-sans leading-tight">
                              {item.studentName}
                            </span>
                            <span className="text-xs text-gray-500 font-sans mt-0.5">
                              {item.studentEmail}
                            </span>
                          </div>
                        </td>

                        {/* Date & Time */}
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex flex-col font-sans">
                            <span className="text-sm font-medium text-gray-900">{item.date}</span>
                            <span className="text-xs text-gray-400 mt-0.5">{item.time}</span>
                          </div>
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
              Showing {displayStart} to {displayEnd} of {totalItems} bookings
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

        {/* Development Annotations panel (matches the design mockup green indicators) */}
      

      </div>

    </div>
  );
};

export default BookingManagementTable;