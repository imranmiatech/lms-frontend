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
  return (
    <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
      {/* Table Header */}
      <div className="grid grid-cols-[1fr_180px_100px] bg-gray-50 border-b border-gray-200 px-6 py-3">
        <span className="text-[13px] font-medium text-gray-500">
          Student Name
        </span>
        <span className="text-[13px] font-medium text-gray-500">Enrolled</span>
        <span className="text-[13px] font-medium text-gray-500">Action</span>
      </div>

      {/* Table Rows */}
      {STUDENTS.map((student, index) => (
        <div
          key={student.id}
          className={`grid grid-cols-[1fr_180px_100px] items-center px-6 py-4 ${
            index !== STUDENTS.length - 1 ? "border-b border-gray-100" : ""
          }`}
        >
          {/* Student Info */}
          <div className="flex items-center gap-3">
            <img
              src={student.avatar}
              alt={student.name}
              className="w-10 h-10 rounded-full object-cover shrink-0"
            />
            <div>
              <p className="text-[14px] font-semibold text-gray-900">
                {student.name}
              </p>
              <p className="text-[12px] text-gray-400">{student.email}</p>
            </div>
          </div>

          {/* Enrolled Date */}
          <div>
            <p className="text-[14px] text-gray-700">{student.enrolledDate}</p>
            <p className="text-[12px] text-gray-400">{student.enrolledTime}</p>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3">
            <button className="text-[#60A5FA] hover:text-blue-600 transition-colors">
              <MessageSquare size={18} />
            </button>
            <button className="text-[#EF4444] hover:text-red-600 transition-colors">
              <Trash2 size={18} />
            </button>
          </div>
        </div>
      ))}

      {/* Pagination */}
      <div className="flex items-center justify-between px-6 py-4 border-t border-gray-100">
        <span className="text-[13px] text-gray-500">
          Showing 7 to 10 of 35 users
        </span>
        <div className="flex items-center gap-2">
          <button className="border border-gray-200 rounded-lg px-3 py-1.5 text-[13px] text-gray-600 hover:bg-gray-50 transition-colors">
            Previous
          </button>
          {[1, 2, 3].map((page) => (
            <button
              key={page}
              className={`w-8 h-8 rounded-lg text-[13px] font-medium transition-colors ${
                page === 1
                  ? "bg-[#1A3C34] text-white"
                  : "border border-gray-200 text-gray-600 hover:bg-gray-50"
              }`}
            >
              {page}
            </button>
          ))}
          <button className="border border-gray-200 rounded-lg px-3 py-1.5 text-[13px] text-gray-600 hover:bg-gray-50 transition-colors">
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
