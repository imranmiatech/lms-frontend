import React, { useState, useMemo } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Trash2, ArrowLeft } from "lucide-react";
import Swal from "sweetalert2";
import { initialGroupClasses, GroupClassItem, EnrolledStudent } from "@/data/groupClassesData";

const GroupClassDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  // Load the mock classes from state so they can be modified dynamically (e.g. deleting students)
  const [classes, setClasses] = useState<GroupClassItem[]>(initialGroupClasses);

  // Retrieve the current course by ID
  const classItem = useMemo(() => {
    return classes.find((c) => c.id === id) || null;
  }, [classes, id]);

  // Pagination state for students table (7 items per page to match layout)
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 7;

  // Handle removing a student from the group class
  const handleRemoveStudent = (studentId: string, studentName: string) => {
    if (!classItem) return;

    Swal.fire({
      title: "Remove Student?",
      text: `Are you sure you want to remove "${studentName}" from this group class?`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#EF4444",
      cancelButtonColor: "#4B5563",
      confirmButtonText: "Yes, remove",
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
        // Calculate updated student count and proportional revenue
        const updatedStudents = classItem.enrolledStudents.filter((s) => s.id !== studentId);
        const newStudentCount = updatedStudents.length;
        
        // Dynamic revenue decrement: subtract the proportional average revenue per student
        const averagePerStudent = classItem.studentCount > 0 ? Math.round(classItem.revenue / classItem.studentCount) : 0;
        const newRevenue = Math.max(0, classItem.revenue - averagePerStudent);

        // Update classes state
        setClasses((prevClasses) =>
          prevClasses.map((c) =>
            c.id === classItem.id
              ? {
                  ...c,
                  enrolledStudents: updatedStudents,
                  studentCount: newStudentCount,
                  revenue: newRevenue,
                }
              : c
          )
        );

        // Adjust pagination page if last item on page was deleted
        const newTotalPages = Math.ceil(newStudentCount / itemsPerPage) || 1;
        if (currentPage > newTotalPages) {
          setCurrentPage(newTotalPages);
        }

        Swal.fire({
          title: "Removed!",
          text: `"${studentName}" has been removed from the class.`,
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

  if (!classItem) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh] space-y-4">
        <p className="text-gray-500 font-sans font-medium text-lg">Group Class not found.</p>
        <button
          onClick={() => navigate("/admin-dashboard/group-class")}
          className="flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-[#124E66] rounded-lg hover:bg-[#0F3F52] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to list
        </button>
      </div>
    );
  }

  // Pagination calculations
  const totalStudents = classItem.enrolledStudents.length;
  const totalPages = Math.ceil(totalStudents / itemsPerPage) || 1;
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedStudents = classItem.enrolledStudents.slice(startIndex, startIndex + itemsPerPage);

  const displayStart = totalStudents === 0 ? 0 : startIndex + 1;
  const displayEnd = Math.min(startIndex + itemsPerPage, totalStudents);

  return (
    <div className="space-y-8 max-w-6xl mx-auto px-4 md:px-0 py-6">
      
      {/* Back button */}
      <div>
        <button
          onClick={() => navigate("/admin-dashboard/group-class")}
          className="flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-800 transition-colors select-none group font-sans"
        >
          <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-0.5" />
          Back to the course
        </button>
      </div>

      {/* Course Header Banner */}
      <div className="flex flex-col md:flex-row gap-6 items-start">
        {classItem.courseImage && (
          <img
            src={classItem.courseImage}
            alt={classItem.courseName}
            className="w-24 h-24 md:w-32 md:h-32 object-cover rounded-2xl shadow-sm border border-gray-150 shrink-0"
          />
        )}
        <div className="space-y-3">
          <h1 className="text-2xl md:text-3.5xl font-bold text-gray-900 font-sans tracking-tight leading-tight">
            {classItem.courseName}
          </h1>
          <p className="text-[#555] text-sm md:text-base leading-relaxed max-w-4xl font-sans">
            {classItem.courseDescription}
          </p>
        </div>
      </div>

      {/* Summary Cards Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Instructor Card */}
        <div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-[0px_1px_3px_0px_rgba(16,24,40,0.05)] flex items-start gap-4">
          <img
            src={classItem.teacherImage}
            alt={classItem.teacherName}
            className="w-14 h-14 rounded-xl object-cover border border-gray-100"
          />
          <div className="space-y-1">
            <div className="flex items-center gap-1.5">
              <h3 className="font-bold text-gray-900 font-sans">{classItem.teacherName}</h3>
              {/* Verified Blue Checkmark Badge */}
              <span className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-blue-500 text-white text-[9px] font-extrabold select-none">
                ✓
              </span>
            </div>
            <p className="text-xs text-gray-500 leading-relaxed font-sans">
              {classItem.teacherBio}
            </p>
          </div>
        </div>

        {/* Enrolled Students Count Card */}
        <div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-[0px_1px_3px_0px_rgba(16,24,40,0.05)] space-y-2">
          <p className="text-sm font-semibold text-gray-600 font-sans">Enrolled Students</p>
          <p className="text-3xl md:text-4xl font-bold text-orange-500 font-sans">
            {classItem.studentCount}
          </p>
        </div>

        {/* Total Revenue Card */}
        <div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-[0px_1px_3px_0px_rgba(16,24,40,0.05)] space-y-2">
          <p className="text-sm font-semibold text-gray-600 font-sans">Total Revenue</p>
          <p className="text-3xl md:text-4xl font-bold text-emerald-500 font-sans">
            ${classItem.revenue.toLocaleString()}
          </p>
        </div>

      </div>

      {/* Enrolled Students Section */}
      <div className="space-y-4">
        <h2 className="text-xl md:text-2xl font-bold text-gray-900 font-sans tracking-tight">
          Enrolled Student
        </h2>

        {/* Students Table */}
        <div className="bg-white border border-gray-100 rounded-2xl shadow-[0px_1px_3px_0px_rgba(16,24,40,0.05)] overflow-hidden">
          <div className="overflow-x-auto student-table-scroll">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="bg-[#EAEAEA] border-b border-gray-100">
                  <th className="px-6 py-4 text-sm font-semibold text-gray-700 font-sans whitespace-nowrap">
                    Student Name
                  </th>
                  <th className="px-6 py-4 text-sm font-semibold text-gray-700 font-sans whitespace-nowrap">
                    Enrolled
                  </th>
                  <th className="px-6 py-4 text-sm font-semibold text-gray-700 font-sans whitespace-nowrap text-center">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {paginatedStudents.length === 0 ? (
                  <tr>
                    <td colSpan={3} className="px-6 py-12 text-center text-gray-500 font-sans">
                      No students are currently enrolled.
                    </td>
                  </tr>
                ) : (
                  paginatedStudents.map((student) => (
                    <tr
                      key={student.id}
                      className="hover:bg-gray-50/50 transition-colors duration-150"
                    >
                      {/* Student avatar, name & email */}
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center gap-3">
                          <img
                            src={student.image}
                            alt={student.name}
                            className="w-10 h-10 rounded-full object-cover border border-gray-100"
                          />
                          <div className="flex flex-col">
                            <span className="font-semibold text-gray-900 text-[14.5px] font-sans leading-tight">
                              {student.name}
                            </span>
                            <span className="text-xs text-gray-500 font-sans mt-0.5">
                              {student.email}
                            </span>
                          </div>
                        </div>
                      </td>

                      {/* Enrolled Date & Time */}
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex flex-col font-sans">
                          <span className="text-sm font-medium text-gray-900">{student.enrolledDate}</span>
                          <span className="text-xs text-gray-400 mt-0.5">{student.enrolledTime}</span>
                        </div>
                      </td>

                      {/* Action Button */}
                      <td className="px-6 py-4 text-center whitespace-nowrap text-sm">
                        <button
                          onClick={() => handleRemoveStudent(student.id, student.name)}
                          className="p-1.5 hover:bg-rose-50 rounded-lg text-rose-500 transition-colors cursor-pointer"
                          title="Remove student"
                        >
                          <Trash2 className="w-4.5 h-4.5" />
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Pagination Controls */}
        {totalStudents > 0 && (
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white border border-gray-100 rounded-xl p-4 shadow-[0px_1px_3px_0px_rgba(16,24,40,0.05)]">
            
            <span className="text-sm text-gray-500 font-sans">
              Showing {displayStart} to {displayEnd} of {totalStudents} users
            </span>

            <div className="flex items-center gap-2">
              
              {/* Previous page button */}
              <button
                onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
                disabled={currentPage === 1}
                className="border border-[#D0D5DD] px-3.5 py-1.5 rounded-lg text-sm font-semibold text-gray-700 bg-white hover:bg-gray-50 transition-colors cursor-pointer select-none disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Previous
              </button>

              {/* Page Number Buttons */}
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

              {/* Next page button */}
              <button
                onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
                disabled={currentPage === totalPages}
                className="border border-[#D0D5DD] px-3.5 py-1.5 rounded-lg text-sm font-semibold text-gray-700 bg-white hover:bg-gray-50 transition-colors cursor-pointer select-none disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Next
              </button>

            </div>

          </div>
        )}

      </div>

    </div>
  );
};

export default GroupClassDetails;
