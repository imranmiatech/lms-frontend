import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Eye, Check, X, ArrowRight } from "lucide-react";
import Swal from "sweetalert2";
import TeacherRequestDetails, { TeacherRequestItem } from "./TeacherRequestDetails";

const TeacherRequest: React.FC = () => {
  const navigate = useNavigate();

  // Mock data matching the screenshot exactly
  const [requests, setRequests] = useState<TeacherRequestItem[]>([
    {
      id: "1",
      name: "Albert Flores",
      email: "georgia.young@example.com",
      subject: "Physics, Math",
      status: "Pending",
      requested: "May 20, 2026",
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150",
    },
    {
      id: "2",
      name: "Jacob Jones",
      email: "nathan.roberts@example.com",
      subject: "Health and Wellness",
      status: "Pending",
      requested: "Jun 1, 2026",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150",
    },
    {
      id: "3",
      name: "Floyd Miles",
      email: "debra.holt@example.com",
      subject: "Mathematics",
      status: "Pending",
      requested: "Jan 19, 2026",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150",
    },
    {
      id: "4",
      name: "Robert Fox",
      email: "sara.cruz@example.com",
      subject: "Music",
      status: "Pending",
      requested: "Jan 19, 2026",
      image: "https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=150",
    },
    {
      id: "5",
      name: "Darlene Robertson",
      email: "michelle.rivera@example.com",
      subject: "Environmental Studies",
      status: "Pending",
      requested: "Jan 24, 2026",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150",
    },
    {
      id: "6",
      name: "Leslie Alexander",
      email: "alma.lawson@example.com",
      subject: "Film and Media",
      status: "Pending",
      requested: "Jan 24, 2026",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150",
    },
    {
      id: "7",
      name: "Savannah Nguyen",
      email: "michael.mitc@example.com",
      subject: "Economics",
      status: "Pending",
      requested: "Jan 19, 2026",
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150",
    },
  ]);

  const [selectedRequest, setSelectedRequest] = useState<TeacherRequestItem | null>(null);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);

  const handleViewDetails = (id: string) => {
    const req = requests.find((r) => r.id === id);
    if (req) {
      setSelectedRequest(req);
      setIsDetailsOpen(true);
    }
  };

  const handleApprove = (id: string) => {
    const request = requests.find((r) => r.id === id);
    if (!request) return;

    Swal.fire({
      title: "Approve Teacher?",
      text: `Are you sure you want to approve "${request.name}" to teach on the platform?`,
      icon: "question",
      showCancelButton: true,
      confirmButtonColor: "#124E66",
      cancelButtonColor: "#4B5563",
      confirmButtonText: "Yes, approve",
      cancelButtonText: "Cancel",
      background: "#ffffff",
      customClass: {
        popup: "rounded-2xl font-sans",
        title: "font-sans text-xl font-bold text-gray-900",
        htmlContainer: "font-sans text-sm text-gray-500",
        confirmButton: "rounded-lg font-semibold text-sm px-4 py-2 hover:opacity-90",
        cancelButton: "rounded-lg font-semibold text-sm px-4 py-2 hover:bg-gray-100",
      },
    }).then((result) => {
      if (result.isConfirmed) {
        setRequests((prev) => prev.filter((r) => r.id !== id));
        setIsDetailsOpen(false);
        setSelectedRequest(null);
        Swal.fire({
          title: "Approved!",
          text: `"${request.name}" has been approved.`,
          icon: "success",
          confirmButtonColor: "#124E66",
          customClass: {
            popup: "rounded-2xl font-sans",
            title: "font-sans text-xl font-bold text-gray-900",
            htmlContainer: "font-sans text-sm text-gray-500",
            confirmButton: "rounded-lg font-semibold text-sm px-4 py-2",
          },
        });
      }
    });
  };

  const handleReject = (id: string) => {
    const request = requests.find((r) => r.id === id);
    if (!request) return;

    Swal.fire({
      title: "Reject Teacher Request?",
      text: `Are you sure you want to reject the application from "${request.name}"?`,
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
        confirmButton: "rounded-lg font-semibold text-sm px-4 py-2 hover:opacity-90",
        cancelButton: "rounded-lg font-semibold text-sm px-4 py-2 hover:bg-gray-100",
      },
    }).then((result) => {
      if (result.isConfirmed) {
        setRequests((prev) => prev.filter((r) => r.id !== id));
        setIsDetailsOpen(false);
        setSelectedRequest(null);
        Swal.fire({
          title: "Rejected!",
          text: `"${request.name}"'s request has been rejected.`,
          icon: "success",
          confirmButtonColor: "#124E66",
          customClass: {
            popup: "rounded-2xl font-sans",
            title: "font-sans text-xl font-bold text-gray-900",
            htmlContainer: "font-sans text-sm text-gray-500",
            confirmButton: "rounded-lg font-semibold text-sm px-4 py-2",
          },
        });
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
      <div className="bg-white border border-[#F2F4F7] rounded-[16px] shadow-[0px_1px_2px_rgba(16,24,40,0.05)] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="bg-[#EAEAEA] border-b border-gray-100">
                <th className="px-6 py-4 text-sm font-semibold text-[#475467] font-sans">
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
              {requests.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-gray-500 font-sans">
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
                          <span className="text-xs text-gray-500 font-sans mt-0.5">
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
                      <span className="inline-flex items-center px-3 py-1 text-xs font-semibold rounded-full bg-[#FFF9F2] text-[#B54708] border border-[#FFEADA] font-sans">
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
                        
                        {/* Approve check button */}
                        <button
                          onClick={() => handleApprove(request.id)}
                          className="p-1 hover:bg-[#ECFDF5] rounded-lg transition-colors text-[#079455] cursor-pointer"
                          title="Approve teacher"
                        >
                          <Check className="w-5 h-5" />
                        </button>

                        {/* Reject cross button */}
                        <button
                          onClick={() => handleReject(request.id)}
                          className="p-1 hover:bg-[#FEF2F2] rounded-lg transition-colors text-[#D92D20] cursor-pointer"
                          title="Reject request"
                        >
                          <X className="w-5 h-5" />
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
