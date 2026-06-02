import { useState } from "react"; // useState ইম্পোর্ট করা হয়েছে
import { Eye, Pencil, Trash2 } from "lucide-react"; // X আইকন যোগ করা হয়েছে
import type { Lesson } from "@/pages/teacher/PrivateLessonsPage";
import StatusBadge from "../privateLesson/StatusBadge";

interface PrivateLessonsTableProps {
  lessons: Lesson[];
}

export default function PrivateLessonsTable({
  lessons,
}: PrivateLessonsTableProps) {
  // পপ-আপ স্টেট
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);

  const closeConfirmModal = () => setSelectedLesson(null);

  const handleJoinConfirm = () => {
    if (selectedLesson) {
      console.log("Joining lesson:", selectedLesson.id);
      // এখানে জয়েন করার লজিক লিখতে পারেন
      closeConfirmModal();
    }
  };

  return (
    <div className="w-full">
      <div className="w-full overflow-x-auto bg-white rounded-2xl shadow-sm border border-gray-100">
        <table className="w-full text-sm" style={{ minWidth: "700px" }}>
          <thead>
            <tr className="bg-[#F9FAFB] border-b border-gray-100">
              <th className="text-left px-4 sm:px-6 py-3 sm:py-4 text-[11px] sm:text-[13px] font-semibold text-gray-500 whitespace-nowrap">
                User Name
              </th>
              <th className="text-left px-4 py-3 sm:py-4 text-[11px] sm:text-[13px] font-semibold text-gray-500 whitespace-nowrap">
                Lessons
              </th>
              <th className="text-left px-4 py-3 sm:py-4 text-[11px] sm:text-[13px] font-semibold text-gray-500 whitespace-nowrap">
                Date &amp; Time
              </th>
              <th className="text-left px-4 py-3 sm:py-4 text-[11px] sm:text-[13px] font-semibold text-gray-500 whitespace-nowrap">
                Duration
              </th>
              <th className="text-left px-4 py-3 sm:py-4 text-[11px] sm:text-[13px] font-semibold text-gray-500 whitespace-nowrap">
                Status
              </th>
              <th className="text-left px-4 py-3 sm:py-4 text-[11px] sm:text-[13px] font-semibold text-gray-500 whitespace-nowrap">
                Action
              </th>
            </tr>
          </thead>
          <tbody>
            {lessons.length === 0 ? (
              <tr>
                <td
                  colSpan={6}
                  className="text-center py-12 text-[13px] sm:text-[14px] text-gray-400"
                >
                  No lessons found.
                </td>
              </tr>
            ) : (
              lessons.map((lesson, index) => (
                <tr
                  key={lesson.id}
                  className={`border-b border-gray-100 hover:bg-[#FAFBFC] transition-colors ${
                    index === lessons.length - 1 ? "border-b-0" : ""
                  }`}
                >
                  <td className="px-4 sm:px-6 py-3 sm:py-4">
                    <div>
                      <p className="text-[12px] sm:text-[14px] font-semibold text-gray-900 leading-tight whitespace-nowrap">
                        {lesson.userName}
                      </p>
                      <p className="text-[11px] sm:text-[12px] text-gray-400 mt-0.5 leading-tight">
                        {lesson.email}
                      </p>
                    </div>
                  </td>

                  <td className="px-4 py-3 sm:py-4">
                    <div>
                      <p className="text-[12px] sm:text-[14px] font-medium text-gray-800 leading-tight whitespace-nowrap">
                        {lesson.lessonName}
                      </p>
                      <p className="text-[11px] sm:text-[12px] text-gray-400 mt-0.5 leading-tight">
                        {lesson.lessonType}
                      </p>
                    </div>
                  </td>

                  <td className="px-4 py-3 sm:py-4">
                    <div>
                      <p className="text-[12px] sm:text-[14px] font-medium text-gray-800 leading-tight whitespace-nowrap">
                        {lesson.date}
                      </p>
                      <p className="text-[11px] sm:text-[12px] text-gray-400 mt-0.5 leading-tight">
                        {lesson.time}
                      </p>
                    </div>
                  </td>

                  <td className="px-4 py-3 sm:py-4">
                    <span className="text-[12px] sm:text-[14px] font-medium text-gray-800 whitespace-nowrap">
                      {lesson.duration}
                    </span>
                  </td>

                  <td className="px-4 py-3 sm:py-4">
                    <StatusBadge
                      status={lesson.status}
                      isLive={lesson.isLive}
                    />
                  </td>

                  <td className="px-4 py-3 sm:py-4">
                    <div className="flex items-center gap-1.5 sm:gap-2">
                      <button
                        title="View"
                        className="cursor-pointer text-gray-400 hover:text-gray-600 transition-colors p-1 rounded-lg hover:bg-gray-100"
                      >
                        <Eye size={16} strokeWidth={1.75} />
                      </button>
                      <button
                        title="Edit"
                        className="cursor-pointer text-blue-400 hover:text-blue-600 transition-colors p-1 rounded-lg hover:bg-blue-50"
                      >
                        <Pencil size={15} strokeWidth={1.75} />
                      </button>
                      <button
                        title="Delete"
                        className="cursor-pointer text-red-400 hover:text-red-600 transition-colors p-1 rounded-lg hover:bg-red-50"
                      >
                        <Trash2 size={15} strokeWidth={1.75} />
                      </button>
                      {lesson.isLive && (
                        <button
                          onClick={() => setSelectedLesson(lesson)} // পপ-আপ ট্রিগার
                          className="ml-1 bg-[#F97316] hover:bg-[#ea6c0c] text-white text-[11px] sm:text-[13px] font-semibold px-3 sm:px-5 py-1.5 sm:py-2 rounded-xl cursor-pointer transition-colors whitespace-nowrap"
                        >
                          Join
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Want to Join Pop-up Modal */}
      {selectedLesson && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-sm overflow-hidden animate-in fade-in zoom-in duration-200">
            <div className="p-6 text-center">
              <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-orange-100 mb-4">
                <div className="h-3 w-3 rounded-full bg-orange-500 animate-pulse"></div>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">
                Want to join this lesson?
              </h3>
              <p className="text-sm text-gray-500 mb-6">
                You are about to join the live session for <br />
                <span className="font-semibold text-gray-700">
                  {selectedLesson.lessonName}
                </span>
              </p>

              <div className="flex gap-3">
                <button
                  onClick={closeConfirmModal}
                  className="flex-1 px-4 py-2.5 border border-gray-200 text-gray-600 text-sm font-semibold rounded-xl hover:bg-gray-50 transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  onClick={handleJoinConfirm}
                  className="flex-1 px-4 py-2.5 bg-[#F97316] text-white text-sm font-semibold rounded-xl hover:bg-[#ea6c0c] transition-colors shadow-sm shadow-orange-200 cursor-pointer"
                >
                  Confirm Join
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// import { Eye, Pencil, Trash2 } from "lucide-react";
// import type { Lesson } from "@/pages/teacher/PrivateLessonsPage";
// import StatusBadge from "../privateLesson/StatusBadge";

// interface PrivateLessonsTableProps {
//   lessons: Lesson[];
// }

// export default function PrivateLessonsTable({
//   lessons,
// }: PrivateLessonsTableProps) {
//   return (
//     <div className="w-full">
//       <div className="w-full overflow-x-auto bg-white rounded-2xl shadow-sm border border-gray-100">
//         <table className="w-full text-sm" style={{ minWidth: "700px" }}>
//           <thead>
//             <tr className="bg-[#F9FAFB] border-b border-gray-100">
//               <th className="text-left px-4 sm:px-6 py-3 sm:py-4 text-[11px] sm:text-[13px] font-semibold text-gray-500 whitespace-nowrap">
//                 User Name
//               </th>
//               <th className="text-left px-4 py-3 sm:py-4 text-[11px] sm:text-[13px] font-semibold text-gray-500 whitespace-nowrap">
//                 Lessons
//               </th>
//               <th className="text-left px-4 py-3 sm:py-4 text-[11px] sm:text-[13px] font-semibold text-gray-500 whitespace-nowrap">
//                 Date &amp; Time
//               </th>
//               <th className="text-left px-4 py-3 sm:py-4 text-[11px] sm:text-[13px] font-semibold text-gray-500 whitespace-nowrap">
//                 Duration
//               </th>
//               <th className="text-left px-4 py-3 sm:py-4 text-[11px] sm:text-[13px] font-semibold text-gray-500 whitespace-nowrap">
//                 Status
//               </th>
//               <th className="text-left px-4 py-3 sm:py-4 text-[11px] sm:text-[13px] font-semibold text-gray-500 whitespace-nowrap">
//                 Action
//               </th>
//             </tr>
//           </thead>
//           <tbody>
//             {lessons.length === 0 ? (
//               <tr>
//                 <td
//                   colSpan={6}
//                   className="text-center py-12 text-[13px] sm:text-[14px] text-gray-400"
//                 >
//                   No lessons found.
//                 </td>
//               </tr>
//             ) : (
//               lessons.map((lesson, index) => (
//                 <tr
//                   key={lesson.id}
//                   className={`border-b border-gray-100 hover:bg-[#FAFBFC] transition-colors ${
//                     index === lessons.length - 1 ? "border-b-0" : ""
//                   }`}
//                 >
//                   <td className="px-4 sm:px-6 py-3 sm:py-4">
//                     <div>
//                       <p className="text-[12px] sm:text-[14px] font-semibold text-gray-900 leading-tight whitespace-nowrap">
//                         {lesson.userName}
//                       </p>
//                       <p className="text-[11px] sm:text-[12px] text-gray-400 mt-0.5 leading-tight">
//                         {lesson.email}
//                       </p>
//                     </div>
//                   </td>

//                   <td className="px-4 py-3 sm:py-4">
//                     <div>
//                       <p className="text-[12px] sm:text-[14px] font-medium text-gray-800 leading-tight whitespace-nowrap">
//                         {lesson.lessonName}
//                       </p>
//                       <p className="text-[11px] sm:text-[12px] text-gray-400 mt-0.5 leading-tight">
//                         {lesson.lessonType}
//                       </p>
//                     </div>
//                   </td>

//                   <td className="px-4 py-3 sm:py-4">
//                     <div>
//                       <p className="text-[12px] sm:text-[14px] font-medium text-gray-800 leading-tight whitespace-nowrap">
//                         {lesson.date}
//                       </p>
//                       <p className="text-[11px] sm:text-[12px] text-gray-400 mt-0.5 leading-tight">
//                         {lesson.time}
//                       </p>
//                     </div>
//                   </td>

//                   <td className="px-4 py-3 sm:py-4">
//                     <span className="text-[12px] sm:text-[14px] font-medium text-gray-800 whitespace-nowrap">
//                       {lesson.duration}
//                     </span>
//                   </td>

//                   <td className="px-4 py-3 sm:py-4">
//                     <StatusBadge
//                       status={lesson.status}
//                       isLive={lesson.isLive}
//                     />
//                   </td>

//                   <td className="px-4 py-3 sm:py-4">
//                     <div className="flex items-center gap-1.5 sm:gap-2">
//                       <button
//                         title="View"
//                         className="cursor-pointer text-gray-400 hover:text-gray-600 transition-colors p-1 rounded-lg hover:bg-gray-100"
//                       >
//                         <Eye size={16} strokeWidth={1.75} />
//                       </button>
//                       <button
//                         title="Edit"
//                         className="cursor-pointer text-blue-400 hover:text-blue-600 transition-colors p-1 rounded-lg hover:bg-blue-50"
//                       >
//                         <Pencil size={15} strokeWidth={1.75} />
//                       </button>
//                       <button
//                         title="Delete"
//                         className="cursor-pointer text-red-400 hover:text-red-600 transition-colors p-1 rounded-lg hover:bg-red-50"
//                       >
//                         <Trash2 size={15} strokeWidth={1.75} />
//                       </button>
//                       {lesson.isLive && (
//                         <button className="ml-1 bg-[#F97316] hover:bg-[#ea6c0c] text-white text-[11px] sm:text-[13px] font-semibold px-3 sm:px-5 py-1.5 sm:py-2 rounded-xl cursor-pointer transition-colors whitespace-nowrap">
//                           Join
//                         </button>
//                       )}
//                     </div>
//                   </td>
//                 </tr>
//               ))
//             )}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// }
