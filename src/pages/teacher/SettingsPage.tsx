import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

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
  introVideoFile: File | null;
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

  const defaultSkills = [
    "JavaScript & ES6+",
    "React & Next.js",
    "Node.js & Express",
    "Python & Django",
    "Database Design (SQL & NoSQL)",
    "Git & Version Control",
    "API Development",
    "Algorithm & Data Structures",
  ];

  const displaySkills =
    basicInfo.skills.length > 0 ? basicInfo.skills : defaultSkills;

  const defaultCredentials = [
    { degree: "BS Computer Science", school: "Stanford University" },
    { degree: "MS Computer Science", school: "Stanford University" },
  ];

  const displayCredentials =
    credentials.length > 0 ? credentials : defaultCredentials;

  const defaultAbout = `<p style="margin-bottom:12px">Hi! I'm David, a full-stack developer with over 10 years of experience in the tech industry. I've worked at companies like Google and Microsoft, and I'm passionate about teaching others to code. I specialize in JavaScript, React, Node.js, and Python. My teaching style is hands-on and project-based - we'll build real applications together while learning fundamental concepts. Whether you're a complete beginner or looking to level up your skills, I'll create a personalized learning plan tailored to your goals and pace.</p><ul style="list-style:disc;padding-left:20px;margin-top:8px"><li style="margin-bottom:6px">Project-based learning with real-world applications</li><li style="margin-bottom:6px">Step-by-step explanations with visual diagrams</li><li style="margin-bottom:6px">Code reviews and best practices feedback</li></ul>`;

  return (
    <div className="flex flex-col lg:flex-row gap-4 sm:gap-5 lg:gap-6">
      {/* ── Left Profile Card ── */}
      <div className="w-full lg:w-[240px] xl:w-[260px] shrink-0 bg-white rounded-2xl border border-gray-200 p-4 sm:p-5 md:p-6 flex flex-col items-center text-center self-start">
        {/* Avatar */}
        <img
          src={profileInfo.photoUrl || "https://i.pravatar.cc/200?img=47"}
          alt="Profile"
          className="w-[90px] h-[100px] sm:w-[110px] sm:h-[120px] md:w-[120px] md:h-[130px] rounded-xl object-cover mb-3 sm:mb-4"
        />

        {/* Name + verified */}
        <div className="flex items-center justify-center gap-1.5 mb-1">
          <span className="text-[14px] sm:text-[15px] md:text-[16px] font-bold text-gray-900">
            {basicInfo.name || "Sarah John"}
          </span>
          <span className="text-blue-500 text-[13px] sm:text-[14px] md:text-[15px]">
            ✓
          </span>
        </div>

        {/* Bio */}
        <p className="text-[11px] sm:text-[12px] text-gray-500 mb-2 sm:mb-3 leading-snug">
          {basicInfo.bio || "Senior Software Engineer & Programming Instructor"}
        </p>

        {/* Location */}
        <div className="flex items-center justify-center gap-1 text-[11px] sm:text-[12px] text-gray-500 mb-2 sm:mb-3">
          <span className="text-[12px] sm:text-[13px]">📍</span>
          <span>San Francisco, CA, USA</span>
        </div>

        {/* Rating */}
        <div className="flex items-center justify-center gap-1 mb-4 sm:mb-5">
          <span className="text-[#D08B17] text-[12px] sm:text-[13px] tracking-tight">
            ★★★★★
          </span>
          <span className="text-[12px] sm:text-[13px] font-bold text-[#D08B17]">
            4.8
          </span>
          <span className="text-[11px] sm:text-[12px] text-gray-400">
            (112 reviews)
          </span>
        </div>

        {/* Stats */}
        <div className="w-full space-y-1.5 sm:space-y-2 text-left mb-4 sm:mb-5">
          <div className="flex items-center gap-2 text-[11px] sm:text-[12px] text-gray-600">
            <span className="text-[13px] sm:text-[14px]">🎓</span>
            <span>
              {basicInfo.yearsOfExperience || "8"} Years of experience
            </span>
          </div>
          <div className="flex items-center gap-2 text-[11px] sm:text-[12px] text-gray-600">
            <span className="text-[13px] sm:text-[14px]">📚</span>
            <span>200+ Lessons completed</span>
          </div>
          <div className="flex items-center gap-2 text-[11px] sm:text-[12px] text-gray-600">
            <span className="text-[13px] sm:text-[14px]">🌐</span>
            <span>
              {basicInfo.languages.join(", ") || "English, Hindi, Arabic"}
            </span>
          </div>
        </div>

        {/* Price */}
        <div className="w-full mb-4 sm:mb-5 text-left">
          <p className="text-[10px] sm:text-[11px] text-gray-400 mb-0.5">
            From
          </p>
          <p className="text-[20px] sm:text-[22px] font-bold text-gray-900">
            $29/hr
          </p>
        </div>

        {/* Edit Profile Button */}
        <button
          onClick={() => navigate("/teacher/settings/edit/basic-info")}
          className="w-full bg-[#0E3128] hover:bg-[#0a2420] text-white py-2.5 sm:py-3 rounded-xl text-[13px] sm:text-[14px] font-semibold transition-colors cursor-pointer"
        >
          Edit Profile
        </button>
      </div>

      {/* ── Right Content Card ── */}
      <div className="flex-1 bg-white rounded-2xl border border-gray-200 p-4 sm:p-5 md:p-6">
        {/* About / Availability sub-tabs */}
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

        {/* ── About Tab ── */}
        {subTab === "About" && (
          <>
            <h3 className="text-[15px] sm:text-[16px] md:text-[18px] font-bold text-gray-900 mb-2 sm:mb-3">
              About Me
            </h3>
            <div
              className="text-[12px] sm:text-[13px] md:text-[14px] text-gray-600 leading-[1.7] mb-4 sm:mb-6 [&_p]:mb-3 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:mt-2 [&_li]:mb-1.5"
              dangerouslySetInnerHTML={{
                __html: basicInfo.aboutYou || defaultAbout,
              }}
            />

            <h3 className="text-[15px] sm:text-[16px] md:text-[18px] font-bold text-gray-900 mb-2 sm:mb-3">
              Teaching Skill
            </h3>
            <div className="grid grid-cols-2 gap-1.5 sm:gap-2 mb-4 sm:mb-6">
              {displaySkills.map((skill) => (
                <div
                  key={skill}
                  className="flex items-center gap-1.5 sm:gap-2 bg-[#F0FAF4] rounded-lg px-2.5 sm:px-3 py-2 sm:py-2.5"
                >
                  <span className="text-green-500 text-[13px] sm:text-[15px] font-bold flex-shrink-0">
                    ✓
                  </span>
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
              {displayCredentials.map((c, i) => (
                <div
                  key={i}
                  className="flex items-center gap-2 sm:gap-3 bg-gray-50 rounded-xl px-3 sm:px-4 py-2.5 sm:py-3"
                >
                  <span className="text-gray-500 text-[14px] sm:text-[16px]">
                    🎓
                  </span>
                  <span className="text-[12px] sm:text-[13px] md:text-[14px] text-gray-700 font-medium">
                    {c.degree}, {c.school}
                  </span>
                </div>
              ))}
            </div>

            {/* Intro Video */}
            <div className="relative rounded-xl overflow-hidden h-40 sm:h-48 md:h-52 flex items-center justify-center bg-gray-900">
              <img
                src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=900&auto=format&fit=crop&q=70"
                alt="Intro Video"
                className="absolute inset-0 w-full h-full object-cover opacity-60"
              />
              <button className="relative z-10 w-12 h-12 sm:w-14 sm:h-14 bg-white/90 hover:bg-white rounded-full flex items-center justify-center transition-colors shadow-lg">
                <span className="text-gray-800 text-[18px] sm:text-[20px] ml-1">
                  ▶
                </span>
              </button>
            </div>
          </>
        )}

        {/* ── Availability Tab ── */}
        {subTab === "Availability" && (
          <div>
            <h3 className="text-[15px] sm:text-[16px] font-bold text-gray-900 mb-2 sm:mb-3">
              Available Days
            </h3>
            <div className="flex flex-wrap gap-2 mb-4">
              {(profileInfo.availability.days.length > 0
                ? profileInfo.availability.days
                : ["Saturday", "Friday"]
              ).map((day) => (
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
                  {profileInfo.availability.from || "12:00 pm"}
                </p>
              </div>
              <div>
                <p className="text-[11px] sm:text-[13px] text-gray-400 mb-1">
                  To
                </p>
                <p className="text-[13px] sm:text-[15px] font-semibold text-gray-800">
                  {profileInfo.availability.to || "2:00 pm"}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Default Data ─────────────────────────────────────────────────────────────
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

// ─── Main SettingsPage ────────────────────────────────────────────────────────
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

  const updateBasicInfo = (d: BasicInfoData) => {
    setBasicInfo(d);
  };

  const updateProfileInfo = (d: ProfileInfoData) => {
    setProfileInfo(d);
  };

  const editStep = location.pathname.split("/").pop();

  return (
    <div className="p-4 sm:p-6 md:p-8 bg-[#F9FAFB] min-h-full">
      <div className="mb-4 sm:mb-6">
        <h1 className="text-[22px] sm:text-[25px] md:text-[28px] font-bold text-gray-900">
          Settings
        </h1>
        <p className="text-[12px] sm:text-[13px] md:text-[14px] text-gray-500 mt-1">
          Manage your account and preferences
        </p>
      </div>

      {isEditFlow ? (
        <>
          {editStep === "basic-info" && (
            <BasicInfoPage data={basicInfo} onUpdate={updateBasicInfo} />
          )}
          {editStep === "profile-info" && (
            <ProfileInfoPage data={profileInfo} onUpdate={updateProfileInfo} />
          )}
          {editStep === "profile-info-2" && (
            <ProfileInfo2Page data={profileInfo} onSave={updateProfileInfo} />
          )}
        </>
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
