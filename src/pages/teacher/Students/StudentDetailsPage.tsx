import { useParams, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Mail,
  Calendar,
  Globe,
  MapPin,
  Star,
  BookOpen,
  Clock,
  Video,
  DollarSign,
  Briefcase,
  ShieldCheck,
  AlertCircle,
  Loader2,
} from "lucide-react";
import { useGetUserByIdQuery } from "../../../redux/features/TeacherDashApi/Students/studentApi";

// ─── Helpers ──────────────────────────────────────────────────────────────────

function formatDate(isoString?: string | null): string {
  if (!isoString) return "N/A";
  return new Date(isoString).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function getInitials(name: string): string {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

// ─── Sub-components ───────────────────────────────────────────────────────────

function InfoRow({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center gap-3 py-2.5 md:py-3 border-b border-gray-100 last:border-b-0">
      <div className="w-8 h-8 rounded-lg bg-[#F9FAFB] flex items-center justify-center text-gray-400 shrink-0">
        {icon}
      </div>
      <div className="min-w-0">
        <p className="text-[11px] md:text-[12px] text-gray-500">{label}</p>
        <p className="text-[12px] md:text-[14px] font-medium text-gray-900 truncate">
          {value}
        </p>
      </div>
    </div>
  );
}

function SkillBadge({ skill }: { skill: string }) {
  return (
    <span className="inline-flex items-center text-[11px] md:text-[12px] font-medium px-2.5 py-1 rounded-full bg-blue-50 text-blue-600">
      {skill}
    </span>
  );
}

// ─── Loading / Error states ────────────────────────────────────────────────────

function LoadingState() {
  return (
    <div className="bg-[#F9FAFB] min-h-full flex items-center justify-center py-24">
      <div className="flex flex-col items-center gap-3 text-gray-400">
        <Loader2 size={28} className="animate-spin" />
        <p className="text-[13px]">Loading student details...</p>
      </div>
    </div>
  );
}

function ErrorState({ onBack }: { onBack: () => void }) {
  return (
    <div className="bg-[#F9FAFB] min-h-full flex items-center justify-center py-24">
      <div className="flex flex-col items-center gap-3 text-center px-4">
        <div className="w-14 h-14 bg-red-50 text-red-500 rounded-full flex items-center justify-center">
          <AlertCircle size={26} />
        </div>
        <p className="text-[14px] font-semibold text-gray-900">
          Failed to load student details
        </p>
        <p className="text-[12px] text-gray-500">
          Something went wrong. Please try again.
        </p>
        <button
          onClick={onBack}
          className="mt-2 px-4 py-2 text-[12px] font-medium rounded-xl border border-gray-200 text-gray-700 hover:bg-gray-50 transition-colors"
        >
          Go back
        </button>
      </div>
    </div>
  );
}

// ─── Main component ───────────────────────────────────────────────────────────

export default function StudentDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const { data, isLoading, isError } = useGetUserByIdQuery(id ?? "", {
    skip: !id,
  });

  if (isLoading) return <LoadingState />;
  if (isError || !data) return <ErrorState onBack={() => navigate(-1)} />;

  const { fullName, email, role, isEmailVerified, createdAt, profile } = data;

  return (
    <div className="bg-[#F9FAFB] min-h-full relative">
      {/* Back button + Header */}
      <div className="mb-4 md:mb-6">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-1.5 text-[12px] md:text-[13px] text-gray-500 hover:text-gray-900 transition-colors mb-3 cursor-pointer"
        >
          <ArrowLeft size={15} />
          Back to Students
        </button>
        <h1 className="text-[20px] md:text-[28px] font-medium text-gray-900">
          Student Details
        </h1>
        <p className="text-[12px] md:text-[14px] text-gray-500 mt-1">
          Complete profile information for this student
        </p>
      </div>

      {/* Profile card */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5 md:p-6 mb-4 md:mb-5">
        <div className="flex items-center gap-3 md:gap-4">
          {profile.avatarUrl ? (
            <img
              src={profile.avatarUrl}
              alt={fullName}
              className="w-14 h-14 md:w-16 md:h-16 rounded-full object-cover shrink-0"
            />
          ) : (
            <div className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-gray-200 flex items-center justify-center shrink-0">
              <span className="text-[14px] md:text-[16px] font-bold text-gray-500">
                {getInitials(fullName)}
              </span>
            </div>
          )}
          <div className="min-w-0">
            <h2 className="text-[16px] md:text-[18px] font-semibold text-gray-900 truncate">
              {fullName}
            </h2>
            <p className="text-[12px] md:text-[13px] text-gray-500 truncate">
              {email}
            </p>
            <div className="flex items-center gap-1.5 mt-1.5">
              <span className="inline-flex items-center gap-1 text-[10px] md:text-[11px] font-medium px-2 py-0.5 rounded-full bg-blue-50 text-blue-600 w-fit">
                <span className="w-1.5 h-1.5 rounded-full bg-current" />
                {role}
              </span>
              {profile.applicationStatus && (
                <span className="inline-flex items-center gap-1 text-[10px] md:text-[11px] font-medium px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-600 w-fit">
                  <span className="w-1.5 h-1.5 rounded-full bg-current" />
                  {profile.applicationStatus}
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Info grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5 mb-4 md:mb-5">
        {/* Account info */}
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5 md:p-6">
          <h3 className="text-[13px] md:text-[14px] font-semibold text-gray-900 mb-1">
            Account Information
          </h3>
          <div className="mt-2">
            <InfoRow icon={<Mail size={15} />} label="Email" value={email} />
            <InfoRow
              icon={<ShieldCheck size={15} />}
              label="Email Verified"
              value={isEmailVerified ? "Yes" : "No"}
            />
            <InfoRow
              icon={<Calendar size={15} />}
              label="Joined"
              value={formatDate(createdAt)}
            />
          </div>
        </div>

        {/* Location & Rating */}
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5 md:p-6">
          <h3 className="text-[13px] md:text-[14px] font-semibold text-gray-900 mb-1">
            Location & Rating
          </h3>
          <div className="mt-2">
            <InfoRow
              icon={<Globe size={15} />}
              label="Country"
              value={profile.country ?? "Not specified"}
            />
            <InfoRow
              icon={<MapPin size={15} />}
              label="City"
              value={profile.city ?? "Not specified"}
            />
            <InfoRow
              icon={<Star size={15} />}
              label="Average Rating"
              value={
                profile.averageRating
                  ? `${profile.averageRating} (${profile.totalReviews} reviews)`
                  : "No reviews yet"
              }
            />
          </div>
        </div>
      </div>

      {/* About / Bio */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5 md:p-6 mb-4 md:mb-5">
        <h3 className="text-[13px] md:text-[14px] font-semibold text-gray-900 mb-2">
          About
        </h3>
        <p className="text-[12px] md:text-[14px] text-gray-600 leading-relaxed">
          {profile.aboutMe || profile.bio || "No bio information provided."}
        </p>
      </div>

      {/* Profile details (from API) */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5 md:p-6">
        <h3 className="text-[13px] md:text-[14px] font-semibold text-gray-900 mb-1 flex items-center gap-2">
          <BookOpen size={16} className="text-gray-400" />
          Profile Details
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6">
          <InfoRow
            icon={<BookOpen size={15} />}
            label="Teaching Category"
            value={profile.teachingCategory ?? "Not specified"}
          />
          <InfoRow
            icon={<Globe size={15} />}
            label="Language Expertise"
            value={profile.languageExpertise ?? "Not specified"}
          />
          <InfoRow
            icon={<Briefcase size={15} />}
            label="Years of Experience"
            value={
              profile.yearOfExperience != null
                ? `${profile.yearOfExperience} years`
                : "Not specified"
            }
          />
          <InfoRow
            icon={<DollarSign size={15} />}
            label="Price per Hour"
            value={
              profile.pricePerHour != null
                ? `€${profile.pricePerHour}/hr`
                : "Not specified"
            }
          />
          <InfoRow
            icon={<Clock size={15} />}
            label="Session Duration"
            value={`${profile.sessionDuration} minutes`}
          />
          <InfoRow
            icon={<Video size={15} />}
            label="Video URL"
            value={profile.videoUrl ?? "Not specified"}
          />
        </div>

        <div className="mt-3">
          <p className="text-[11px] md:text-[12px] text-gray-500 mb-2">
            Teaching Skills
          </p>
          {profile.teachingSkills.length > 0 ? (
            <div className="flex flex-wrap gap-2">
              {profile.teachingSkills.map((skill) => (
                <SkillBadge key={skill} skill={skill} />
              ))}
            </div>
          ) : (
            <p className="text-[12px] text-gray-400">No skills listed.</p>
          )}
        </div>
      </div>
    </div>
  );
}
