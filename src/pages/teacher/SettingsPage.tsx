import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  useGetMyProfileQuery,
  useUpdateMyProfileMutation,
} from "@/redux/features/auth/authApi";
import { User } from "lucide-react";

import BasicInfoPage from "../../components/TeacherDashboard/Settings/BasicInfoPage";
import ProfileInfoPage from "../../components/TeacherDashboard/Settings/ProfileInfoPage";
import ProfileInfo2Page from "../../components/TeacherDashboard/Settings/ProfileInfo2Page";
import SecurityTab from "../../components/TeacherDashboard/Settings/SecurityTab";
import PaymentBillingTab from "../../components/TeacherDashboard/Settings/PaymentBillingTab";
import NotificationTab from "../../components/TeacherDashboard/Settings/NotificationTab";

type MainTab = "Profile" | "Security" | "Payment & Billing" | "Notification";

const MAIN_TABS: MainTab[] = [
  "Profile",
  "Security",
  "Payment & Billing",
  "Notification",
];

interface BasicInfoData {
  name: string;
  email: string;
  teachingCategory: string;
  yearsOfExperience: string;
  bio: string;
  languages: string[];
  aboutYou: string;
  skills: string[];
  location?: string;
  country?: string;
  city?: string;
  rating?: number | null;
  reviews?: number;
  lessons?: number;
  price?: number;
  sessionDuration?: number;
}

interface Education {
  id: string;
  school: string;
  degree: string;
  country: string;
  city: string;
  passingYear: string;
}

interface ProfileInfoData {
  photoUrl: string;
  avatarFile: File | null;
  introVideoFile: File | null;
  videoUrl?: string | null;
  education: Education[];
  availability: { days: string[]; from: string; to: string };
}

function TabBar({
  active,
  onChange,
}: {
  active: MainTab;
  onChange: (t: MainTab) => void;
}) {
  return (
    <div className="flex items-center border-b border-gray-200 mb-6 gap-4 sm:gap-6 md:gap-8 overflow-x-auto">
      {MAIN_TABS.map((tab) => (
        <button
          key={tab}
          onClick={() => onChange(tab)}
          className={`relative pb-3 text-[13px] sm:text-[14px] md:text-[15px] font-medium whitespace-nowrap transition-all duration-200 cursor-pointer ${
            active === tab
              ? "text-gray-900"
              : "text-gray-400 hover:text-gray-600"
          }`}
        >
          {tab}
          <span
            className={`absolute bottom-0 left-0 right-0 h-[2px] rounded-full transition-all duration-300 ${
              active === tab
                ? "bg-gray-900 opacity-100"
                : "bg-transparent opacity-0"
            }`}
          />
        </button>
      ))}
    </div>
  );
}

function ProfileTabContent({
  basicInfo,
  profileInfo,
}: {
  basicInfo: BasicInfoData;
  profileInfo: ProfileInfoData;
}) {
  const [subTab, setSubTab] = useState<"About" | "Availability">("About");
  const navigate = useNavigate();

  const credentials = profileInfo.education.map((e) => ({
    degree: e.degree,
    school: e.school,
  }));

  return (
    <div className="flex flex-col lg:flex-row gap-4 sm:gap-5 lg:gap-6">
      <div className="w-full lg:w-[240px] xl:w-[260px] shrink-0 bg-white rounded-2xl border border-gray-200 p-4 sm:p-5 md:p-6 flex flex-col items-center text-center self-start">
        {profileInfo.photoUrl ? (
          <img
            src={profileInfo.photoUrl}
            alt="Profile"
            className="w-[90px] h-[100px] sm:w-[110px] sm:h-[120px] md:w-[120px] md:h-[130px] rounded-xl object-cover mb-3 sm:mb-4"
          />
        ) : (
          <div className="w-[90px] h-[100px] sm:w-[110px] sm:h-[120px] md:w-[120px] md:h-[130px] rounded-xl bg-gray-100 flex items-center justify-center mb-3 sm:mb-4 text-gray-400">
            <User size={48} strokeWidth={1.5} />
          </div>
        )}

        <div className="flex items-center justify-center gap-1.5 mb-1">
          <span className="text-[14px] sm:text-[15px] md:text-[16px] font-semibold text-gray-900">
            {basicInfo.name || "Not provided"}
          </span>
          <svg
            width="16"
            height="16"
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

        <p className="text-[11px] sm:text-[12px] text-gray-500 mb-2 sm:mb-3 leading-snug">
          {basicInfo.bio || "No bio provided"}
        </p>

        <div className="flex items-center justify-center gap-1 text-[11px] sm:text-[12px] text-gray-500 mb-2 sm:mb-3">
          <svg
            width="12"
            height="12"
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
          <span>{basicInfo.location || "Location not provided"}</span>
        </div>

        <div className="flex items-center justify-center gap-1 mb-4 sm:mb-5">
          <div className="flex">
            {[...Array(5)].map((_, i) => (
              <svg
                key={i}
                width="13"
                height="13"
                viewBox="0 0 24 24"
                fill="#EC8936"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>
            ))}
          </div>
          <span className="text-[12px] sm:text-[13px] font-bold text-[#EC8936]">
            {basicInfo.rating || 0}
          </span>
          <span className="text-[11px] sm:text-[12px] text-gray-400">
            ({basicInfo.reviews || 0} reviews)
          </span>
        </div>

        <div className="w-full space-y-1.5 sm:space-y-2 text-left mb-4 sm:mb-5">
          <div className="flex items-center gap-2 text-[11px] sm:text-[12px] text-gray-600">
            <svg
              width="15"
              height="15"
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
            <span>
              {basicInfo.yearsOfExperience || "0"} Years of experience
            </span>
          </div>

          <div className="flex items-center gap-2 text-[11px] sm:text-[12px] text-gray-600">
            <svg
              width="15"
              height="15"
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
            <span>{basicInfo.lessons || 0} Lessons completed</span>
          </div>

          <div className="flex items-center gap-2 text-[11px] sm:text-[12px] text-gray-600">
            <svg
              width="15"
              height="15"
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
            <span>
              {basicInfo.languages.length > 0
                ? basicInfo.languages.join(", ")
                : "No languages provided"}
            </span>
          </div>
        </div>

        <div className="w-full mb-4 sm:mb-5 text-left">
          <p className="text-[10px] sm:text-[11px] text-gray-400 mb-0.5">
            From
          </p>
          <p className="text-[20px] sm:text-[22px] font-bold text-green-900">
            €{basicInfo.price || 0}/hr
          </p>
        </div>

        <button
          onClick={() => navigate("/teacher/settings/edit/basic-info")}
          className="w-full bg-[#0E3128] hover:bg-[#0a2420] text-white py-2.5 sm:py-3 rounded-xl text-[13px] sm:text-[14px] font-semibold transition-colors cursor-pointer"
        >
          Edit Profile
        </button>
      </div>

      <div className="flex-1 bg-white rounded-2xl border border-gray-200 p-4 sm:p-5 md:p-6">
        <div className="flex border-b border-gray-200 mb-4 sm:mb-6">
          {(["About", "Availability"] as const).map((t) => (
            <button
              key={t}
              onClick={() => setSubTab(t)}
              className={`relative pb-3 mr-6 sm:mr-8 text-[13px] sm:text-[14px] md:text-[15px] font-medium transition-all duration-200 cursor-pointer ${
                subTab === t
                  ? "text-gray-900"
                  : "text-gray-400 hover:text-gray-700"
              }`}
            >
              {t}
              <span
                className={`absolute bottom-0 left-0 right-0 h-[2px] rounded-full transition-all duration-300 ${
                  subTab === t ? "bg-gray-900" : "bg-transparent"
                }`}
              />
            </button>
          ))}
        </div>

        {subTab === "About" && (
          <>
            <h3 className="text-[15px] sm:text-[16px] md:text-[18px] font-bold text-gray-900 mb-2 sm:mb-3">
              About Me
            </h3>
            <div
              className="text-[12px] sm:text-[13px] md:text-[14px] text-gray-600 leading-[1.7] mb-4 sm:mb-6 [&_p]:mb-3 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:mt-2 [&_li]:mb-1.5"
              dangerouslySetInnerHTML={{
                __html: basicInfo.aboutYou || "<p>No description provided.</p>",
              }}
            />

            <h3 className="text-[15px] sm:text-[16px] md:text-[18px] font-bold text-gray-900 mb-2 sm:mb-3">
              Teaching Skill
            </h3>
            <div className="grid grid-cols-2 gap-1.5 sm:gap-2 mb-4 sm:mb-6">
              {basicInfo.skills.map((skill) => (
                <div
                  key={skill}
                  className="flex items-center gap-1.5 sm:gap-2 bg-[#F0FAF4] rounded-lg px-2.5 sm:px-3 py-2 sm:py-2.5"
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#16A34A"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z" />
                    <path d="m9 12 2 2 4-4" />
                  </svg>
                  <span className="text-[11px] sm:text-[12px] md:text-[13px] text-gray-700 font-medium">
                    {skill}
                  </span>
                </div>
              ))}
            </div>

            <h3 className="text-[15px] sm:text-[16px] md:text-[18px] font-bold text-gray-900 mb-2 sm:mb-3">
              Credentials & Experience
            </h3>
            <div className="space-y-1.5 sm:space-y-2 mb-4 sm:mb-6">
              {credentials.map((c, i) => (
                <div
                  key={i}
                  className="flex items-center gap-2 sm:gap-3 bg-gray-50 rounded-xl px-3 sm:px-4 py-2.5 sm:py-3"
                >
                  <svg
                    width="15"
                    height="15"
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
                  <span className="text-[12px] sm:text-[13px] md:text-[14px] text-gray-700 font-medium">
                    {c.degree}, {c.school}
                  </span>
                </div>
              ))}
            </div>

            <div className="relative rounded-xl overflow-hidden h-40 sm:h-48 md:h-52 flex items-center justify-center bg-gray-900">
              {profileInfo.videoUrl ? (
                <video
                  src={profileInfo.videoUrl}
                  controls
                  className="absolute inset-0 w-full h-full object-cover"
                />
              ) : (
                <div className="text-gray-400 text-sm">
                  No intro video provided
                </div>
              )}
            </div>
          </>
        )}

        {subTab === "Availability" && (
          <div>
            <h3 className="text-[15px] sm:text-[16px] font-bold text-gray-900 mb-2 sm:mb-3">
              Available Days
            </h3>
            <div className="flex flex-wrap gap-2 mb-4">
              {profileInfo.availability.days.map((day) => (
                <span
                  key={day}
                  className="bg-gray-100 text-gray-700 px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl text-[12px] sm:text-[14px] font-medium"
                >
                  {day}
                </span>
              ))}
            </div>
            <div className="flex gap-6 sm:gap-8 mt-3 sm:mt-4">
              <div>
                <p className="text-[11px] sm:text-[13px] text-gray-400 mb-1">
                  From
                </p>
                <p className="text-[13px] sm:text-[15px] font-semibold text-gray-800">
                  {profileInfo.availability.from || "Not set"}
                </p>
              </div>
              <div>
                <p className="text-[11px] sm:text-[13px] text-gray-400 mb-1">
                  To
                </p>
                <p className="text-[13px] sm:text-[15px] font-semibold text-gray-800">
                  {profileInfo.availability.to || "Not set"}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

const DEFAULT_BASIC_INFO: BasicInfoData = {
  name: "Sarah John",
  email: "sofia@gmail.com",
  teachingCategory: "Programming",
  yearsOfExperience: "8",
  bio: "Senior Software Engineer & Programming Instructor",
  languages: ["English", "Hindi", "Arabic"],
  aboutYou: `<p style="margin-bottom:12px">Hi! I'm David, a full-stack developer with over 10 years of experience in the tech industry. I've worked at companies like Google and Microsoft, and I'm passionate about teaching others to code. I specialize in JavaScript, React, Node.js, and Python. My teaching style is hands-on and project-based - we'll build real applications together while learning fundamental concepts. Whether you're a complete beginner or looking to level up your skills, I'll create a personalized learning plan tailored to your goals and pace.</p><ul style="list-style:disc;padding-left:20px;margin-top:8px"><li style="margin-bottom:6px">Project-based learning with real-world applications</li><li style="margin-bottom:6px">Step-by-step explanations with visual diagrams</li><li style="margin-bottom:6px">Code reviews and best practices feedback</li></ul>`,
  skills: [
    "JavaScript & ES6+",
    "React & Next.js",
    "Node.js & Express",
    "Python & Django",
    "Database Design (SQL & NoSQL)",
    "Git & Version Control",
    "API Development",
    "Algorithm & Data Structures",
  ],
};

const DEFAULT_PROFILE_INFO: ProfileInfoData = {
  photoUrl: "",
  avatarFile: null,
  introVideoFile: null,
  education: [
    {
      id: "1",
      school: "Stanford University",
      degree: "BS Computer Science",
      country: "USA",
      city: "Stanford",
      passingYear: "2014",
    },
    {
      id: "2",
      school: "Stanford University",
      degree: "MS Computer Science",
      country: "USA",
      city: "Stanford",
      passingYear: "2016",
    },
  ],
  availability: { days: ["Saturday", "Friday"], from: "12:00", to: "14:00" },
};

export default function SettingsPage() {
  const location = useLocation();
  const isEditFlow = location.pathname.includes("/teacher/settings/edit");

  const getInitialTab = (): MainTab => {
    if (location.pathname.includes("security")) return "Security";
    if (location.pathname.includes("payment")) return "Payment & Billing";
    if (location.pathname.includes("notification")) return "Notification";
    return "Profile";
  };

  const [activeTab, setActiveTab] = useState<MainTab>(getInitialTab());
  const [basicInfo, setBasicInfo] = useState<BasicInfoData>(DEFAULT_BASIC_INFO);
  const [profileInfo, setProfileInfo] =
    useState<ProfileInfoData>(DEFAULT_PROFILE_INFO);

  const { data: profileData, isLoading: isProfileLoading } =
    useGetMyProfileQuery();
  const [updateProfile] = useUpdateMyProfileMutation();

  useEffect(() => {
    if (profileData) {
      setBasicInfo({
        name: profileData.user?.fullName || "",
        email: profileData.user?.email || "",
        teachingCategory: profileData.teachingCategory || "",
        yearsOfExperience: profileData.yearOfExperience?.toString() || "",
        bio: profileData.bio || "",
        languages: profileData.languageExpertise
          ? profileData.languageExpertise.split(",").map((s) => s.trim())
          : [],
        aboutYou: profileData.aboutMe || "",
        skills: profileData.teachingSkills || [],
        location:
          profileData.city && profileData.country
            ? `${profileData.city}, ${profileData.country}`
            : profileData.country || profileData.city || "",
        country: profileData.country || "",
        city: profileData.city || "",
        rating: profileData.averageRating,
        reviews: profileData.totalReviews,
        lessons: profileData.completedCoursesCount,
        price: profileData.pricePerHour || 0,
        sessionDuration: profileData.sessionDuration || 0,
      });

      const dayMap: Record<string, string> = {
        MONDAY: "Monday",
        TUESDAY: "Tuesday",
        WEDNESDAY: "Wednesday",
        THURSDAY: "Thursday",
        FRIDAY: "Friday",
        SATURDAY: "Saturday",
        SUNDAY: "Sunday",
      };

      setProfileInfo({
        photoUrl: profileData.avatarUrl || "",
        avatarFile: null,
        introVideoFile: null,
        videoUrl: profileData.videoUrl,
        education: (profileData.education || []).map((edu) => ({
          id: edu.id,
          school: edu.institution,
          degree: edu.degree,
          country: edu.country,
          city: edu.city,
          passingYear: edu.passingYear?.toString() || "",
        })),
        availability: {
          days: (profileData.availability || []).map(
            (a) => dayMap[a.dayOfWeek] || a.dayOfWeek,
          ),
          from: profileData.availability?.[0]?.startTime || "",
          to: profileData.availability?.[0]?.endTime || "",
        },
      });
    }
  }, [profileData]);

  const updateBasicInfo = (d: BasicInfoData) => setBasicInfo(d);
  const updateProfileInfo = (d: ProfileInfoData) => setProfileInfo(d);

  const handleFinalSave = async (finalProfileData: ProfileInfoData) => {
    const reverseDayMap: Record<string, string> = {
      Monday: "MONDAY",
      Tuesday: "TUESDAY",
      Wednesday: "WEDNESDAY",
      Thursday: "THURSDAY",
      Friday: "FRIDAY",
      Saturday: "SATURDAY",
      Sunday: "SUNDAY",
    };

    try {
      // 1. Upload files first using FormData to bypass strict JSON validation
      let hasFiles = false;
      const formData = new FormData();
      if (finalProfileData.avatarFile) {
        formData.append("avatarFile", finalProfileData.avatarFile);
        hasFiles = true;
      }
      if (finalProfileData.introVideoFile) {
        formData.append("videoFile", finalProfileData.introVideoFile);
        hasFiles = true;
      }

      if (hasFiles) {
        await updateProfile(formData).unwrap();
      }

      // 2. Send the rest of the profile data as application/json
      const payload = {
        fullName: basicInfo.name,
        country: basicInfo.country || undefined,
        city: basicInfo.city || undefined,
        teachingCategory: basicInfo.teachingCategory,
        yearOfExperience: Number(basicInfo.yearsOfExperience) || 0,
        pricePerHour: basicInfo.price ? Number(basicInfo.price) : undefined,
        sessionDuration: basicInfo.sessionDuration
          ? Number(basicInfo.sessionDuration)
          : undefined,
        bio: basicInfo.bio,
        languageExpertise: basicInfo.languages.join(", "),
        aboutMe: basicInfo.aboutYou,
        teachingSkills: basicInfo.skills,
        education: finalProfileData.education.map((e) => ({
          institution: e.school,
          country: e.country,
          city: e.city,
          degree: e.degree,
          passingYear: Number(e.passingYear) || 2020,
        })),
        availability: finalProfileData.availability.days.map((day) => ({
          dayOfWeek: reverseDayMap[day] || day.toUpperCase(),
          startTime: finalProfileData.availability.from || "09:00",
          endTime: finalProfileData.availability.to || "17:00",
          timezone: "Asia/Dhaka",
        })),
      };

      await updateProfile(payload).unwrap();
      setProfileInfo(finalProfileData);
    } catch (error) {
      console.error("Profile update failed", error);
      throw error;
    }
  };

  const editStep = location.pathname.split("/").pop();

  return (
    <div className="bg-[#F9FAFB] min-h-full">
      {!isEditFlow && (
        <div className="mb-4 sm:mb-6">
          <h1 className="text-[22px] sm:text-[25px] md:text-[28px] font-medium text-gray-900">
            Settings
          </h1>
          <p className="text-[12px] sm:text-[13px] md:text-[14px] text-gray-500 mt-1">
            Manage your account and preferences
          </p>
        </div>
      )}

      {isEditFlow ? (
        <>
          {editStep === "basic-info" && (
            <BasicInfoPage data={basicInfo} onUpdate={updateBasicInfo} />
          )}
          {editStep === "profile-info" && (
            <ProfileInfoPage data={profileInfo} onUpdate={updateProfileInfo} />
          )}
          {editStep === "profile-info-2" && (
            <ProfileInfo2Page data={profileInfo} onSave={handleFinalSave} />
          )}
        </>
      ) : isProfileLoading ? (
        <div className="flex items-center justify-center h-64">
          <p className="text-gray-500">Loading profile...</p>
        </div>
      ) : (
        <>
          <TabBar active={activeTab} onChange={setActiveTab} />
          {activeTab === "Profile" && (
            <ProfileTabContent
              basicInfo={basicInfo}
              profileInfo={profileInfo}
            />
          )}
          {activeTab === "Security" && <SecurityTab />}
          {activeTab === "Payment & Billing" && <PaymentBillingTab />}
          {activeTab === "Notification" && <NotificationTab />}
        </>
      )}
    </div>
  );
}
