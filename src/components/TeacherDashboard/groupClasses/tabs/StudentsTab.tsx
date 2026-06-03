import { useState } from "react";
import { MessageSquare, Trash2 } from "lucide-react";

interface Student {
  id: number;
  name: string;
  email: string;
  enrolledDate: string;
  enrolledTime: string;
  avatar: string;
}

const STUDENTS: Student[] = [
  {
    id: 1,
    name: "Albert Flores",
    email: "georgia.young@example.com",
    enrolledDate: "May 20, 2026",
    enrolledTime: "10:41 pm",
    avatar: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    id: 2,
    name: "Jacob Jones",
    email: "nathan.roberts@example.com",
    enrolledDate: "Jun 1, 2026",
    enrolledTime: "05:49 pm",
    avatar: "https://randomuser.me/api/portraits/men/44.jpg",
  },
  {
    id: 3,
    name: "Floyd Miles",
    email: "debra.holt@example.com",
    enrolledDate: "Jan 19, 2026",
    enrolledTime: "11:23 pm",
    avatar: "https://randomuser.me/api/portraits/women/65.jpg",
  },
  {
    id: 4,
    name: "Robert Fox",
    email: "sara.cruz@example.com",
    enrolledDate: "Jan 19, 2026",
    enrolledTime: "06:41 pm",
    avatar: "https://randomuser.me/api/portraits/men/75.jpg",
  },
  {
    id: 5,
    name: "Darlene Robertson",
    email: "michelle.rivera@example.com",
    enrolledDate: "Jan 24, 2026",
    enrolledTime: "07:40 am",
    avatar: "https://randomuser.me/api/portraits/women/26.jpg",
  },
  {
    id: 6,
    name: "Leslie Alexander",
    email: "alma.lawson@example.com",
    enrolledDate: "Jan 24, 2026",
    enrolledTime: "11:49 pm",
    avatar: "https://randomuser.me/api/portraits/women/48.jpg",
  },
  {
    id: 7,
    name: "Savannah Nguyen",
    email: "michael.mitc@example.com",
    enrolledDate: "Jan 19, 2026",
    enrolledTime: "05:51 am",
    avatar: "https://randomuser.me/api/portraits/women/90.jpg",
  },
];

export default function StudentsTab() {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5; // ৫টির বেশি ডাটা থাকলে ২য় পেজে যাবে

  // Pagination Logic
  const totalPages = Math.ceil(STUDENTS.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentStudents = STUDENTS.slice(startIndex, startIndex + itemsPerPage);

  const getPageNumbers = () => {
    const pages = [];
    for (let i = 1; i <= totalPages; i++) pages.push(i);
    return pages;
  };

  return (
    <div className="w-full">
      {/* Table Box with Scrollbar */}
      <div className="w-full overflow-x-auto bg-white rounded-2xl shadow-sm border border-gray-200">
        <table className="min-w-[800px] w-full text-left border-collapse">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-4 text-[13px] font-medium text-gray-500 uppercase tracking-wider">
                Student Name
              </th>
              {/* এখানে pl-20 যোগ করা হয়েছে যাতে লেখাটি ডানদিকে সরে যায় */}
              <th className="px-6 py-4 pl-100 text-[13px] font-medium text-gray-500 uppercase tracking-wider">
                Enrolled
              </th>
              <th className="px-6 py-4 text-[13px] font-medium text-gray-500 uppercase tracking-wider text-right">
                Action
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {currentStudents.map((student) => (
              <tr
                key={student.id}
                className="hover:bg-gray-50/50 transition-colors"
              >
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <img
                      src={student.avatar}
                      alt={student.name}
                      className="w-10 h-10 rounded-full object-cover shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="text-[14px] font-semibold text-gray-900 truncate">
                        {student.name}
                      </p>
                      <p className="text-[12px] text-gray-400 truncate">
                        {student.email}
                      </p>
                    </div>
                  </div>
                </td>
                {/* এখানেও pl-20 যোগ করা হয়েছে হেডার এর সাথে সামঞ্জস্য রাখতে */}
                <td className="px-6 py-4 pl-100">
                  <p className="text-[14px] text-gray-700">
                    {student.enrolledDate}
                  </p>
                  <p className="text-[12px] text-gray-400">
                    {student.enrolledTime}
                  </p>
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex items-center justify-end gap-3">
                    <button className="text-[#60A5FA] hover:text-blue-600 transition-colors p-1.5 rounded-lg hover:bg-blue-50">
                      <MessageSquare size={18} />
                    </button>
                    <button className="text-[#EF4444] hover:text-red-600 transition-colors p-1.5 rounded-lg hover:bg-red-50">
                      <Trash2 size={18} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination (Box এর বাইরে) */}
      <div className="flex flex-col sm:flex-row items-center justify-between mt-5 gap-4 px-1">
        <span className="text-[12px] sm:text-[13px] text-gray-500">
          Showing {startIndex + 1} to{" "}
          {Math.min(startIndex + itemsPerPage, STUDENTS.length)} of{" "}
          {STUDENTS.length} users
        </span>

        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* Previous Button - Responsive size */}
          <button
            onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
            className="border border-gray-200 rounded-lg px-2 py-1.5 sm:px-3 sm:py-2 text-[11px] sm:text-[13px] text-gray-600 font-medium hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Prev
          </button>

          {/* Dynamic Page Numbers */}
          {getPageNumbers().map((page) => (
            <button
              key={page}
              onClick={() => setCurrentPage(page)}
              className={`w-7 h-7 sm:w-9 sm:h-9 rounded-lg text-[11px] sm:text-[13px] font-medium transition-colors ${
                page === currentPage
                  ? "bg-[#1A3C34] text-white"
                  : "border border-gray-200 text-gray-600 hover:bg-gray-50"
              }`}
            >
              {page}
            </button>
          ))}

          {/* Next Button - Responsive size */}
          <button
            onClick={() =>
              setCurrentPage((prev) => Math.min(prev + 1, totalPages))
            }
            disabled={currentPage === totalPages}
            className="border border-gray-200 rounded-lg px-2 py-1.5 sm:px-3 sm:py-2 text-[11px] sm:text-[13px] text-gray-600 font-medium hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
