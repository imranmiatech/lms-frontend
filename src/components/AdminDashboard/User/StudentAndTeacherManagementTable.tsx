import React from "react";
import { Eye, Check, X, Trash2, Star } from "lucide-react";

export interface UserItem {
  id: string;
  profileId: string;
  name: string;
  email: string;
  subject?: string;
  student?: string; // e.g. "40" or "-"
  rating?: string; // e.g. "4.0" or "-"
  status: "Active" | "Pending" | "Suspended";
  joined: string;
  image: string;
  enrollment?: number;
  completed?: number;
  totalSpendingLabel?: string;
}

interface StudentAndTeacherManagementTableProps {
  users: UserItem[];
  isLoading?: boolean;
  error?: any;
  onView: (id: string) => void;
  onApprove: (id: string, profileId?: string) => void;
  onReject: (id: string, profileId?: string) => void;
  onDelete: (id: string) => void;
  userType: "Teacher" | "Student";
}

const StudentAndTeacherManagementTable: React.FC<
  StudentAndTeacherManagementTableProps
> = ({
  users,
  isLoading,
  error,
  onView,
  onApprove,
  onReject,
  onDelete,
  userType,
}) => {
  return (
    <div className="flex h-full w-full flex-col overflow-x-auto border border-[#E3E3E4] rounded-lg bg-white shadow-sm">
      <div className="grid grid-cols-1 lg:grid-cols-1 xl:grid-cols-4 gap-5 grow">
        <div className="xl:col-span-4 w-full h-full">
          <div className="overflow-x-auto h-full flex flex-col">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="bg-[#F8F9FA] border-b border-gray-100">
                  <th className="px-6 py-4 text-sm sm:text-sm font-semibold text-[#475467] font-sans">
                    {userType} Name
                  </th>
                  {userType === "Teacher" ? (
                    <>
                      <th className="px-6 py-4 text-sm sm:text-sm font-semibold text-[#475467] font-sans">
                        Subject
                      </th>
                      <th className="px-6 py-4 text-sm sm:text-sm font-semibold text-[#475467] font-sans">
                        Student
                      </th>
                      <th className="px-6 py-4 text-sm sm:text-sm font-semibold text-[#475467] font-sans">
                        Rating
                      </th>
                    </>
                  ) : (
                    <>
                      <th className="px-6 py-4 text-sm sm:text-sm font-semibold text-[#475467] font-sans">
                        Enrollment
                      </th>
                      <th className="px-6 py-4 text-sm sm:text-sm font-semibold text-[#475467] font-sans">
                        Completed
                      </th>
                      <th className="px-6 py-4 text-sm sm:text-sm font-semibold text-[#475467] font-sans">
                        Total Spending
                      </th>
                    </>
                  )}
                  <th className="px-6 py-4 text-sm sm:text-sm font-semibold text-[#475467] font-sans">
                    Status
                  </th>
                  <th className="px-6 py-4 text-sm sm:text-sm font-semibold text-[#475467] font-sans">
                    Joined
                  </th>
                  <th className="px-6 py-4 text-sm sm:text-sm font-semibold text-[#475467] font-sans">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {isLoading ? (
                  // Skeletal Loader
                  Array.from({ length: 8 }).map((_, idx) => (
                    <tr key={idx} className="animate-pulse">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-gray-200"></div>
                          <div className="flex flex-col gap-1.5">
                            <div className="h-4 bg-gray-250 rounded w-28"></div>
                            <div className="h-3 bg-gray-205 rounded w-36"></div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="h-4 bg-gray-200 rounded w-24"></div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="h-4 bg-gray-200 rounded w-8"></div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="h-4 bg-gray-200 rounded w-10"></div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="h-5 bg-gray-200 rounded-full w-16"></div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="h-4 bg-gray-200 rounded w-20"></div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="h-8 bg-gray-200 rounded w-20"></div>
                      </td>
                    </tr>
                  ))
                ) : error ? (
                  <tr>
                    <td
                      colSpan={7}
                      className="px-6 py-12 text-center text-rose-500 font-sans font-medium"
                    >
                      Failed to load {userType.toLowerCase()}s. Please try
                      again.
                    </td>
                  </tr>
                ) : users.length === 0 ? (
                  <tr>
                    <td
                      colSpan={7}
                      className="px-6 py-12 text-center text-gray-500 font-sans"
                    >
                      No {userType.toLowerCase()}s found.
                    </td>
                  </tr>
                ) : (
                  users.map((user) => {
                    // Determine status badge classes
                    let statusBadgeClass = "";
                    if (user.status === "Active") {
                      statusBadgeClass =
                        "bg-[#ECFDF5] text-[#079455] border-[#D1FADF]";
                    } else if (user.status === "Pending") {
                      statusBadgeClass =
                        "bg-[#FFF9F2] text-[#B54708] border-[#FFEADA]";
                    } else if (user.status === "Suspended") {
                      statusBadgeClass =
                        "bg-[#FEF2F2] text-[#D92D20] border-[#FEE2E2]";
                    }

                    return (
                      <tr
                        key={user.id}
                        className="hover:bg-gray-50/50 transition-colors duration-150"
                      >
                        {/* User Name & Image */}
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center gap-3">
                            <img
                              src={user.image}
                              alt={user.name}
                              className="w-10 h-10 rounded-full object-cover border border-gray-100"
                            />
                            <div className="flex flex-col">
                              <span className="font-semibold text-gray-900 text-sm sm:text-[15px] font-sans leading-tight">
                                {user.name}
                              </span>
                              <span className="text-sm text-gray-500 font-sans mt-0.5">
                                {user.email}
                              </span>
                            </div>
                          </div>
                        </td>

                        {userType === "Teacher" ? (
                          <>
                            {/* Subject */}
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-[#344054] font-sans">
                              {user.subject}
                            </td>

                            {/* Student */}
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-[#344054] font-sans">
                              {user.student}
                            </td>

                            {/* Rating */}
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-[#344054] font-sans">
                              <div className="flex items-center gap-1">
                                <Star
                                  className={`w-4 h-4 ${
                                    user.rating === "-"
                                      ? "text-gray-300"
                                      : "text-[#E27E36] fill-[#E27E36]"
                                  }`}
                                />
                                <span>{user.rating}</span>
                              </div>
                            </td>
                          </>
                        ) : (
                          <>
                            {/* Enrollment */}
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-[#344054] font-sans">
                              {user.enrollment ?? 0}
                            </td>

                            {/* Completed */}
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-[#344054] font-sans">
                              {user.completed ?? 0}
                            </td>

                            {/* Total Spending */}
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-[#344054] font-sans">
                              {user.totalSpendingLabel ?? "€0"}
                            </td>
                          </>
                        )}

                        {/* Status Badge */}
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span
                            className={`inline-flex items-center px-2.5 py-1 text-sm font-semibold rounded-full border ${statusBadgeClass} font-sans`}
                          >
                            {user.status}
                          </span>
                        </td>

                        {/* Joined Date */}
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-[#475467] font-sans">
                          {user.joined}
                        </td>

                        {/* Actions */}
                        <td className="px-6 py-4 whitespace-nowrap text-sm">
                          <div className="flex items-center gap-3">
                            {/* View action (always present) */}
                            <button
                              onClick={() => onView(user.id)}
                              className="p-1 hover:bg-[#EFF8FF] rounded-lg transition-colors text-[#1570EF] cursor-pointer"
                              title={`View ${userType.toLowerCase()} details`}
                            >
                              <Eye className="w-5 h-5" />
                            </button>

                            {/* Status specific actions */}
                            {userType === "Teacher" && (
                              <>
                                {user.status === "Active" && (
                                  <button
                                    onClick={() =>
                                      onReject(user.id, user.profileId)
                                    }
                                    className="p-1 hover:bg-[#FEF2F2] rounded-lg transition-colors text-[#D92D20] cursor-pointer"
                                    title="Reject tutor"
                                  >
                                    <X className="w-5 h-5" />
                                  </button>
                                )}

                                {user.status === "Pending" && (
                                  <>
                                    <button
                                      onClick={() =>
                                        onApprove(user.id, user.profileId)
                                      }
                                      className="p-1 hover:bg-[#ECFDF5] rounded-lg transition-colors text-[#079455] cursor-pointer"
                                      title="Approve tutor"
                                    >
                                      <Check className="w-5 h-5" />
                                    </button>
                                    <button
                                      onClick={() =>
                                        onReject(user.id, user.profileId)
                                      }
                                      className="p-1 hover:bg-[#FEF2F2] rounded-lg transition-colors text-[#D92D20] cursor-pointer"
                                      title="Reject tutor"
                                    >
                                      <X className="w-5 h-5" />
                                    </button>
                                  </>
                                )}

                                {user.status === "Suspended" && (
                                  <button
                                    onClick={() =>
                                      onApprove(user.id, user.profileId)
                                    }
                                    className="p-1 hover:bg-[#ECFDF5] rounded-lg transition-colors text-[#079455] cursor-pointer"
                                    title="Re-activate tutor"
                                  >
                                    <Check className="w-5 h-5" />
                                  </button>
                                )}
                              </>
                            )}

                            {/* Delete action (always present for both student & teacher) */}
                            <button
                              onClick={() => onDelete(user.id)}
                              className="p-1 hover:bg-[#FEF2F2] rounded-lg transition-colors text-[#D92D20] cursor-pointer"
                              title={`Delete ${userType.toLowerCase()} account`}
                            >
                              <Trash2 className="w-5 h-5" />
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
      </div>
    </div>
  );
};

export default StudentAndTeacherManagementTable;
