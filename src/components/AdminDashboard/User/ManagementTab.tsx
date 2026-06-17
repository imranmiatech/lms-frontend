import React, { useState, useMemo } from "react";
import { Search, ChevronDown } from "lucide-react";
import StudentAndTeacherManagementTable, { UserItem } from "./StudentAndTeacherManagementTable";
import ViewDetails from "./ViewDetails";

const ManagementTab: React.FC = () => {
  // Tabs: "Teacher" | "Student"
  const [activeTab, setActiveTab] = useState<"Teacher" | "Student">("Teacher");

  // Filter dropdown state
  const [selectedFilter, setSelectedFilter] = useState<"All" | "Pending" | "Active" | "Suspended">("All");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  // Search input state
  const [searchQuery, setSearchQuery] = useState("");

  // Modal details state
  const [isViewOpen, setIsViewOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<UserItem | null>(null);

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 4; // Matches the 4-item display shown in the screenshot (e.g., "7 to 10 of 35")

  // Mock data for Teachers (based on screenshot)
  const [teachers, setTeachers] = useState<UserItem[]>([
    {
      id: "1",
      name: "Albert Flores",
      email: "georgia.young@example.com",
      subject: "Physics, Math",
      student: "40",
      rating: "4.0",
      status: "Active",
      joined: "May 20, 2026",
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150",
    },
    {
      id: "2",
      name: "Jacob Jones",
      email: "nathan.roberts@example.com",
      subject: "Health and Wellness",
      student: "-",
      rating: "-",
      status: "Pending",
      joined: "Jun 1, 2026",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150",
    },
    {
      id: "3",
      name: "Floyd Miles",
      email: "debra.holt@example.com",
      subject: "Mathematics",
      student: "43",
      rating: "4.9",
      status: "Active",
      joined: "Jan 19, 2026",
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150",
    },
    {
      id: "4",
      name: "Robert Fox",
      email: "sara.cruz@example.com",
      subject: "Music",
      student: "42",
      rating: "4.0",
      status: "Active",
      joined: "Jan 19, 2026",
      image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150",
    },
    {
      id: "5",
      name: "Darlene Robertson",
      email: "michelle.rivera@example.com",
      subject: "Environmental Studies",
      student: "-",
      rating: "-",
      status: "Pending",
      joined: "Jan 24, 2026",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150",
    },
    {
      id: "6",
      name: "Leslie Alexander",
      email: "alma.lawson@example.com",
      subject: "Film and Media",
      student: "41",
      rating: "4.6",
      status: "Active",
      joined: "Jan 24, 2026",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150",
    },
    {
      id: "7",
      name: "Savannah Nguyen",
      email: "michael.mitc@example.com",
      subject: "Economics",
      student: "-",
      rating: "-",
      status: "Suspended",
      joined: "Jan 19, 2026",
      image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150",
    },
    {
      id: "8",
      name: "Courtney Henry",
      email: "courtney.henry@example.com",
      subject: "History",
      student: "39",
      rating: "4.8",
      status: "Active",
      joined: "Feb 1, 2026",
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150",
    },
    {
      id: "9",
      name: "Kristin Watson",
      email: "kristin.watson@example.com",
      subject: "Chemistry",
      student: "-",
      rating: "-",
      status: "Pending",
      joined: "Feb 12, 2026",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150",
    },
    {
      id: "10",
      name: "Eleanor Pena",
      email: "eleanor.pena@example.com",
      subject: "Biology",
      student: "34",
      rating: "4.2",
      status: "Active",
      joined: "Mar 10, 2026",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150",
    },
  ]);

  // Mock data for Students
  const [students, setStudents] = useState<UserItem[]>([
    {
      id: "s1",
      name: "Jane Cooper",
      email: "jane.cooper@example.com",
      subject: "Math, Chemistry",
      student: "-",
      rating: "-",
      status: "Active",
      joined: "Mar 12, 2026",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150",
    },
    {
      id: "s2",
      name: "Wade Warren",
      email: "wade.warren@example.com",
      subject: "Physics",
      student: "-",
      rating: "-",
      status: "Active",
      joined: "Apr 2, 2026",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150",
    },
    {
      id: "s3",
      name: "Eleanor Pena",
      email: "eleanor.pena@example.com",
      subject: "Art, History",
      student: "-",
      rating: "-",
      status: "Pending",
      joined: "May 15, 2026",
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150",
    },
    {
      id: "s4",
      name: "Guy Hawkins",
      email: "guy.hawkins@example.com",
      subject: "Computer Science",
      student: "-",
      rating: "-",
      status: "Suspended",
      joined: "Feb 10, 2026",
      image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150",
    },
    {
      id: "s5",
      name: "Kristin Watson",
      email: "kristin.watson@example.com",
      subject: "English Literature",
      student: "-",
      rating: "-",
      status: "Active",
      joined: "Jan 5, 2026",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150",
    },
  ]);

  // Current active data set
  const currentDataSet = activeTab === "Teacher" ? teachers : students;
  const setCurrentDataSet = activeTab === "Teacher" ? setTeachers : setStudents;

  // Action Handlers
  const handleView = (id: string) => {
    const foundUser = currentDataSet.find((u) => u.id === id);
    if (foundUser) {
      setSelectedUser(foundUser);
      setIsViewOpen(true);
    }
  };

  const handleApprove = (id: string) => {
    setCurrentDataSet((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status: "Active" } : item))
    );
  };

  const handleReject = (id: string) => {
    setCurrentDataSet((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status: "Suspended" } : item))
    );
  };

  const handleDelete = (id: string) => {
    setCurrentDataSet((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status: "Suspended" } : item))
    );
  };

  // Filter and search logic
  const filteredUsers = useMemo(() => {
    return currentDataSet.filter((user) => {
      // 1. Search Query filter (name or subject)
      const matchesSearch =
        user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        user.subject.toLowerCase().includes(searchQuery.toLowerCase());

      // 2. Status dropdown filter
      const matchesStatus =
        selectedFilter === "All" || user.status === selectedFilter;

      return matchesSearch && matchesStatus;
    });
  }, [currentDataSet, searchQuery, selectedFilter]);

  // Reset pagination on tab change or filter change
  const handleTabChange = (tab: "Teacher" | "Student") => {
    setActiveTab(tab);
    setSelectedFilter("All");
    setSearchQuery("");
    setCurrentPage(1);
  };

  const handleFilterChange = (filter: "All" | "Pending" | "Active" | "Suspended") => {
    setSelectedFilter(filter);
    setCurrentPage(1);
    setIsDropdownOpen(false);
  };

  // Pagination calculation
  const totalItems = filteredUsers.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage) || 1;
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedUsers = filteredUsers.slice(startIndex, startIndex + itemsPerPage);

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
            placeholder={`Search by ${activeTab.toLowerCase()} name, subject name....`}
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setCurrentPage(1);
            }}
            className="w-full bg-[#F8F9FA] border border-[#E4E7EC] rounded-[8px] pl-11 pr-4 py-2.5 text-sm text-[#101828] placeholder-gray-400 focus:outline-none focus:border-[#E27E36] transition-colors"
          />
        </div>

        {/* Filter Dropdown + Development Legend */}
        <div className="flex items-center gap-3 w-full sm:w-auto relative">
          <div className="relative w-full sm:w-48">
            <button
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="w-full bg-white border border-[#E4E7EC] rounded-[8px] px-4 py-2.5 text-sm text-[#344054] font-medium flex items-center justify-between hover:bg-gray-50 transition-colors focus:outline-none cursor-pointer"
            >
              <span>
                {selectedFilter === "All" ? `All ${activeTab}` : selectedFilter}
              </span>
              <ChevronDown className={`w-4 h-4 text-[#475467] transition-transform duration-200 ${isDropdownOpen ? "rotate-180" : ""}`} />
            </button>

            {isDropdownOpen && (
              <div className="absolute right-0 mt-1.5 w-full bg-white border border-[#F2F4F7] rounded-[8px] shadow-lg py-1 z-20">
                <button
                  onClick={() => handleFilterChange("All")}
                  className={`w-full px-4 py-2 text-left text-sm font-sans hover:bg-gray-50 transition-colors cursor-pointer ${
                    selectedFilter === "All" ? "text-[#E27E36] bg-[#FFF9F5] font-semibold" : "text-[#344054]"
                  }`}
                >
                  All {activeTab}
                </button>
                <button
                  onClick={() => handleFilterChange("Pending")}
                  className={`w-full px-4 py-2 text-left text-sm font-sans hover:bg-gray-50 transition-colors cursor-pointer ${
                    selectedFilter === "Pending" ? "text-[#E27E36] bg-[#FFF9F5] font-semibold" : "text-[#344054]"
                  }`}
                >
                  Pending
                </button>
                <button
                  onClick={() => handleFilterChange("Active")}
                  className={`w-full px-4 py-2 text-left text-sm font-sans hover:bg-gray-50 transition-colors cursor-pointer ${
                    selectedFilter === "Active" ? "text-[#E27E36] bg-[#FFF9F5] font-semibold" : "text-[#344054]"
                  }`}
                >
                  Active
                </button>
                <button
                  onClick={() => handleFilterChange("Suspended")}
                  className={`w-full px-4 py-2 text-left text-sm font-sans hover:bg-gray-50 transition-colors cursor-pointer ${
                    selectedFilter === "Suspended" ? "text-[#E27E36] bg-[#FFF9F5] font-semibold" : "text-[#344054]"
                  }`}
                >
                  Suspended
                </button>
              </div>
            )}
          </div>

          {/* Development tooltip matching screenshot */}
          <div className="relative group hidden md:block">
            <span className="flex h-3 w-3 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#12B76A] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-[#12B76A]"></span>
            </span>

            {/* Floating tooltip */}
            <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-40 w-44 bg-[#101828] border border-[#1F2A37] rounded-[10px] p-3 shadow-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-30">
              <div className="bg-[#12B76A] text-white text-[11px] font-bold px-2 py-0.5 rounded-[4px] w-fit mb-2 font-sans">
                Development
              </div>
              <ul className="text-gray-300 text-xs space-y-1 font-sans">
                <li>1. All {activeTab}</li>
                <li>2. Pending</li>
                <li>3. Active</li>
                <li>4. Suspand</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Table Title */}
      <div>
        <h2 className="text-xl sm:text-2xl font-bold text-[#101828] font-sans">
          {activeTab} Request
        </h2>
      </div>

      {/* Main Table */}
      <StudentAndTeacherManagementTable
        users={paginatedUsers}
        onView={handleView}
        onApprove={handleApprove}
        onReject={handleReject}
        onDelete={handleDelete}
        userType={activeTab}
      />

      {/* Pagination Footer */}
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
      />
    </div>
  );
};

export default ManagementTab;
