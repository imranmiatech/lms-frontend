import React, { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { Eye, Check, X, ArrowRight, Trash2 } from "lucide-react";
import Swal from "sweetalert2";
import TeacherRequestDetails, {
  TeacherRequestItem,
} from "./TeacherRequestDetails";
import {
  useGetTutorsAdminQuery,
  useApproveTutorMutation,
  useRejectTutorMutation,
  useDeleteUserMutation,
} from "@/redux/features/admin/adminStudentTeacher/adminStudentTeacherApi";

const TeacherRequest: React.FC = () => {
  const navigate = useNavigate();

  // Query only pending tutors for the dashboard request widget
  const { data, isLoading, error } = useGetTutorsAdminQuery({
    status: "PENDING",
  });
  const [approveTutor] = useApproveTutorMutation();
  const [rejectTutor] = useRejectTutorMutation();
  const [deleteUser] = useDeleteUserMutation();

  const [selectedRequest, setSelectedRequest] =
    useState<TeacherRequestItem | null>(null);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);

  // Map API data to TeacherRequestItem structure
  const requests = useMemo(() => {
    if (!data?.data) return [];
    return data.data.map((user: any): TeacherRequestItem => {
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
        subject: user.profile?.teachingCategory || "All Subjects",
        status,
        requested: joinedDate,
        image:
          user.profile?.avatarUrl ||
          "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150",
      };
    });
  }, [data]);

  const handleViewDetails = (id: string) => {
    const req = requests.find((r) => r.id === id);
    if (req) {
      setSelectedRequest(req);
      setIsDetailsOpen(true);
    }
  };

  const handleApprove = async (id: string, profileId?: string) => {
    const targetProfileId =
      profileId || requests.find((r) => r.id === id)?.profileId;
    if (!targetProfileId) return;

    Swal.fire({
      title: "Approve Teacher?",
      text: "Are you sure you want to approve this teacher to teach on the platform?",
      icon: "question",
      showCancelButton: true,
      confirmButtonColor: "#123C32",
      cancelButtonColor: "#4B5563",
      confirmButtonText: "Yes, approve",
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
          await approveTutor(targetProfileId).unwrap();
          setIsDetailsOpen(false);
          setSelectedRequest(null);
          Swal.fire({
            title: "Approved!",
            text: "Teacher has been approved successfully.",
            icon: "success",
            confirmButtonColor: "#123C32",
          });
        } catch (err: any) {
          Swal.fire({
            title: "Error!",
            text: err?.data?.message || "Failed to approve teacher.",
            icon: "error",
            confirmButtonColor: "#D92D20",
          });
        }
      }
    });
  };

  const handleReject = async (id: string, profileId?: string) => {
    const targetProfileId =
      profileId || requests.find((r) => r.id === id)?.profileId;
    if (!targetProfileId) return;

    Swal.fire({
      title: "Reject Teacher Request?",
      text: "Are you sure you want to reject this teacher's application?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#D92D20",
      cancelButtonColor: "#4B5563",
      confirmButtonText: "Yes, reject",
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
          await rejectTutor(targetProfileId).unwrap();
          setIsDetailsOpen(false);
          setSelectedRequest(null);
          Swal.fire({
            title: "Rejected!",
            text: "Teacher application has been rejected.",
            icon: "success",
            confirmButtonColor: "#123C32",
          });
        } catch (err: any) {
          Swal.fire({
            title: "Error!",
            text: err?.data?.message || "Failed to reject teacher.",
            icon: "error",
            confirmButtonColor: "#D92D20",
          });
        }
      }
    });
  };

  const handleDeleteUser = async (id: string) => {
    const req = requests.find((r) => r.id === id);
    const displayName = req?.name || "this user";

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
          setIsDetailsOpen(false);
          setSelectedRequest(null);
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

  return (
    <div className="w-full space-y-4">
      {/* Header with Title and "View all" Link */}
      <div className="flex items-center justify-between">
        <h2 className="text-xl sm:text-2xl font-bold text-[#101828] font-sans">
          Teacher Request
        </h2>
        <button
          onClick={() => navigate("/admin-dashboard/user")}
          className="flex items-center gap-1 text-sm font-semibold text-[#E27E36] hover:text-[#c9621b] transition-colors font-sans cursor-pointer group"
        >
          View all
          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
        </button>
      </div>

      {/* Table Container Card */}
      {/* <div className="bg-white border border-[#F2F4F7] rounded-[16px] shadow-[0px_1px_2px_rgba(16,24,40,0.05)] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead> */}
      <div className="flex h-full w-full flex-col overflow-x-auto border border-[#E3E3E4] rounded-lg bg-white shadow-sm">
        <div className="grid grid-cols-1 lg:grid-cols-1 xl:grid-cols-4 gap-5 grow">
          <div className="xl:col-span-4 w-full h-full">
            <div className="overflow-x-auto h-full flex flex-col">
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="bg-[#EAEAEA] border-b border-gray-100">
                    <th className="px-6 py-4 text-sm font-semibold text-[#475467] font-sans whitespace-nowrap ">
                      Teacher Name
                    </th>
                    <th className="px-6 py-4 text-sm font-semibold text-[#475467] font-sans">
                      Subject
                    </th>
                    <th className="px-6 py-4 text-sm font-semibold text-[#475467] font-sans">
                      Status
                    </th>
                    <th className="px-6 py-4 text-sm font-semibold text-[#475467] font-sans">
                      Requested
                    </th>
                    <th className="px-6 py-4 text-sm font-semibold text-[#475467] font-sans">
                      Action
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {isLoading ? (
                    Array.from({ length: 3 }).map((_, idx) => (
                      <tr key={idx} className="animate-pulse">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-gray-200" />
                            <div className="flex flex-col gap-1.5">
                              <div className="h-4 bg-gray-200 rounded w-24" />
                              <div className="h-3 bg-gray-100 rounded w-32" />
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="h-4 bg-gray-200 rounded w-20" />
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="h-5 bg-gray-250 rounded-full w-16" />
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="h-4 bg-gray-200 rounded w-20" />
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="h-8 bg-gray-200 rounded w-24" />
                        </td>
                      </tr>
                    ))
                  ) : error ? (
                    <tr>
                      <td
                        colSpan={5}
                        className="px-6 py-8 text-center text-rose-500 font-sans font-medium"
                      >
                        Failed to load teacher requests.
                      </td>
                    </tr>
                  ) : requests.length === 0 ? (
                    <tr>
                      <td
                        colSpan={5}
                        className="px-6 py-12 text-center text-gray-500 font-sans"
                      >
                        No pending teacher requests found.
                      </td>
                    </tr>
                  ) : (
                    requests.map((request) => (
                      <tr
                        key={request.id}
                        className="hover:bg-gray-50/30 transition-colors duration-150"
                      >
                        {/* Teacher profile with Image, Name and Email */}
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center gap-3">
                            <img
                              src={request.image}
                              alt={request.name}
                              className="w-10 h-10 rounded-full object-cover border border-gray-100"
                            />
                            <div className="flex flex-col">
                              <span className="font-semibold text-gray-900 text-sm sm:text-[15px] font-sans leading-tight">
                                {request.name}
                              </span>
                              <span className="text-sm text-gray-500 font-sans mt-0.5">
                                {request.email}
                              </span>
                            </div>
                          </div>
                        </td>

                        {/* Subject field */}
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-[#344054] font-sans">
                          {request.subject}
                        </td>

                        {/* Status Badge */}
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="inline-flex items-center px-3 py-1 text-sm font-semibold rounded-full bg-[#FFF9F2] text-[#B54708] border border-[#FFEADA] font-sans">
                            {request.status}
                          </span>
                        </td>

                        {/* Requested Date */}
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-[#475467] font-sans">
                          {request.requested}
                        </td>

                        {/* Action Buttons */}
                        <td className="px-6 py-4 whitespace-nowrap text-sm">
                          <div className="flex items-center gap-3">
                            {/* Eye details view button */}
                            <button
                              onClick={() => handleViewDetails(request.id)}
                              className="p-1 hover:bg-[#EFF8FF] rounded-lg transition-colors text-[#1570EF] cursor-pointer"
                              title="View application details"
                            >
                              <Eye className="w-5 h-5" />
                            </button>

                            {/* Approve button: Show when Pending or Suspended */}
                            {(request.status === "Pending" ||
                              request.status === "Suspended") && (
                              <button
                                onClick={() =>
                                  handleApprove(request.id, request.profileId)
                                }
                                className="p-1 hover:bg-[#ECFDF5] rounded-lg transition-colors text-[#079455] cursor-pointer"
                                title={
                                  request.status === "Suspended"
                                    ? "Re-activate tutor"
                                    : "Approve teacher"
                                }
                              >
                                <Check className="w-5 h-5" />
                              </button>
                            )}

                            {/* Reject button: Show when Pending or Active */}
                            {(request.status === "Pending" ||
                              request.status === "Active") && (
                              <button
                                onClick={() =>
                                  handleReject(request.id, request.profileId)
                                }
                                className="p-1 hover:bg-[#FEF2F2] rounded-lg transition-colors text-[#D92D20] cursor-pointer"
                                title="Reject request"
                              >
                                <X className="w-5 h-5" />
                              </button>
                            )}

                            {/* Delete action (permanently delete account) */}
                            <button
                              onClick={() => handleDeleteUser(request.id)}
                              className="p-1 hover:bg-[#FEF2F2] rounded-lg transition-colors text-[#D92D20] cursor-pointer"
                              title="Delete account"
                            >
                              <Trash2 className="w-5 h-5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      {/* Details Overlay Modal */}
      <TeacherRequestDetails
        isOpen={isDetailsOpen}
        onClose={() => {
          setIsDetailsOpen(false);
          setSelectedRequest(null);
        }}
        request={selectedRequest}
        onApprove={handleApprove}
        onReject={handleReject}
      />
    </div>
  );
};

export default TeacherRequest;
