import React, { useState, useMemo } from "react";
import { Search, ChevronDown } from "lucide-react";
import Swal from "sweetalert2";
import StudentAndTeacherManagementTable, {
  UserItem,
} from "./StudentAndTeacherManagementTable";
import ViewDetails from "./ViewDetails";
import {
  useGetTutorsAdminQuery,
  useGetStudentsQuery,
  useApproveTutorMutation,
  useRejectTutorMutation,
  useDeleteUserMutation,
} from "@/redux/features/admin/adminStudentTeacher/adminStudentTeacherApi";

const ManagementTab: React.FC = () => {
  // Tabs: "Teacher" | "Student"
  const [activeTab, setActiveTab] = useState<"Teacher" | "Student">("Teacher");

  // Filter dropdown state
  const [selectedFilter, setSelectedFilter] = useState<
    "All" | "Pending" | "Active" | "Suspended"
  >("All");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  // Search input state
  const [searchQuery, setSearchQuery] = useState("");

  // Modal details state
  const [isViewOpen, setIsViewOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<UserItem | null>(null);

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  // Status parameter mapping based on backend enum requirements: all, PENDING, APPROVED, REJECTED
  const statusParam = useMemo(() => {
    if (selectedFilter === "All") return "all";
    if (selectedFilter === "Active") return "APPROVED";
    if (selectedFilter === "Suspended") return "REJECTED";
    if (selectedFilter === "Pending") return "PENDING";
    return "all";
  }, [selectedFilter]);

  // RTK Query endpoints
  const {
    data: tutorsData,
    isLoading: isTutorsLoading,
    error: tutorsError,
  } = useGetTutorsAdminQuery(
    { status: statusParam },
    { skip: activeTab !== "Teacher" },
  );

  console.log(tutorsData);

  const {
    data: studentsData,
    isLoading: isStudentsLoading,
    error: studentsError,
  } = useGetStudentsQuery(undefined, { skip: activeTab !== "Student" });

  const [approveTutor] = useApproveTutorMutation();
  const [rejectTutor] = useRejectTutorMutation();
  const [deleteUser] = useDeleteUserMutation();

  const currentRawData =
    activeTab === "Teacher" ? tutorsData?.data : studentsData?.data;
  const isLoading =
    activeTab === "Teacher" ? isTutorsLoading : isStudentsLoading;
  const error = activeTab === "Teacher" ? tutorsError : studentsError;

  // Convert raw API response list to table representation UserItem
  const mappedUsers = useMemo(() => {
    if (!currentRawData) return [];
    return currentRawData.map((user: any): UserItem => {
      const isTutor = user.role === "TUTOR";
      const appStatus = user.profile?.applicationStatus || "APPROVED";

      let status: "Active" | "Pending" | "Suspended" = "Active";
      if (appStatus === "PENDING") {
        status = "Pending";
      } else if (appStatus === "REJECTED") {
        status = "Suspended";
      }

      const joinedDate = user.createdAt
        ? new Date(user.createdAt).toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
          })
        : "N/A";

      return {
        id: user.id,
        profileId: user.profile?.id || "",
        name: user.fullName || "Unknown",
        email: user.email || "",
        subject:
          user.profile?.teachingCategory || (isTutor ? "All Subjects" : "N/A"),
        student: isTutor
          ? user.profile?.totalReviews !== undefined
            ? String(user.profile.totalReviews)
            : "0"
          : "-",
        rating:
          isTutor && user.profile?.averageRating
            ? String(user.profile.averageRating)
            : "-",
        status,
        joined: joinedDate,
        image:
          user.profile?.avatarUrl ||
          "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150",
      };
    });
  }, [currentRawData, activeTab]);

  // Action Handlers
  const handleView = (id: string) => {
    const foundUser = mappedUsers.find((u) => u.id === id);
    if (foundUser) {
      setSelectedUser(foundUser);
      setIsViewOpen(true);
    }
  };

  const handleApprove = async (id: string, profileId?: string) => {
    const targetProfileId =
      profileId || mappedUsers.find((u) => u.id === id)?.profileId;
    if (!targetProfileId) {
      Swal.fire({
        title: "Error!",
        text: "No profile ID found for this tutor.",
        icon: "error",
        confirmButtonColor: "#D92D20",
      });
      return;
    }

    try {
      await approveTutor(targetProfileId).unwrap();
      Swal.fire({
        title: "Approved!",
        text: "Tutor has been approved successfully.",
        icon: "success",
        confirmButtonColor: "#123C32",
      });
    } catch (err: any) {
      Swal.fire({
        title: "Error!",
        text: err?.data?.message || "Failed to approve tutor.",
        icon: "error",
        confirmButtonColor: "#D92D20",
      });
    }
  };

  const handleReject = async (id: string, profileId?: string) => {
    const targetProfileId =
      profileId || mappedUsers.find((u) => u.id === id)?.profileId;
    if (!targetProfileId) {
      Swal.fire({
        title: "Error!",
        text: "No profile ID found for this tutor.",
        icon: "error",
        confirmButtonColor: "#D92D20",
      });
      return;
    }

    Swal.fire({
      title: "Reject Tutor?",
      text: "Are you sure you want to reject this tutor's profile?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#D92D20",
      cancelButtonColor: "#4B5563",
      confirmButtonText: "Yes, reject",
      cancelButtonText: "Cancel",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await rejectTutor(targetProfileId).unwrap();
          Swal.fire({
            title: "Rejected!",
            text: "Tutor application has been rejected.",
            icon: "success",
            confirmButtonColor: "#123C32",
          });
        } catch (err: any) {
          Swal.fire({
            title: "Error!",
            text: err?.data?.message || "Failed to reject tutor.",
            icon: "error",
            confirmButtonColor: "#D92D20",
          });
        }
      }
    });
  };

  const handleDelete = async (id: string) => {
    const userItem = mappedUsers.find((u) => u.id === id);
    const displayName = userItem?.name || "this user";

    Swal.fire({
      title: "Delete Account?",
      text: `Are you sure you want to permanently delete the account for "${displayName}"? This action cannot be undone.`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#D92D20",
      cancelButtonColor: "#4B5563",
      confirmButtonText: "Yes, delete",
      cancelButtonText: "Cancel",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await deleteUser(id).unwrap();
          Swal.fire({
            title: "Deleted!",
            text: "The account has been deleted successfully.",
            icon: "success",
            confirmButtonColor: "#123C32",
          });
        } catch (err: any) {
          Swal.fire({
            title: "Error!",
            text: err?.data?.message || "Failed to delete user account.",
            icon: "error",
            confirmButtonColor: "#D92D20",
          });
        }
      }
    });
  };

  // Filter and search logic
  const filteredUsers = useMemo(() => {
    return mappedUsers.filter((user) => {
      // 1. Search Query filter (name, email or subject)
      const matchesSearch =
        user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        user.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
        user.subject.toLowerCase().includes(searchQuery.toLowerCase());

      // 2. Status dropdown filter
      const matchesStatus =
        selectedFilter === "All" || user.status === selectedFilter;

      return matchesSearch && matchesStatus;
    });
  }, [mappedUsers, searchQuery, selectedFilter]);

  // Reset pagination on tab change or filter change
  const handleTabChange = (tab: "Teacher" | "Student") => {
    setActiveTab(tab);
    setSelectedFilter("All");
    setSearchQuery("");
    setCurrentPage(1);
  };

  const handleFilterChange = (
    filter: "All" | "Pending" | "Active" | "Suspended",
  ) => {
    setSelectedFilter(filter);
    setCurrentPage(1);
    setIsDropdownOpen(false);
  };

  // Pagination calculation
  const totalItems = filteredUsers.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage) || 1;
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedUsers = filteredUsers.slice(
    startIndex,
    startIndex + itemsPerPage,
  );

  const displayStart = totalItems === 0 ? 0 : startIndex + 1;
  const displayEnd = Math.min(startIndex + itemsPerPage, totalItems);

  return (
    <div className="w-full space-y-6">
      {/* Top Tabs container */}
      <div className="flex bg-white p-1 rounded-[12px] border border-[#F2F4F7] w-fit shadow-sm">
        <button
          onClick={() => handleTabChange("Teacher")}
          className={`px-6 py-2 rounded-[8px] font-sans font-semibold text-sm transition-all duration-200 cursor-pointer ${
            activeTab === "Teacher"
              ? "bg-[#FFF9F5] border border-[#FFEADA] text-[#E27E36]"
              : "text-gray-500 hover:text-gray-900 border border-transparent"
          }`}
        >
          Teacher
        </button>
        <button
          onClick={() => handleTabChange("Student")}
          className={`px-6 py-2 rounded-[8px] font-sans font-semibold text-sm transition-all duration-200 cursor-pointer ${
            activeTab === "Student"
              ? "bg-[#FFF9F5] border border-[#FFEADA] text-[#E27E36]"
              : "text-gray-500 hover:text-gray-900 border border-transparent"
          }`}
        >
          Student
        </button>
      </div>

      {/* Search and Dropdown Filter Bar */}
      <div className="w-full bg-white border border-[#F2F4F7] rounded-[12px] p-4 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-[0px_1px_2px_0px_rgba(16,24,40,0.05)]">
        {/* Search input container */}
        <div className="relative w-full sm:flex-1">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder={`Search by ${activeTab.toLowerCase()} name, email, or teaching category...`}
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setCurrentPage(1);
            }}
            className="w-full bg-[#F8F9FA] border border-[#E4E7EC] rounded-[8px] pl-11 pr-4 py-2.5 text-sm text-[#101828] placeholder-gray-400 focus:outline-none focus:border-[#E27E36] transition-colors"
          />
        </div>

        {/* Filter Dropdown */}
        <div className="flex items-center gap-3 w-full sm:w-auto relative">
          <div className="relative w-full sm:w-48">
            <button
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="w-full bg-white border border-[#E4E7EC] rounded-[8px] px-4 py-2.5 text-sm text-[#344054] font-medium flex items-center justify-between hover:bg-gray-50 transition-colors focus:outline-none cursor-pointer"
            >
              <span>
                {selectedFilter === "All" ? `All ${activeTab}` : selectedFilter}
              </span>
              <ChevronDown
                className={`w-4 h-4 text-[#475467] transition-transform duration-200 ${isDropdownOpen ? "rotate-180" : ""}`}
              />
            </button>

            {isDropdownOpen && (
              <div className="absolute right-0 mt-1.5 w-full bg-white border border-[#F2F4F7] rounded-[8px] shadow-lg py-1 z-20">
                <button
                  onClick={() => handleFilterChange("All")}
                  className={`w-full px-4 py-2 text-left text-sm font-sans hover:bg-gray-50 transition-colors cursor-pointer ${
                    selectedFilter === "All"
                      ? "text-[#E27E36] bg-[#FFF9F5] font-semibold"
                      : "text-[#344054]"
                  }`}
                >
                  All {activeTab}
                </button>
                {activeTab === "Teacher" && (
                  <>
                    <button
                      onClick={() => handleFilterChange("Pending")}
                      className={`w-full px-4 py-2 text-left text-sm font-sans hover:bg-gray-50 transition-colors cursor-pointer ${
                        selectedFilter === "Pending"
                          ? "text-[#E27E36] bg-[#FFF9F5] font-semibold"
                          : "text-[#344054]"
                      }`}
                    >
                      Pending
                    </button>
                    <button
                      onClick={() => handleFilterChange("Active")}
                      className={`w-full px-4 py-2 text-left text-sm font-sans hover:bg-gray-50 transition-colors cursor-pointer ${
                        selectedFilter === "Active"
                          ? "text-[#E27E36] bg-[#FFF9F5] font-semibold"
                          : "text-[#344054]"
                      }`}
                    >
                      Active
                    </button>
                    <button
                      onClick={() => handleFilterChange("Suspended")}
                      className={`w-full px-4 py-2 text-left text-sm font-sans hover:bg-gray-50 transition-colors cursor-pointer ${
                        selectedFilter === "Suspended"
                          ? "text-[#E27E36] bg-[#FFF9F5] font-semibold"
                          : "text-[#344054]"
                      }`}
                    >
                      Suspended
                    </button>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Table Title */}
      <div>
        <h2 className="text-xl sm:text-2xl font-bold text-[#101828] font-sans">
          All {activeTab}
        </h2>
      </div>

      {/* Main Table */}
      <StudentAndTeacherManagementTable
        users={paginatedUsers}
        isLoading={isLoading}
        error={error}
        onView={handleView}
        onApprove={handleApprove}
        onReject={handleReject}
        onDelete={handleDelete}
        userType={activeTab}
      />

      {/* Pagination Footer */}
      {!isLoading && !error && totalItems > 0 && (
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-6">
          <span className="text-sm text-[#475467] font-sans">
            Showing {displayStart} to {displayEnd} of {totalItems} users
          </span>

          <div className="flex items-center gap-2">
            {/* Previous Button */}
            <button
              onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
              disabled={currentPage === 1}
              className={`border border-[#D0D5DD] px-3 py-1.5 rounded-[8px] text-sm font-medium text-[#344054] hover:bg-gray-50 transition-colors cursor-pointer select-none disabled:opacity-50 disabled:cursor-not-allowed`}
            >
              Previous
            </button>

            {/* Page Numbers */}
            {Array.from({ length: totalPages }).map((_, idx) => {
              const pageNum = idx + 1;
              return (
                <button
                  key={pageNum}
                  onClick={() => setCurrentPage(pageNum)}
                  className={`w-8 h-8 rounded-[8px] text-sm font-medium flex items-center justify-center transition-all cursor-pointer ${
                    currentPage === pageNum
                      ? "bg-[#123C32] text-white"
                      : "border border-[#D0D5DD] text-[#344054] hover:bg-gray-50"
                  }`}
                >
                  {pageNum}
                </button>
              );
            })}

            {/* Next Button */}
            <button
              onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
              disabled={currentPage === totalPages}
              className={`border border-[#D0D5DD] px-3 py-1.5 rounded-[8px] text-sm font-medium text-[#344054] hover:bg-gray-50 transition-colors cursor-pointer select-none disabled:opacity-50 disabled:cursor-not-allowed`}
            >
              Next
            </button>
          </div>
        </div>
      )}

      {/* View Details Modal */}
      <ViewDetails
        isOpen={isViewOpen}
        onClose={() => {
          setIsViewOpen(false);
          setSelectedUser(null);
        }}
        user={selectedUser}
        userType={activeTab}
        onApprove={handleApprove}
        onReject={handleReject}
        onDelete={handleDelete}
      />
    </div>
  );
};

export default ManagementTab;
