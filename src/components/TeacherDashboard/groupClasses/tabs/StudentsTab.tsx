import { useState } from "react";
import { MessageSquare, Trash2, Loader2, AlertCircle } from "lucide-react";
import {
  useGetClassStudentsQuery,
  useDeleteEnrolledStudentMutation,
} from "../../../../redux/features/TeacherDashApi/GroupClass/classApi";
import type { Student } from "../../../../redux/features/TeacherDashApi/GroupClass/classTypes";
import toast from "react-hot-toast";

interface StudentsTabProps {
  courseId: string;
}

function getInitials(name?: string): string {
  if (!name) return "U";
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

export default function StudentsTab({ courseId }: StudentsTabProps) {
  const [currentPage, setCurrentPage] = useState(1);
  const [search] = useState("");
  const [deletingStudentId, setDeletingStudentId] = useState<string | null>(
    null,
  );

  const itemsPerPage = 5;

  const { data, isLoading, isError } = useGetClassStudentsQuery({
    courseId,
    page: currentPage,
    limit: itemsPerPage,
    search: search || undefined,
  });

  const [deleteStudent] = useDeleteEnrolledStudentMutation();

  const students: Student[] = data?.data ?? [];
  const meta = data?.meta;
  const totalPages = meta?.totalPages ?? 1;

  const getPageNumbers = () =>
    Array.from({ length: totalPages }, (_, i) => i + 1);

  const confirmDelete = async () => {
    if (!deletingStudentId) return;
    try {
      await deleteStudent({ courseId, studentId: deletingStudentId }).unwrap();
      toast.success("Student removed successfully");
    } catch {
      toast.error("Failed to remove student");
    } finally {
      setDeletingStudentId(null);
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-16 text-gray-400">
        <Loader2 size={24} className="animate-spin mr-2" />
        <span className="text-sm">Loading students...</span>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="text-center py-16 text-red-400 text-sm">
        Failed to load students. Please try again.
      </div>
    );
  }

  return (
    <div className="w-full">
      {/* Table Box */}
      <div className="w-full overflow-x-auto bg-white rounded-2xl shadow-sm border border-gray-200">
        <table className="min-w-[800px] w-full text-left border-collapse">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-4 text-[13px] font-medium text-gray-500 uppercase tracking-wider">
                Student Name
              </th>
              <th className="px-6 py-4 text-[13px] font-medium text-gray-500 uppercase tracking-wider">
                Enrolled
              </th>
              <th className="px-6 py-4 text-[13px] font-medium text-gray-500 uppercase tracking-wider text-right">
                Action
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {students.length === 0 && (
              <tr>
                <td
                  colSpan={3}
                  className="text-center py-16 text-gray-400 text-sm italic"
                >
                  No students enrolled yet.
                </td>
              </tr>
            )}
            {students.map((student) => (
              <tr
                key={student.enrollmentId || student.studentId}
                className="hover:bg-gray-50/50 transition-colors"
              >
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    {student.studentImage ? (
                      <img
                        src={student.studentImage}
                        alt={student.studentName}
                        className="w-10 h-10 rounded-full object-cover shrink-0"
                      />
                    ) : (
                      <div className="w-10 h-10 rounded-full bg-[#1A3C34] text-white flex items-center justify-center text-[13px] font-bold shrink-0">
                        {getInitials(student.studentName)}
                      </div>
                    )}
                    <div className="min-w-0">
                      <p className="text-[14px] font-semibold text-gray-900 truncate">
                        {student.studentName}
                      </p>
                      <p className="text-[12px] text-gray-400 truncate">
                        {student.studentEmail}
                      </p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <p className="text-[14px] text-gray-700">
                    {student.enrolled ? new Date(student.enrolled).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) : "—"}
                  </p>
                  <p className="text-[12px] text-gray-400">
                    {student.enrolled ? new Date(student.enrolled).toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" }) : "—"}
                  </p>
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex items-center justify-end gap-3">
                    <button className="text-[#60A5FA] hover:text-blue-600 transition-colors p-1.5 rounded-lg hover:bg-blue-50 cursor-pointer">
                      <MessageSquare size={18} />
                    </button>
                    <button
                      onClick={() => setDeletingStudentId(student.studentId)}
                      className="text-[#EF4444] hover:text-red-600 transition-colors p-1.5 rounded-lg hover:bg-red-50 cursor-pointer"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex flex-col sm:flex-row items-center justify-between mt-5 gap-4 px-1">
        <span className="text-[12px] sm:text-[13px] text-gray-500">
          Showing {meta?.from ?? 0} to {meta?.to ?? 0} of {meta?.total ?? 0}{" "}
          students
        </span>

        {totalPages > 1 && (
          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
              disabled={!meta?.hasPreviousPage}
              className="border border-gray-200 rounded-lg px-2 py-1.5 sm:px-3 sm:py-2 text-[11px] sm:text-[13px] text-gray-600 font-medium hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Prev
            </button>
            {getPageNumbers().map((page) => (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`w-7 h-7 sm:w-9 sm:h-9 rounded-lg text-[11px] sm:text-[13px] font-medium transition-colors cursor-pointer ${
                  page === currentPage
                    ? "bg-[#1A3C34] text-white"
                    : "border border-gray-200 text-gray-600 hover:bg-gray-50"
                }`}
              >
                {page}
              </button>
            ))}
            <button
              onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
              disabled={!meta?.hasNextPage}
              className="border border-gray-200 rounded-lg px-2 py-1.5 sm:px-3 sm:py-2 text-[11px] sm:text-[13px] text-gray-600 font-medium hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Next
            </button>
          </div>
        )}
      </div>

      {/* Delete Confirmation Modal */}
      {deletingStudentId !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={() => setDeletingStudentId(null)}
          />
          <div className="relative bg-white rounded-2xl shadow-xl p-6 w-full max-w-xs text-center">
            <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-red-100 text-red-600 mb-4">
              <AlertCircle size={24} />
            </div>
            <h3 className="text-lg font-bold text-gray-900">Remove Student?</h3>
            <p className="text-gray-500 text-sm mt-2">
              This student will be removed from the course. This action cannot
              be undone.
            </p>
            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setDeletingStudentId(null)}
                className="flex-1 px-4 py-2 border border-gray-200 rounded-xl text-gray-600 font-medium cursor-pointer hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={confirmDelete}
                className="flex-1 px-4 py-2 bg-red-600 text-white rounded-xl font-medium cursor-pointer hover:bg-red-700"
              >
                Remove
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
