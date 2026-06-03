import { useNavigate } from "react-router-dom";
import { CheckCircle2 } from "lucide-react";

interface ProfileViewPageProps {
  profileData: {
    name: string;
    bio: string;
    location: string;
    rating: number;
    reviews: number;
    experience: string;
    lessonsCompleted: string;
    languages: string;
    price: string;
    aboutMe: string;
    skills: string[];
    credentials: { degree: string; school: string }[];
    photoUrl: string;
  };
}

export default function ProfileViewPage({ profileData }: ProfileViewPageProps) {
  const navigate = useNavigate();

  return (
    <div className="flex gap-6 p-6">
      {/* Left Card */}
      <div className="w-[320px] shrink-0 bg-white rounded-3xl border border-gray-100 p-8 flex flex-col items-center text-center shadow-sm">
        {/* Profile Image */}
        <img
          src={
            profileData.photoUrl ||
            "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&auto=format&fit=crop&q=60"
          }
          alt="Profile"
          className="w-32 h-32 rounded-2xl object-cover mb-6"
        />

        {/* Name + Verified Badge */}
        <div className="flex items-center gap-1.5 mb-2">
          <span className="text-[22px] font-bold text-[#0E3128]">
            {profileData.name || "Sarah John"}
          </span>
          {/* Solid blue filled circle with white checkmark */}
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle cx="12" cy="12" r="12" fill="#3B82F6" />
            <path
              d="M7 12.5L10.5 16L17 9"
              stroke="white"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        {/* Bio */}
        <p className="text-[14px] text-gray-500 leading-snug mb-4 px-2">
          {profileData.bio ||
            "Senior Software Engineer & Programming Instructor"}
        </p>

        {/* Location */}
        <div className="flex items-center gap-1.5 text-[13px] text-gray-500 mb-4">
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
            <circle cx="12" cy="9" r="2.5" />
          </svg>
          <span>{profileData.location || "San Francisco, CA, USA"}</span>
        </div>

        {/* Rating */}
        <div className="flex items-center gap-1 mb-6">
          <div className="flex items-center" style={{ color: "#EC8936" }}>
            {[...Array(5)].map((_, i) => (
              <svg
                key={i}
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="#EC8936"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>
            ))}
          </div>
          <span
            className="text-[14px] font-bold ml-1"
            style={{ color: "#EC8936" }}
          >
            {profileData.rating || "4.8"}
          </span>
          <span className="text-[13px] text-gray-400">
            ({profileData.reviews || "112"} reviews)
          </span>
        </div>

        {/* Info List */}
        <div className="w-full space-y-3.5 text-left mb-6">
          {/* Experience - Graduation Cap */}
          <div className="flex items-center gap-3 text-[14px] text-gray-700 font-medium">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#EC8936"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
              <path d="M6 12v5c3 3 9 3 12 0v-5" />
            </svg>
            <span>{profileData.experience || "8 Years of experience"}</span>
          </div>

          {/* Lessons - File/Doc icon */}
          <div className="flex items-center gap-3 text-[14px] text-gray-700 font-medium">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#EC8936"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14 2 14 8 20 8" />
              <line x1="16" y1="13" x2="8" y2="13" />
              <line x1="16" y1="17" x2="8" y2="17" />
              <polyline points="10 9 9 9 8 9" />
            </svg>
            <span>
              {profileData.lessonsCompleted || "200+ Lessons completed"}
            </span>
          </div>

          {/* Languages - Translate/Aあ icon */}
          <div className="flex items-center gap-3 text-[14px] text-gray-700 font-medium">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#EC8936"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M3 5h9" />
              <path d="M9 3v2" />
              <path d="M11.5 13a5 5 0 0 1-5-5" />
              <path d="M4 9s1 2 4 3" />
              <path d="M14 19l2-5 2 5" />
              <path d="M14.8 17h2.4" />
            </svg>
            <span>{profileData.languages || "English, Hindi, Arabic"}</span>
          </div>
        </div>

        {/* Price */}
        <div className="w-full mb-6 text-left">
          <p className="text-[12px] text-gray-400 font-medium mb-1 uppercase tracking-wider">
            From
          </p>
          <p className="text-[28px] font-bold text-[#0E3128]">
            {profileData.price || "$29/hr"}
          </p>
        </div>

        {/* Edit Button */}
        <button
          onClick={() => navigate("/teacher/settings/edit/basic-info")}
          className="w-full bg-[#0E3128] hover:bg-[#0a251e] text-white py-3.5 rounded-xl text-[14px] font-bold transition-all active:scale-95 cursor-pointer shadow-sm"
        >
          Edit Profile
        </button>
      </div>

      {/* Right Content */}
      <div className="flex-1 bg-white rounded-3xl border border-gray-100 p-8 shadow-sm">
        {/* Tabs */}
        <div className="flex gap-8 border-b border-gray-100 mb-8">
          <button className="pb-3 text-[15px] font-bold text-[#0E3128] border-b-2 border-[#0E3128] -mb-px">
            About
          </button>
          <button className="pb-3 text-[15px] font-medium text-gray-400 hover:text-gray-600 transition-colors cursor-pointer">
            Availability
          </button>
        </div>

        <h3 className="text-[18px] font-bold text-[#0E3128] mb-4">About Me</h3>
        <p className="text-[14px] text-gray-600 leading-relaxed mb-6">
          {profileData.aboutMe ||
            "Hi! I'm Sarah, a full-stack developer with over 10 years of experience..."}
        </p>

        <h3 className="text-[18px] font-bold text-[#0E3128] mb-4">
          Teaching Skill
        </h3>
        <div className="grid grid-cols-2 gap-3 mb-8">
          {(profileData.skills.length > 0
            ? profileData.skills
            : ["React", "JavaScript", "Python"]
          ).map((skill) => (
            <div
              key={skill}
              className="flex items-center gap-2 bg-[#F0FDF4] rounded-xl px-4 py-3"
            >
              <CheckCircle2 size={14} className="text-[#16A34A]" />
              <span className="text-[13px] text-gray-700 font-semibold">
                {skill}
              </span>
            </div>
          ))}
        </div>

        <h3 className="text-[18px] font-bold text-[#0E3128] mb-4">
          Credentials & Experience
        </h3>
        <div className="space-y-3 mb-8">
          {(profileData.credentials.length > 0
            ? profileData.credentials
            : []
          ).map((c, i) => (
            <div
              key={i}
              className="flex items-center gap-3 bg-gray-50 rounded-xl px-4 py-4"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#9CA3AF"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                <path d="M6 12v5c3 3 9 3 12 0v-5" />
              </svg>
              <span className="text-[14px] text-gray-700 font-semibold">
                {c.degree}, {c.school}
              </span>
            </div>
          ))}
        </div>

        {/* Video Placeholder */}
        <div className="relative rounded-2xl overflow-hidden bg-gray-900 h-56 flex items-center justify-center">
          <img
            src="https://images.unsplash.com/photo-1543269865-cbf427effbad?w=800"
            alt="Intro"
            className="absolute inset-0 w-full h-full object-cover opacity-60"
          />
          <button className="relative z-10 w-16 h-16 bg-white rounded-full flex items-center justify-center hover:scale-105 transition-transform cursor-pointer">
            <span className="text-[#0E3128] text-xl ml-1">▶</span>
          </button>
        </div>
      </div>
    </div>
  );
}
