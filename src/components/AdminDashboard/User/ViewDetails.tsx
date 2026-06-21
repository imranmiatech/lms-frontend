import React from "react";
import { X, GraduationCap, Briefcase, Languages, MapPin, BadgeCheck, Check, Loader2 } from "lucide-react";
import { useGetTutorProfileDetailQuery } from "@/redux/features/admin/adminStudentTeacher/adminStudentTeacherApi";
import { UserItem } from "./StudentAndTeacherManagementTable";

interface ViewDetailsProps {
  isOpen: boolean;
  onClose: () => void;
  user: UserItem | null;
  userType: "Teacher" | "Student";
  onApprove?: (id: string, profileId?: string) => void;
  onReject?: (id: string, profileId?: string) => void;
  onDelete?: (id: string) => void;
}

const ViewDetails: React.FC<ViewDetailsProps> = ({
  isOpen,
  onClose,
  user,
  userType,
  onApprove,
  onReject,
  onDelete,
}) => {
  if (!isOpen || !user) return null;

  const isTeacher = userType === "Teacher";
  const profileId = user.profileId || "";

  // Call query hook if it is a teacher and profileId exists
  const { data, isLoading, error } = useGetTutorProfileDetailQuery(profileId, {
    skip: !isTeacher || !profileId,
  });

  const apiProfile = data?.data;

  // Memoize details mapping to prevent unnecessary recalculations
  const details = React.useMemo(() => {
    if (!isTeacher) {
      return {
        title: "Student Account",
        experience: "Registered " + (user.joined || ""),
        languages: "English",
        location: "N/A",
        rate: "Student",
        aboutText: `Active student account. Email verified state: ${user.status === "Active" ? "Verified" : "Pending"}.`,
        bullets: [
          "Enrolled in platform group learning classes",
          "Access to private lesson bookings",
        ],
        skills: ["Learning Mode Active"],
        credentials: ["Registered Student Member"],
      };
    }

    if (!apiProfile) {
      return {
        title: "Tutor Profile",
        experience: "Loading...",
        languages: "Loading...",
        location: "Loading...",
        rate: "Loading...",
        aboutText: "Loading profile details...",
        bullets: [],
        skills: [],
        credentials: [],
      };
    }

    // Dynamic mapping from API details
    const title = apiProfile.teachingCategory || "Qualified Instructor";
    const experience = apiProfile.yearOfExperience
      ? `${apiProfile.yearOfExperience} Years of experience`
      : "No experience listed";
    const languages = apiProfile.languageExpertise || "English";
    const location =
      [apiProfile.city, apiProfile.country].filter(Boolean).join(", ") || "N/A";
    const rate = apiProfile.pricePerHour ? `$${apiProfile.pricePerHour}/hr` : "N/A";
    const aboutText = apiProfile.aboutMe || apiProfile.bio || "No biography provided yet.";
    const bullets = apiProfile.teachingSkills || [];
    const skills = apiProfile.teachingSkills || [];
    const credentials =
      apiProfile.education?.map(
        (edu) =>
          `${edu.degree || "Degree"} in ${edu.fieldOfStudy || "Field"}, ${edu.institution || "Institution"}`
      ) || [];

    return {
      title,
      experience,
      languages,
      location,
      rate,
      aboutText,
      bullets,
      skills,
      credentials,
    };
  }, [isTeacher, apiProfile, user]);

  const handleApproveAction = () => {
    if (onApprove) {
      onApprove(user.id, user.profileId);
    }
    onClose();
  };

  const handleRejectAction = () => {
    if (onReject) {
      onReject(user.id, user.profileId);
    }
    onClose();
  };

  const handleDeleteAction = () => {
    if (onDelete) {
      onDelete(user.id);
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm overflow-y-auto">
      <div className="bg-white rounded-[16px] max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl relative p-6 sm:p-8 animate-in fade-in zoom-in duration-200">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-gray-100 pb-4 mb-6">
          <h3 className="text-xl font-bold text-gray-900 font-sans">
            {userType} details
          </h3>
          <button
            onClick={onClose}
            className="p-1 hover:bg-gray-100 rounded-lg text-gray-400 hover:text-red-500 transition-all cursor-pointer"
            title="Close details"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {isLoading && isTeacher ? (
          <div className="flex flex-col items-center justify-center py-20 space-y-3">
            <Loader2 className="w-9 h-9 text-[#123C32] animate-spin" />
            <p className="text-sm text-gray-500 font-sans font-medium">
              Loading full profile details...
            </p>
          </div>
        ) : error && isTeacher ? (
          <div className="text-center py-20 text-rose-500 font-sans font-medium">
            Failed to load profile details. Please try again.
          </div>
        ) : (
          <>
            {/* Card Header Section */}
            <div className="w-full bg-white border border-[#F2F4F7] rounded-[16px] p-5 shadow-[0px_1px_2px_rgba(16,24,40,0.05)] flex flex-col sm:flex-row gap-5 items-start sm:items-center mb-6">
              {/* Large Square Photo */}
              <div className="w-32 h-32 rounded-[12px] overflow-hidden bg-[#E8F8F0] shrink-0 border border-gray-100">
                <img
                  src={user.image}
                  alt={user.name}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* User Profile Info */}
              <div className="flex-1 space-y-2.5">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <h4 className="text-xl font-bold text-gray-900 font-sans leading-tight">
                    {user.name}
                  </h4>
                  <span
                    className="w-4 h-4 rounded-full bg-[#1570EF] flex items-center justify-center text-white"
                    title="Verified profile"
                  >
                    <Check className="w-2.5 h-2.5 stroke-[4px]" />
                  </span>
                </div>
                <p className="text-sm text-gray-600 font-medium font-sans">
                  {details.title}
                </p>

                {/* Info rows */}
                <div className="grid grid-cols-1 gap-2 text-xs sm:text-sm text-gray-500 font-sans">
                  <div className="flex items-center gap-2">
                    <Briefcase className="w-4 h-4 text-gray-400 shrink-0" />
                    <span>{details.experience}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Languages className="w-4 h-4 text-gray-400 shrink-0" />
                    <span>{details.languages}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-gray-400 shrink-0" />
                    <span>{details.location}</span>
                  </div>
                </div>

                {/* Rate */}
                <div className="flex items-baseline gap-1 pt-1">
                  <span className="text-xs text-gray-500 font-sans">From</span>
                  <span className="text-xl font-bold text-[#101828] font-sans">
                    {details.rate}
                  </span>
                </div>
              </div>
            </div>

            {/* Details Content */}
            <div className="space-y-6">
              {/* About Me Section */}
              <div className="space-y-2">
                <h5 className="text-[16px] font-bold text-gray-900 font-sans">
                  About Me
                </h5>
                <p className="text-sm text-[#475467] leading-relaxed font-sans">
                  {details.aboutText}
                </p>
                {details.bullets.length > 0 && (
                  <ul className="list-disc pl-5 text-sm text-[#475467] space-y-1.5 font-sans pt-1">
                    {details.bullets.map((bullet, idx) => (
                      <li key={idx}>{bullet}</li>
                    ))}
                  </ul>
                )}
              </div>

              {/* Teaching Skill Section */}
              {details.skills.length > 0 && (
                <div className="space-y-3">
                  <h5 className="text-[16px] font-bold text-gray-900 font-sans">
                    {isTeacher ? "Teaching Skill" : "Skills to Learn"}
                  </h5>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {details.skills.map((skill, idx) => (
                      <div
                        key={idx}
                        className="flex items-center gap-2 bg-[#F4FDF8] border border-[#ECFDF3] rounded-[8px] px-3.5 py-2 text-sm text-[#344054] font-medium font-sans"
                      >
                        <BadgeCheck className="w-4 h-4 text-[#E27E36] shrink-0" />
                        <span>{skill}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Credentials & Experience Section */}
              {details.credentials.length > 0 && (
                <div className="space-y-3 pb-2">
                  <h5 className="text-[16px] font-bold text-gray-900 font-sans">
                    Credentials & Experience
                  </h5>
                  <div className="space-y-2.5">
                    {details.credentials.map((cred, idx) => (
                      <div
                        key={idx}
                        className="flex items-center gap-3 bg-[#F1F3F5] rounded-[8px] p-3 text-sm text-gray-950 font-medium font-sans border border-transparent"
                      >
                        <GraduationCap className="w-5 h-5 text-[#079455] shrink-0" />
                        <span>{cred}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Footer Actions */}
            <div className="flex flex-col sm:flex-row items-center gap-4 mt-8 pt-4 border-t border-gray-100">
              {isTeacher && user.status === "Pending" ? (
                <>
                  <button
                    onClick={handleRejectAction}
                    className="flex-1 w-full bg-white border border-[#D92D20] text-[#D92D20] rounded-[8px] py-3 text-sm font-semibold hover:bg-[#FEF2F2] transition-colors focus:outline-none cursor-pointer text-center"
                  >
                    Reject
                  </button>
                  <button
                    onClick={handleApproveAction}
                    className="flex-1 w-full bg-[#123C32] text-white rounded-[8px] py-3 text-sm font-semibold hover:bg-[#0B251E] transition-colors focus:outline-none cursor-pointer text-center"
                  >
                    Approve
                  </button>
                  {onDelete && (
                    <button
                      onClick={handleDeleteAction}
                      className="flex-1 w-full bg-[#D92D20] text-white rounded-[8px] py-3 text-sm font-semibold hover:bg-[#b22016] transition-colors focus:outline-none cursor-pointer text-center"
                    >
                      Delete Account
                    </button>
                  )}
                </>
              ) : isTeacher && user.status === "Active" ? (
                <>
                  <button
                    onClick={handleRejectAction}
                    className="flex-1 w-full bg-white border border-[#D92D20] text-[#D92D20] rounded-[8px] py-3 text-sm font-semibold hover:bg-[#FEF2F2] transition-colors focus:outline-none cursor-pointer text-center"
                  >
                    Reject
                  </button>
                  {onDelete && (
                    <button
                      onClick={handleDeleteAction}
                      className="flex-1 w-full bg-[#D92D20] text-white rounded-[8px] py-3 text-sm font-semibold hover:bg-[#b22016] transition-colors focus:outline-none cursor-pointer text-center"
                    >
                      Delete Account
                    </button>
                  )}
                  <button
                    onClick={onClose}
                    className="flex-1 w-full bg-gray-100 hover:bg-gray-200 text-gray-800 rounded-[8px] py-3 text-sm font-semibold transition-colors focus:outline-none cursor-pointer text-center"
                  >
                    Close
                  </button>
                </>
              ) : isTeacher && user.status === "Suspended" ? (
                <>
                  <button
                    onClick={handleApproveAction}
                    className="flex-1 w-full bg-[#123C32] text-white rounded-[8px] py-3 text-sm font-semibold hover:bg-[#0B251E] transition-colors focus:outline-none cursor-pointer text-center"
                  >
                    Approve
                  </button>
                  {onDelete && (
                    <button
                      onClick={handleDeleteAction}
                      className="flex-1 w-full bg-[#D92D20] text-white rounded-[8px] py-3 text-sm font-semibold hover:bg-[#b22016] transition-colors focus:outline-none cursor-pointer text-center"
                    >
                      Delete Account
                    </button>
                  )}
                  <button
                    onClick={onClose}
                    className="flex-1 w-full bg-gray-100 hover:bg-gray-200 text-gray-800 rounded-[8px] py-3 text-sm font-semibold transition-colors focus:outline-none cursor-pointer text-center"
                  >
                    Close
                  </button>
                </>
              ) : (
                <>
                  {onDelete && (
                    <button
                      onClick={handleDeleteAction}
                      className="flex-1 w-full bg-[#D92D20] text-white rounded-[8px] py-3 text-sm font-semibold hover:bg-[#b22016] transition-colors focus:outline-none cursor-pointer text-center"
                    >
                      Delete Account
                    </button>
                  )}
                  <button
                    onClick={onClose}
                    className="flex-1 w-full bg-gray-100 hover:bg-gray-200 text-gray-800 rounded-[8px] py-3 text-sm font-semibold transition-colors focus:outline-none cursor-pointer text-center"
                  >
                    Close
                  </button>
                </>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default ViewDetails;
