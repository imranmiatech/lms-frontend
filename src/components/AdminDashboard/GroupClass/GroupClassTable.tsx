import React, { useState, useMemo, useRef } from "react";
import { Search, ChevronDown, Eye, Trash2, HelpCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import { initialGroupClasses, GroupClassItem } from "@/data/groupClassesData";

const GroupClassTable: React.FC = () => {
  const navigate = useNavigate();

  // Toggle for the development annotations overlay matching the screenshot notes
  const [showDesignSpecs, setShowDesignSpecs] = useState(true);

  // Filter & Search states
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"All" | "Active" | "Completed">("All");
  const [categoryFilter, setCategoryFilter] = useState<string>("All");

  // Dropdown open states
  const [isStatusOpen, setIsStatusOpen] = useState(false);
  const [isCategoryOpen, setIsCategoryOpen] = useState(false);

  // Pagination states (page size of 7 matches screenshot height)
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 7;

  // Refs for tracking target elements for annotation arrows
  const statusFilterRef = useRef<HTMLDivElement>(null);
  const categoryFilterRef = useRef<HTMLDivElement>(null);

  // Mock list of 35 classes (including exact items from screenshot)
  const [classes, setClasses] = useState<GroupClassItem[]>(initialGroupClasses);

  // Unique list of categories in the mock dataset for the category filter dropdown
  const categoriesList = useMemo(() => {
    const cats = new Set(classes.map((item) => item.category));
    return ["All", "Mathematics", "Dance", "Programming", "Science", "Language", ...Array.from(cats)].filter(
      (value, index, self) => self.indexOf(value) === index
    );
  }, [classes]);

  // Handle deletion with Swal (SweetAlert2)
  const handleDelete = (id: string, name: string) => {
    Swal.fire({
      title: "Are you sure?",
      text: `Do you really want to delete the group class "${name}"? This action cannot be undone.`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#EF4444",
      cancelButtonColor: "#4B5563",
      confirmButtonText: "Yes, delete it",
      cancelButtonText: "Cancel",
      background: "#ffffff",
      customClass: {
        popup: "rounded-2xl font-sans",
        title: "font-sans text-xl font-bold text-gray-900",
        htmlContainer: "font-sans text-sm text-gray-500",
        confirmButton: "rounded-lg font-semibold text-sm px-4 py-2 hover:opacity-90",
        cancelButton: "rounded-lg font-semibold text-sm px-4 py-2 hover:bg-gray-100"
      }
    }).then((result) => {
      if (result.isConfirmed) {
        setClasses((prev) => prev.filter((item) => item.id !== id));
        Swal.fire({
          title: "Deleted!",
          text: `The group class "${name}" has been deleted.`,
          icon: "success",
          confirmButtonColor: "#124E66",
          customClass: {
            popup: "rounded-2xl font-sans",
            title: "font-sans text-xl font-bold text-gray-900",
            htmlContainer: "font-sans text-sm text-gray-500",
            confirmButton: "rounded-lg font-semibold text-sm px-4 py-2"
          }
        });
      }
    });
  };

  // View detail action
  const handleView = (item: GroupClassItem) => {
    navigate(`/admin-dashboard/group-class/${item.id}`);
  };

  // Filtered dataset calculation
  const filteredClasses = useMemo(() => {
    return classes.filter((item) => {
      const matchesSearch =
        item.courseName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.teacherName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.teacherEmail.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.category.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesStatus = statusFilter === "All" || item.status === statusFilter;
      const matchesCategory = categoryFilter === "All" || item.category === categoryFilter;

      return matchesSearch && matchesStatus && matchesCategory;
    });
  }, [classes, searchQuery, statusFilter, categoryFilter]);

  // Reset pagination when filter changes
  const handleSearchChange = (val: string) => {
    setSearchQuery(val);
    setCurrentPage(1);
  };

  const handleStatusSelect = (val: "All" | "Active" | "Completed") => {
    setStatusFilter(val);
    setCurrentPage(1);
    setIsStatusOpen(false);
  };

  const handleCategorySelect = (val: string) => {
    setCategoryFilter(val);
    setCurrentPage(1);
    setIsCategoryOpen(false);
  };

  // Pagination calculations
  const totalItems = filteredClasses.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage) || 1;
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedClasses = filteredClasses.slice(startIndex, startIndex + itemsPerPage);

  const displayStart = totalItems === 0 ? 0 : startIndex + 1;
  const displayEnd = Math.min(startIndex + itemsPerPage, totalItems);

  return (
    <div className="relative w-full space-y-6">
      
      {/* Header Panel */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 font-sans tracking-tight">
            Group Classes
          </h1>
          <p className="text-sm text-gray-500 font-sans mt-0.5">
            Manage group learning sessions and classes.
          </p>
        </div>
      </div>

      {/* Main Grid: Layout changes depending on whether development specs are toggled */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 items-start">
        
        {/* Table & Filters Section */}
        <div className={`space-y-6 transition-all duration-300 ${showDesignSpecs ? "xl:col-span-9" : "xl:col-span-12"}`}>
          
          {/* Filters Bar */}
          <div className="bg-white border border-gray-100 rounded-xl p-4 md:p-6 shadow-[0px_1px_3px_0px_rgba(16,24,40,0.05)]">
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
              
              {/* Search input field */}
              <div className="relative w-full md:flex-1">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search by name category"
                  value={searchQuery}
                  onChange={(e) => handleSearchChange(e.target.value)}
                  className="w-full bg-[#F8F9FA] border border-[#E4E7EC] rounded-lg pl-11 pr-4 py-2.5 text-sm text-[#101828] placeholder-gray-400 focus:outline-none focus:border-[#124E66] transition-colors font-sans"
                />
              </div>

              {/* Status and Category dropdown buttons */}
              <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
                
                {/* Status Dropdown */}
                <div className="relative w-full sm:w-40" ref={statusFilterRef}>
                  <button
                    onClick={() => {
                      setIsStatusOpen(!isStatusOpen);
                      setIsCategoryOpen(false);
                    }}
                    className="w-full bg-[#F8F9FA] border border-[#E4E7EC] rounded-lg px-4 py-2.5 text-sm text-[#344054] font-medium flex items-center justify-between hover:bg-gray-50 transition-colors focus:outline-none cursor-pointer font-sans"
                  >
                    <span>{statusFilter === "All" ? "All Status" : statusFilter}</span>
                    <ChevronDown className={`w-4 h-4 text-gray-500 transition-transform duration-200 ${isStatusOpen ? "rotate-180" : ""}`} />
                  </button>

                  {isStatusOpen && (
                    <div className="absolute left-0 right-0 mt-1.5 bg-white border border-[#E4E7EC] rounded-lg shadow-lg py-1 z-20 animate-in fade-in duration-100">
                      {(["All", "Active", "Completed"] as const).map((opt) => (
                        <button
                          key={opt}
                          onClick={() => handleStatusSelect(opt)}
                          className={`w-full px-4 py-2 text-left text-sm font-sans hover:bg-gray-50 transition-colors cursor-pointer ${
                            statusFilter === opt
                              ? "text-[#124E66] bg-[#ECFDF5] font-semibold"
                              : "text-gray-700"
                          }`}
                        >
                          {opt === "All" ? "All Status" : opt}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Category Dropdown (Mockup says "All Teacher" but lists categories) */}
                <div className="relative w-full sm:w-44" ref={categoryFilterRef}>
                  <button
                    onClick={() => {
                      setIsCategoryOpen(!isCategoryOpen);
                      setIsStatusOpen(false);
                    }}
                    className="w-full bg-[#F8F9FA] border border-[#E4E7EC] rounded-lg px-4 py-2.5 text-sm text-[#344054] font-medium flex items-center justify-between hover:bg-gray-50 transition-colors focus:outline-none cursor-pointer font-sans"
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
          </div>

          {/* Table Container Card */}
          <div className="bg-white border border-gray-100 rounded-xl shadow-[0px_1px_3px_0px_rgba(16,24,40,0.05)] overflow-hidden">
            <div className="overflow-x-auto student-table-scroll">
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="bg-[#EAEAEA] border-b border-gray-100">
                    <th className="px-6 py-4 text-sm font-semibold text-gray-700 font-sans whitespace-nowrap">
                      Course Name
                    </th>
                    <th className="px-6 py-4 text-sm font-semibold text-gray-700 font-sans whitespace-nowrap">
                      Teacher Name
                    </th>
                    <th className="px-6 py-4 text-sm font-semibold text-gray-700 font-sans whitespace-nowrap">
                      Category
                    </th>
                    <th className="px-6 py-4 text-sm font-semibold text-gray-700 font-sans whitespace-nowrap text-center">
                      Student
                    </th>
                    <th className="px-6 py-4 text-sm font-semibold text-gray-700 font-sans whitespace-nowrap text-right">
                      Revenue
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
                  {paginatedClasses.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="px-6 py-12 text-center text-gray-500 font-sans">
                        No group classes found matching the criteria.
                      </td>
                    </tr>
                  ) : (
                    paginatedClasses.map((item) => (
                      <tr
                        key={item.id}
                        className="hover:bg-gray-50/50 transition-colors duration-150"
                      >
                        {/* Course Name */}
                        <td className="px-6 py-4 font-medium text-gray-900 text-[15px] font-sans">
                          {item.courseName}
                        </td>

                        {/* Teacher Name & Email */}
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

                        {/* Category */}
                        <td className="px-6 py-4 text-sm text-gray-600 font-sans">
                          {item.category}
                        </td>

                        {/* Student Count */}
                        <td className="px-6 py-4 text-sm text-gray-700 font-sans text-center">
                          {item.studentCount}
                        </td>

                        {/* Revenue */}
                        <td className="px-6 py-4 text-sm text-gray-900 font-semibold font-sans text-right">
                          ${item.revenue.toLocaleString()}
                        </td>

                        {/* Status Badge */}
                        <td className="px-6 py-4 text-center whitespace-nowrap">
                          <span
                            className={`inline-flex items-center px-3 py-1 text-xs font-semibold rounded-full font-sans ${
                              item.status === "Active"
                                ? "text-[#10B981] bg-[#ECFDF5] border border-[#D1FADF]"
                                : "text-[#3B82F6] bg-[#EFF6FF] border border-[#DBEAFE]"
                            }`}
                          >
                            {item.status}
                          </span>
                        </td>

                        {/* Action Buttons */}
                        <td className="px-6 py-4 text-center whitespace-nowrap text-sm">
                          <div className="flex items-center justify-center gap-2">
                            
                            {/* View Detail Action */}
                            <button
                              onClick={() => handleView(item)}
                              className="p-1.5 hover:bg-blue-50 rounded-lg text-blue-500 transition-colors cursor-pointer"
                              title="View details"
                            >
                              <Eye className="w-4.5 h-4.5" />
                            </button>

                            {/* Delete Action */}
                            <button
                              onClick={() => handleDelete(item.id, item.courseName)}
                              className="p-1.5 hover:bg-rose-50 rounded-lg text-rose-500 transition-colors cursor-pointer"
                              title="Delete class"
                            >
                              <Trash2 className="w-4.5 h-4.5" />
                            </button>

                          </div>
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
              Showing {displayStart} to {displayEnd} of {totalItems} classes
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
      </div>
    </div>
  );
};

export default GroupClassTable;
