
import { X, Star, GraduationCap, Clock, Globe, BookOpen } from "lucide-react";
import { useGetTutorByIdQuery } from "@/redux/features/home/teacher/tutorsApi";

interface TeacherProfileDetailsProps {
  userId: string;
  onClose: () => void;
}

export default function TeacherProfileDetails({ userId, onClose }: TeacherProfileDetailsProps) {
  const { data: tutorData, isLoading, isError } = useGetTutorByIdQuery(userId);

  if (isLoading) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-sm p-4">
        <div className="bg-white rounded-3xl p-8 max-w-lg w-full flex flex-col items-center justify-center min-h-[300px] shadow-2xl animate-fade-in">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#0E3128]"></div>
          <p className="text-gray-500 mt-4 font-medium text-sm">Loading tutor profile...</p>
        </div>
      </div>
    );
  }

  if (isError || !tutorData) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-sm p-4">
        <div className="bg-white rounded-3xl p-8 max-w-lg w-full flex flex-col items-center justify-center min-h-[300px] shadow-2xl relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 text-gray-400 hover:text-gray-600 transition cursor-pointer"
          >
            <X size={24} />
          </button>
          <p className="text-red-500 font-semibold">Failed to load tutor profile.</p>
        </div>
      </div>
    );
  }

  const tutorName = tutorData.user?.fullName || "Tutor";
  const rating = tutorData.averageRating || 0;
  const reviewsCount = tutorData.totalReviews || 0;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-sm p-4 overflow-y-auto">
      <div className="bg-white rounded-[24px] max-w-2xl w-full shadow-2xl relative overflow-hidden my-8 animate-in fade-in zoom-in-95 duration-200 max-h-[90vh] flex flex-col">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 bg-gray-100 hover:bg-gray-200 text-gray-500 hover:text-gray-700 rounded-full transition cursor-pointer z-10"
        >
          <X size={20} />
        </button>

        {/* Scrollable Container */}
        <div className="overflow-y-auto p-6 sm:p-8 space-y-6 flex-1">
          {/* Header Card */}
          <div className="flex flex-col sm:flex-row items-start gap-5 border-b border-gray-100 pb-6">
            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden flex-shrink-0 bg-[#FFE5ED] border border-neutral-100 relative shadow-sm">
              <img
                src={tutorData.avatarUrl || "https://via.placeholder.com/100x100"}
                alt={tutorName}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = "https://via.placeholder.com/100x100";
                }}
              />
            </div>
            <div className="space-y-1.5 flex-1 min-w-0">
              <div className="flex items-center gap-1.5 flex-wrap">
                <h3 className="text-xl sm:text-2xl font-bold text-neutral-900 leading-tight">
                  {tutorName}
                </h3>
                <span className="w-[18px] h-[18px] bg-[#2F80ED] text-white rounded-full flex items-center justify-center">
                  <svg className="w-3 h-3 text-white fill-current" viewBox="0 0 24 24">
                    <path
                      d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"
                      stroke="currentColor"
                      strokeWidth="2.5"
                    />
                  </svg>
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-gray-500">
                <span className="font-semibold text-neutral-800">€{tutorData.pricePerHour || 0}/hour</span>
                <span className="text-gray-300">•</span>
                <span className="inline-block text-[11px] font-bold text-[#E59A18] bg-[#FFF9ED] px-2.5 py-0.5 rounded border border-[#FFEDB3]/35">
                  {tutorData.teachingCategory || "Tutor"}
                </span>
              </div>

              {/* Rating */}
              <div className="flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    className={`${
                      i < Math.floor(rating) ? "fill-[#F59E0B] text-[#F59E0B]" : "fill-gray-200 text-gray-200"
                    }`}
                  />
                ))}
                <span className="text-[#F59E0B] font-medium text-sm ml-1">
                  {rating.toFixed(1)}
                </span>
                <span className="text-gray-400 text-xs ml-1">
                  ({reviewsCount} reviews)
                </span>
              </div>
            </div>
          </div>

          {/* Bio / About */}
          {tutorData.aboutMe && (
            <div className="space-y-2">
              <h4 className="text-base font-bold text-neutral-900 font-sans">About Me</h4>
              <div
                className="text-sm text-neutral-600 font-sans leading-relaxed break-words"
                dangerouslySetInnerHTML={{ __html: tutorData.aboutMe }}
              />
            </div>
          )}

          {/* Micro Stats Grid */}
          <div className="grid grid-cols-2 gap-4 bg-gray-50 rounded-2xl p-4 font-sans">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-orange-50 text-[#FF7A00] rounded-xl">
                <GraduationCap size={18} />
              </div>
              <div>
                <p className="text-[11px] text-gray-400 font-medium uppercase">Experience</p>
                <p className="text-sm font-semibold text-neutral-700">
                  {tutorData.yearOfExperience ? `${tutorData.yearOfExperience} Years` : "N/A"}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="p-2 bg-orange-50 text-[#FF7A00] rounded-xl">
                <BookOpen size={18} />
              </div>
              <div>
                <p className="text-[11px] text-gray-400 font-medium uppercase">Lessons</p>
                <p className="text-sm font-semibold text-neutral-700">
                  {tutorData.completedCoursesCount || 0}+ Completed
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="p-2 bg-orange-50 text-[#FF7A00] rounded-xl">
                <Globe size={18} />
              </div>
              <div>
                <p className="text-[11px] text-gray-400 font-medium uppercase">Languages</p>
                <p className="text-sm font-semibold text-neutral-700">
                  {tutorData.languageExpertise || "Not specified"}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="p-2 bg-orange-50 text-[#FF7A00] rounded-xl">
                <Clock size={18} />
              </div>
              <div>
                <p className="text-[11px] text-gray-400 font-medium uppercase">Session duration</p>
                <p className="text-sm font-semibold text-neutral-700">
                  {tutorData.sessionDuration || 60} mins
                </p>
              </div>
            </div>
          </div>

          {/* Education Section */}
          {tutorData.education && tutorData.education.length > 0 && (
            <div className="space-y-3 font-sans">
              <h4 className="text-base font-bold text-neutral-900">Education</h4>
              <div className="space-y-3">
                {tutorData.education.map((edu: any) => (
                  <div key={edu.id} className="flex gap-3 items-start border-l-2 border-orange-200 pl-4 py-1">
                    <div className="space-y-0.5">
                      <p className="text-sm font-bold text-neutral-800">{edu.degree}</p>
                      <p className="text-xs text-neutral-500 font-medium">
                        {edu.institution} • {edu.passingYear}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Availability Preview */}
          {tutorData.availability && tutorData.availability.length > 0 && (
            <div className="space-y-3 font-sans">
              <h4 className="text-base font-bold text-neutral-900 font-sans">Weekly Availability</h4>
              <div className="flex flex-wrap gap-2">
                {tutorData.availability.map((slot: any) => (
                  <span
                    key={slot.id}
                    className="inline-flex flex-col items-center bg-gray-50 border border-gray-100 rounded-xl px-3 py-2 text-center min-w-[100px]"
                  >
                    <span className="text-[10px] text-gray-400 uppercase font-bold">{slot.dayOfWeek}</span>
                    <span className="text-xs font-semibold text-neutral-700 mt-0.5">{slot.startTime}</span>
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
