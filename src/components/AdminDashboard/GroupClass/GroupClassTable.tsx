import React, { useState, useEffect, useRef } from "react";
import { Search, ChevronDown, Eye, Trash2, Loader2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import {
  useGetGroupClassesQuery,
  useDeleteGroupClassMutation,
} from "@/redux/features/admin/adminGroupClass/adminGroupClassApi";

const GroupClassTable: React.FC = () => {
  const navigate = useNavigate();

  // Filter & Search states
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [categoryFilter, setCategoryFilter] = useState<string>("all");

  // Dropdown open states
  const [isStatusOpen, setIsStatusOpen] = useState(false);
  const [isCategoryOpen, setIsCategoryOpen] = useState(false);

  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // Refs for tracking target elements for dropdowns
  const statusFilterRef = useRef<HTMLDivElement>(null);
  const categoryFilterRef = useRef<HTMLDivElement>(null);

  // Debounce search query
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(searchQuery);
      setCurrentPage(1);
    }, 400);
    return () => clearTimeout(handler);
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
      if (
        categoryFilterRef.current &&
        !categoryFilterRef.current.contains(event.target as Node)
      ) {
        setIsCategoryOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // API query
  const { data, isLoading, isFetching, error } = useGetGroupClassesQuery({
    page: currentPage,
    limit: itemsPerPage,
    search: debouncedSearch || undefined,
    status: statusFilter === "all" ? undefined : statusFilter,
    category: categoryFilter === "all" ? undefined : categoryFilter,
  });

  const [deleteGroupClass, { isLoading: isDeleting }] =
    useDeleteGroupClassMutation();

  const apiData = data?.data;
  const classesList = apiData?.classes || [];
  const filtersData = apiData?.filters;
  const meta = apiData?.meta;

  // Options from API response (with standard fallback options)
  const statusOptions = filtersData?.options?.statuses || [
    { label: "All Status", value: "all" },
    { label: "Active", value: "active" },
    { label: "Upcoming", value: "upcoming" },
    { label: "Live", value: "live" },
    { label: "Completed", value: "completed" },
  ];

  const categoryOptions = filtersData?.options?.categories || [
    { label: "All Category", value: "all" },
  ];

  const currentStatusLabel =
    statusOptions.find((opt) => opt.value === statusFilter)?.label ||
    "All Status";
  const currentCategoryLabel =
    categoryOptions.find((opt) => opt.value === categoryFilter)?.label ||
    "All Category";

  // Deletion logic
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
        confirmButton:
          "rounded-lg font-semibold text-sm px-4 py-2 hover:opacity-90",
        cancelButton:
          "rounded-lg font-semibold text-sm px-4 py-2 hover:bg-gray-100",
      },
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await deleteGroupClass(id).unwrap();
          Swal.fire({
            title: "Deleted!",
            text: `The group class "${name}" has been deleted.`,
            icon: "success",
            confirmButtonColor: "#124E66",
            customClass: {
              popup: "rounded-2xl font-sans",
              title: "font-sans text-xl font-bold text-gray-900",
              htmlContainer: "font-sans text-sm text-gray-500",
              confirmButton: "rounded-lg font-semibold text-sm px-4 py-2",
            },
          });
        } catch (err: any) {
          Swal.fire({
            title: "Error!",
            text: err?.data?.message || "Failed to delete the group class.",
            icon: "error",
            confirmButtonColor: "#EF4444",
            customClass: {
              popup: "rounded-2xl font-sans",
              title: "font-sans text-xl font-bold text-gray-900",
              htmlContainer: "font-sans text-sm text-gray-500",
              confirmButton: "rounded-lg font-semibold text-sm px-4 py-2",
            },
          });
        }
      }
    });
  };

  // Navigation
  const handleView = (courseId: string) => {
    navigate(`/admin-dashboard/group-class/${courseId}`);
  };

  // Reset pagination on filter change
  const handleStatusSelect = (val: string) => {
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
  const totalItems = meta?.total ?? 0;
  const totalPages = meta?.totalPages ?? 1;
  const displayStart = meta?.from ?? 0;
  const displayEnd = meta?.to ?? 0;
  const showingLabel =
    meta?.showingLabel ||
    `Showing ${displayStart} to ${displayEnd} of ${totalItems} classes`;

  // Status Badge Class Generator
  const getStatusBadgeClass = (status: string) => {
    const normalized = status.toLowerCase();
    switch (normalized) {
      case "active":
      case "live":
        return "text-[#10B981] bg-[#ECFDF5] border border-[#D1FADF]";
      case "upcoming":
        return "text-[#3B82F6] bg-[#EFF6FF] border border-[#DBEAFE]";
      case "completed":
        return "text-gray-600 bg-gray-50 border border-gray-200";
      default:
        return "text-[#3B82F6] bg-[#EFF6FF] border border-[#DBEAFE]";
    }
  };

  return (
    <div className="relative w-full space-y-6">
      {/* Filters Bar */}
      <div className="bg-white border border-gray-100 rounded-xl p-4 md:p-6 shadow-[0px_1px_3px_0px_rgba(16,24,40,0.05)]">
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
          {/* Search input field */}
          <div className="relative w-full md:flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-gray-400" />
            <input
              type="text"
              placeholder="Search by name, category, or teacher"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#F8F9FA] border border-[#E4E7EC] rounded-lg pl-11 pr-4 py-2.5 text-sm text-[#101828] placeholder-gray-400 focus:outline-none focus:border-[#124E66] transition-colors font-sans"
            />
            {isFetching && (
              <div className="absolute right-3.5 top-1/2 -translate-y-1/2">
                <Loader2 className="w-4 h-4 text-gray-400 animate-spin" />
              </div>
            )}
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
                <span className="truncate">{currentStatusLabel}</span>
                <ChevronDown
                  className={`w-4 h-4 text-gray-500 transition-transform duration-200 ${isStatusOpen ? "rotate-180" : ""}`}
                />
              </button>

              {isStatusOpen && (
                <div className="absolute left-0 right-0 mt-1.5 bg-white border border-[#E4E7EC] rounded-lg shadow-lg py-1 z-25 max-h-60 overflow-y-auto animate-in fade-in duration-100">
                  {statusOptions.map((opt) => (
                    <button
                      key={opt.value}
                      onClick={() => handleStatusSelect(opt.value)}
                      className={`w-full px-4 py-2 text-left text-sm font-sans hover:bg-gray-50 transition-colors cursor-pointer ${
                        statusFilter === opt.value
                          ? "text-[#124E66] bg-[#ECFDF5] font-semibold"
                          : "text-gray-700"
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Category Dropdown */}
            <div className="relative w-full sm:w-48" ref={categoryFilterRef}>
              <button
                onClick={() => {
                  setIsCategoryOpen(!isCategoryOpen);
                  setIsStatusOpen(false);
                }}
                className="w-full bg-[#F8F9FA] border border-[#E4E7EC] rounded-lg px-4 py-2.5 text-sm text-[#344054] font-medium flex items-center justify-between hover:bg-gray-50 transition-colors focus:outline-none cursor-pointer font-sans"
              >
                <span className="truncate">{currentCategoryLabel}</span>
                <ChevronDown
                  className={`w-4 h-4 text-gray-500 transition-transform duration-200 ${isCategoryOpen ? "rotate-180" : ""}`}
                />
              </button>

              {isCategoryOpen && (
                <div className="absolute right-0 mt-1.5 w-56 bg-white border border-[#E4E7EC] rounded-lg shadow-lg py-1 z-25 max-h-60 overflow-y-auto scrollbar-thin animate-in fade-in duration-100">
                  {categoryOptions.map((opt) => (
                    <button
                      key={opt.value}
                      onClick={() => handleCategorySelect(opt.value)}
                      className={`w-full px-4 py-2 text-left text-sm font-sans hover:bg-gray-50 transition-colors cursor-pointer ${
                        categoryFilter === opt.value
                          ? "text-[#124E66] bg-[#ECFDF5] font-semibold"
                          : "text-gray-700"
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Table Container Card */}
      <div className="flex h-full w-full flex-col overflow-x-auto border border-[#E3E3E4] rounded-lg bg-white shadow-sm">
        <div className="grid grid-cols-1 lg:grid-cols-1 xl:grid-cols-4 gap-5 grow">
          <div className="xl:col-span-4 w-full h-full">
            <div className="overflow-x-auto h-full flex flex-col">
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
                      Students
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
                  {isLoading ? (
                    // Beautiful Skeleton Loader Rows
                    Array.from({ length: 5 }).map((_, idx) => (
                      <tr key={idx} className="animate-pulse">
                        <td className="px-6 py-5">
                          <div className="h-4 bg-gray-250 rounded w-40"></div>
                        </td>
                        <td className="px-6 py-5">
                          <div className="h-4 bg-gray-250 rounded w-28 mb-1.5"></div>
                          <div className="h-3 bg-gray-200 rounded w-36"></div>
                        </td>
                        <td className="px-6 py-5">
                          <div className="h-4 bg-gray-200 rounded w-24"></div>
                        </td>
                        <td className="px-6 py-5">
                          <div className="h-4 bg-gray-200 rounded w-8 mx-auto"></div>
                        </td>
                        <td className="px-6 py-5">
                          <div className="h-4 bg-gray-200 rounded w-16 ml-auto"></div>
                        </td>
                        <td className="px-6 py-5">
                          <div className="h-6 bg-gray-200 rounded-full w-20 mx-auto"></div>
                        </td>
                        <td className="px-6 py-5">
                          <div className="h-8 bg-gray-200 rounded w-16 mx-auto"></div>
                        </td>
                      </tr>
                    ))
                  ) : error ? (
                    <tr>
                      <td
                        colSpan={7}
                        className="px-6 py-12 text-center text-rose-500 font-sans font-medium"
                      >
                        Failed to load group classes. Please try again.
                      </td>
                    </tr>
                  ) : classesList.length === 0 ? (
                    <tr>
                      <td
                        colSpan={7}
                        className="px-6 py-12 text-center text-gray-500 font-sans"
                      >
                        No group classes found matching the criteria.
                      </td>
                    </tr>
                  ) : (
                    classesList.map((item) => {
                      const courseId = item.courseId || item.id || "";
                      const courseName =
                        item.title || item.courseName || "Untitled Course";
                      const teacherName =
                        item.teacher?.name ||
                        item.teacherName ||
                        "Unknown Teacher";
                      const teacherEmail =
                        item.teacher?.email || item.teacherEmail || "";
                      const category = item.category || "Uncategorized";
                      const studentCount = item.studentCount ?? 0;
                      const revenue = item.revenue ?? 0;
                      const status =
                        item.statusLabel || item.status || "Unknown";

                      return (
                        <tr
                          key={courseId}
                          className="hover:bg-gray-50/50 transition-colors duration-150"
                        >
                          {/* Course Name */}
                          <td className="px-6 py-4 font-medium text-gray-900 text-[15px] font-sans">
                            {courseName}
                          </td>

                          {/* Teacher Name & Email */}
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex flex-col">
                              <span className="font-semibold text-gray-900 text-[14px] font-sans leading-tight">
                                {teacherName}
                              </span>
                              <span className="text-sm text-gray-500 font-sans mt-0.5">
                                {teacherEmail}
                              </span>
                            </div>
                          </td>

                          {/* Category */}
                          <td className="px-6 py-4 text-sm text-gray-600 font-sans">
                            {category}
                          </td>

                          {/* Student Count */}
                          <td className="px-6 py-4 text-sm text-gray-700 font-sans text-center">
                            {studentCount}
                          </td>

                          {/* Revenue */}
                          <td className="px-6 py-4 text-sm text-gray-900 font-semibold font-sans text-right">
                            €{revenue.toLocaleString()}
                          </td>

                          {/* Status Badge */}
                          <td className="px-6 py-4 text-center whitespace-nowrap">
                            <span
                              className={`inline-flex items-center px-3 py-1 text-sm font-semibold rounded-full font-sans border ${getStatusBadgeClass(
                                status,
                              )}`}
                            >
                              {status}
                            </span>
                          </td>

                          {/* Action Buttons */}
                          <td className="px-6 py-4 text-center whitespace-nowrap text-sm">
                            <div className="flex items-center justify-center gap-2">
                              {/* View Detail Action */}
                              <button
                                onClick={() => handleView(courseId)}
                                className="p-1.5 hover:bg-blue-50 rounded-lg text-blue-500 transition-colors cursor-pointer"
                                title="View details"
                              >
                                <Eye className="w-4.5 h-4.5" />
                              </button>

                              {/* Delete Action */}
                              <button
                                onClick={() =>
                                  handleDelete(courseId, courseName)
                                }
                                disabled={isDeleting}
                                className="p-1.5 hover:bg-rose-50 rounded-lg text-rose-500 transition-colors cursor-pointer disabled:opacity-50"
                                title="Delete class"
                              >
                                <Trash2 className="w-4.5 h-4.5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>{" "}
      </div>
      
      {/* Pagination Footer */}
      {!isLoading && !error && totalItems > 0 && (
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-4 bg-white border border-gray-100 rounded-xl p-4 shadow-[0px_1px_3px_0px_rgba(16,24,40,0.05)]">
          <span className="text-sm text-gray-500 font-sans">
            {showingLabel}
          </span>

          <div className="flex items-center gap-2">
            {/* Previous Page Button */}
            <button
              onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
              disabled={currentPage === 1 || !meta?.hasPreviousPage}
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
              disabled={currentPage === totalPages || !meta?.hasNextPage}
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

export default GroupClassTable;
