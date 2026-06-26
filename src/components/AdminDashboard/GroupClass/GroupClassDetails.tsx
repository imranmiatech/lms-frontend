import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Trash2, ArrowLeft, Loader2, BookOpen, Calendar, Clock } from "lucide-react";
import Swal from "sweetalert2";
import {
  useGetGroupClassDetailsQuery,
  useRemoveStudentFromGroupClassMutation,
} from "@/redux/features/admin/adminGroupClass/adminGroupClassApi";

const GroupClassDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  // Pagination state for students list
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 7;

  // API details query
  const { data, isLoading, error } = useGetGroupClassDetailsQuery({
    courseId: id || "",
    page: currentPage,
    limit: itemsPerPage,
  });

  const [removeStudent, { isLoading: isRemoving }] =
    useRemoveStudentFromGroupClassMutation();

  const details = data?.data;
  const course = details?.course;
  const teacher = details?.teacher;
  const cards = details?.cards;
  const lessons = details?.lessons || [];
  const enrolledStudents = details?.enrolledStudents || [];
  const meta = details?.meta;

  const handleRemoveStudent = (studentId: string, studentName: string) => {
    if (!id) return;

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
        confirmButton:
          "rounded-lg font-semibold text-sm px-4 py-2 hover:opacity-90",
        cancelButton:
          "rounded-lg font-semibold text-sm px-4 py-2 hover:bg-gray-100",
      },
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await removeStudent({ courseId: id, studentId }).unwrap();
          Swal.fire({
            title: "Removed!",
            text: `"${studentName}" has been removed from the class.`,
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
            text: err?.data?.message || "Failed to remove the student.",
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

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh] space-y-4">
        <Loader2 className="w-10 h-10 text-[#124E66] animate-spin" />
        <p className="text-gray-500 font-sans font-medium">Loading group class details...</p>
      </div>
    );
  }

  if (error || !course) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh] space-y-4">
        <p className="text-rose-500 font-sans font-medium text-lg">
          Failed to load group class or class not found.
        </p>
        <button
          onClick={() => navigate("/admin-dashboard/group-class")}
          className="flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-[#132B25] rounded-lg hover:bg-[#0F3F52] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to list
        </button>
      </div>
    );
  }

  // Pagination meta helpers
  const totalStudents = meta?.total ?? 0;
  const totalPages = meta?.totalPages ?? 1;
  const displayStart = meta?.from ?? 0;
  const displayEnd = meta?.to ?? 0;
  const showingLabel = meta?.showingLabel || `Showing ${displayStart} to ${displayEnd} of ${totalStudents} users`;

  // Status Badge Class Helper for Lessons
  const getLessonStatusClass = (status: string) => {
    const normalized = status.toLowerCase();
    switch (normalized) {
      case "live":
      case "active":
        return "text-[#10B981] bg-[#ECFDF5] border border-[#D1FADF]";
      case "completed":
        return "text-gray-600 bg-gray-50 border border-gray-200";
      default:
        return "text-amber-600 bg-amber-50 border border-amber-255";
    }
  };

  return (
    <div className="space-y-8 w-full mx-auto px-4 md:px-0 py-6">
      {/* Back button */}
      <div>
        <button
          onClick={() => navigate("/admin-dashboard/group-class")}
          className="flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-800 transition-colors select-none group font-sans cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-0.5" />
          Back to list
        </button>
      </div>

      {/* Course Header Banner */}
      <div className="flex flex-col md:flex-row gap-6 items-start">
        {course.image && (
          <img
            src={course.image}
            alt={course.title}
            className="w-24 h-24 md:w-32 md:h-32 object-cover rounded-2xl shadow-sm border border-gray-150 shrink-0"
          />
        )}
        <div className="space-y-3">
          <h1 className="text-2xl md:text-3.5xl font-bold text-gray-900 font-sans tracking-tight leading-tight">
            {course.title}
          </h1>
          <p className="text-[#555] text-sm md:text-base leading-relaxed max-w-4xl font-sans">
            {course.description}
          </p>
        </div>
      </div>

      {/* Summary Cards Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Instructor Card */}
        <div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-[0px_1px_3px_0px_rgba(16,24,40,0.05)] flex items-start gap-4">
          <div className="w-14 h-14 rounded-xl border border-gray-100 bg-[#F4F6F8] flex items-center justify-center text-[#124E66] font-bold text-lg uppercase shrink-0">
            {teacher?.name?.substring(0, 2) || "TR"}
          </div>
          <div className="space-y-1">
            <div className="flex items-center gap-1.5">
              <h3 className="font-bold text-gray-900 font-sans">
                {teacher?.name || "Teacher"}
              </h3>
              <span className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-blue-500 text-white text-[9px] font-extrabold select-none">
                ✓
              </span>
            </div>
            <p className="text-sm text-gray-500 leading-relaxed font-sans truncate max-w-[200px]">
              {teacher?.email || "No email provided"}
            </p>
            <p className="text-[11px] text-gray-400 font-sans italic">
              Language: {course.language || "English"}
            </p>
          </div>
        </div>

        {/* Enrolled Students Count Card */}
        <div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-[0px_1px_3px_0px_rgba(16,24,40,0.05)] space-y-2">
          <p className="text-sm font-semibold text-gray-600 font-sans">Enrolled Students</p>
          <p className="text-3xl md:text-4xl font-bold text-orange-500 font-sans">
            {cards?.enrolledStudents?.label || "0"}
          </p>
        </div>

        {/* Total Revenue Card */}
        <div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-[0px_1px_3px_0px_rgba(16,24,40,0.05)] space-y-2">
          <p className="text-sm font-semibold text-gray-600 font-sans">Total Revenue</p>
          <p className="text-3xl md:text-4xl font-bold text-emerald-500 font-sans">
            {cards?.totalRevenue?.label || "$0"}
          </p>
        </div>
      </div>

      {/* Split Grid for Enrolled Students (left) and Lessons (right) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Enrolled Students (2/3 width) */}
        <div className="lg:col-span-2 space-y-4">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 font-sans tracking-tight">
            Enrolled Students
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
                  {enrolledStudents.length === 0 ? (
                    <tr>
                      <td colSpan={3} className="px-6 py-12 text-center text-gray-500 font-sans">
                        No students are currently enrolled.
                      </td>
                    </tr>
                  ) : (
                    enrolledStudents.map((item) => {
                      const studentId = item.studentId || item.id;
                      const studentName = item.student?.name || item.name || "Unknown Student";
                      const studentEmail = item.student?.email || item.email || "";
                      const studentImage =
                        item.student?.avatarUrl ||
                        item.student?.image ||
                        item.image ||
                        item.avatar ||
                        "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100";

                      const enrolledDate =
                        item.enrolledDate ||
                        (item.createdAt
                          ? new Date(item.createdAt).toLocaleDateString("en-US", {
                              month: "short",
                              day: "numeric",
                              year: "numeric",
                            })
                          : "N/A");

                      const enrolledTime =
                        item.enrolledTime ||
                        (item.createdAt
                          ? new Date(item.createdAt).toLocaleTimeString("en-US", {
                              hour: "2-digit",
                              minute: "2-digit",
                              hour12: true,
                            })
                          : "");

                      return (
                        <tr
                          key={studentId}
                          className="hover:bg-gray-50/50 transition-colors duration-150"
                        >
                          {/* Student avatar, name & email */}
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center gap-3">
                              <img
                                src={studentImage}
                                alt={studentName}
                                className="w-10 h-10 rounded-full object-cover border border-gray-100"
                              />
                              <div className="flex flex-col">
                                <span className="font-semibold text-gray-900 text-[14.5px] font-sans leading-tight">
                                  {studentName}
                                </span>
                                <span className="text-sm text-gray-500 font-sans mt-0.5">
                                  {studentEmail}
                                </span>
                              </div>
                            </div>
                          </td>

                          {/* Enrolled Date & Time */}
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex flex-col font-sans">
                              <span className="text-sm font-medium text-gray-900">
                                {enrolledDate}
                              </span>
                              <span className="text-sm text-gray-400 mt-0.5">
                                {enrolledTime}
                              </span>
                            </div>
                          </td>

                          {/* Action Button */}
                          <td className="px-6 py-4 text-center whitespace-nowrap text-sm">
                            <button
                              onClick={() => handleRemoveStudent(studentId, studentName)}
                              disabled={isRemoving}
                              className="p-1.5 hover:bg-rose-50 rounded-lg text-rose-500 transition-colors cursor-pointer disabled:opacity-50"
                              title="Remove student"
                            >
                              <Trash2 className="w-4.5 h-4.5" />
                            </button>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Pagination Controls */}
          {totalStudents > 0 && (
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white border border-gray-100 rounded-xl p-4 shadow-[0px_1px_3px_0px_rgba(16,24,40,0.05)]">
              <span className="text-sm text-gray-500 font-sans">{showingLabel}</span>

              <div className="flex items-center gap-2">
                {/* Previous page button */}
                <button
                  onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
                  disabled={currentPage === 1 || !meta?.hasPreviousPage}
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
                  disabled={currentPage === totalPages || !meta?.hasNextPage}
                  className="border border-[#D0D5DD] px-3.5 py-1.5 rounded-lg text-sm font-semibold text-gray-700 bg-white hover:bg-gray-50 transition-colors cursor-pointer select-none disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Next
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Right Column: Lessons Schedule (1/3 width) */}
        <div className="space-y-4">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 font-sans tracking-tight">
            Lessons Schedule
          </h2>

          <div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-[0px_1px_3px_0px_rgba(16,24,40,0.05)] space-y-4">
            {lessons.length === 0 ? (
              <div className="text-center py-8 text-gray-500 text-sm font-sans flex flex-col items-center justify-center gap-2">
                <BookOpen className="w-8 h-8 text-gray-300" />
                <span>No lessons scheduled yet.</span>
              </div>
            ) : (
              <div className="space-y-4">
                {lessons.map((lesson) => {
                  const lessonDate = new Date(lesson.date).toLocaleDateString("en-US", {
                    weekday: "short",
                    month: "short",
                    day: "numeric",
                  });
                  return (
                    <div
                      key={lesson.index}
                      className="border-b border-gray-100 pb-3 last:border-0 last:pb-0"
                    >
                      <div className="flex justify-between items-start">
                        <div className="space-y-1">
                          <h4 className="font-semibold text-gray-900 text-sm font-sans">
                            {lesson.index + 1}. {lesson.title}
                          </h4>
                          <div className="flex flex-col gap-0.5 text-sm text-gray-500 font-sans">
                            <span className="flex items-center gap-1.5">
                              <Calendar className="w-3.5 h-3.5 text-gray-400" />
                              {lessonDate}
                            </span>
                            <span className="flex items-center gap-1.5">
                              <Clock className="w-3.5 h-3.5 text-gray-400" />
                              {lesson.time}
                            </span>
                          </div>
                        </div>

                        <span
                          className={`inline-flex items-center px-2 py-0.5 text-[11px] font-semibold rounded-full font-sans border ${getLessonStatusClass(
                            lesson.status
                          )}`}
                        >
                          {lesson.status}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default GroupClassDetails;
