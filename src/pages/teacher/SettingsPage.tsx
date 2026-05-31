import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

// Sub-pages

import BasicInfoPage from "../../components/TeacherDashboard/Settings/BasicInfoPage";
import ProfileInfoPage from "../../components/TeacherDashboard/Settings/ProfileInfoPage";
import ProfileInfo2Page from "../../components/TeacherDashboard/Settings/ProfileInfo2Page";
import SecurityTab from "../../components/TeacherDashboard/Settings/SecurityTab";
import PaymentBillingTab from "../../components/TeacherDashboard/Settings/PaymentBillingTab";
import NotificationTab from "../../components/TeacherDashboard/Settings/NotificationTab";

// ─── Types ────────────────────────────────────────────────────────────────────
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

// ─── Tab Bar ─────────────────────────────────────────────────────────────────
function TabBar({
  active,
  onChange,
}: {
  active: MainTab;
  onChange: (t: MainTab) => void;
}) {
  return (
    <div className="flex items-center gap-0 border-b border-gray-200 mb-6 overflow-x-auto">
      {MAIN_TABS.map((tab) => (
        <button
          key={tab}
          onClick={() => onChange(tab)}
          className={`relative pb-3 px-1 mr-6 text-[15px] font-medium whitespace-nowrap transition-all duration-200 ${
            active === tab
              ? "text-gray-900"
              : "text-gray-400 hover:text-gray-600"
          }`}
        >
          {tab}
          <span
            className={`absolute bottom-0 left-0 right-0 h-0.5 rounded-full transition-all duration-300 ${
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

// ─── Profile View with tabs (About/Availability) ──────────────────────────────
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
    <div className="flex flex-col lg:flex-row gap-6">
      {/* Left Card */}
      <div className="w-full lg:w-72 shrink-0 bg-white rounded-2xl border border-gray-200 p-6 flex flex-col items-center text-center">
        <img
          src={profileInfo.photoUrl || "https://i.pravatar.cc/120?img=47"}
          alt="Profile"
          className="w-28 h-28 rounded-xl object-cover mb-4"
        />
        <div className="flex items-center gap-1.5 mb-1">
          <span className="text-[17px] font-bold text-gray-900">
            {basicInfo.name || "Sarah John"}
          </span>
          <span className="text-blue-500 text-[14px]">✓</span>
        </div>
        <p className="text-[13px] text-gray-500 mb-3">
          {basicInfo.bio || "Senior Software Engineer & Programming Instructor"}
        </p>
        <div className="flex items-center gap-1 text-[13px] text-gray-500 mb-3">
          <span>📍</span>
          <span>San Francisco, CA, USA</span>
        </div>
        <div className="flex items-center gap-1 mb-5">
          <span className="text-yellow-400 text-[14px]">★★★★★</span>
          <span className="text-[14px] font-bold text-gray-800">4.8</span>
          <span className="text-[13px] text-gray-400">(112 reviews)</span>
        </div>
        <div className="w-full space-y-2.5 text-left mb-5">
          <div className="flex items-center gap-2 text-[13px] text-gray-600">
            <span>🎓</span>
            <span>{basicInfo.yearsOfExperience} Years of experience</span>
          </div>
          <div className="flex items-center gap-2 text-[13px] text-gray-600">
            <span>📚</span>
            <span>200+ Lessons completed</span>
          </div>
          <div className="flex items-center gap-2 text-[13px] text-gray-600">
            <span>🌐</span>
            <span>
              {basicInfo.languages.join(", ") || "English, Hindi, Arabic"}
            </span>
          </div>
        </div>
        <div className="w-full mb-5 text-left">
          <p className="text-[12px] text-gray-400 mb-1">From</p>
          <p className="text-[22px] font-bold text-gray-900">$29/hr</p>
        </div>
        <button
          onClick={() => navigate("/teacher/settings/edit/basic-info")}
          className="w-full bg-gray-800 hover:bg-gray-700 text-white py-3 rounded-xl text-[14px] font-semibold transition-colors"
        >
          Edit Profile
        </button>
      </div>

      {/* Right Content */}
      <div className="flex-1 bg-white rounded-2xl border border-gray-200 p-6">
        {/* Sub tabs */}
        <div className="flex gap-6 border-b border-gray-200 mb-6">
          {(["About", "Availability"] as const).map((t) => (
            <button
              key={t}
              onClick={() => setSubTab(t)}
              className={`pb-3 text-[15px] font-medium transition-all duration-200 relative ${
                subTab === t
                  ? "text-gray-900"
                  : "text-gray-400 hover:text-gray-600"
              }`}
            >
              {t}
              <span
                className={`absolute bottom-0 left-0 right-0 h-0.5 rounded-full transition-all duration-300 ${subTab === t ? "bg-gray-900" : "bg-transparent"}`}
              />
            </button>
          ))}
        </div>

        {subTab === "About" && (
          <>
            <h3 className="text-[18px] font-bold text-gray-900 mb-3">
              About Me
            </h3>
            <div
              className="text-[14px] text-gray-600 leading-relaxed mb-6 prose prose-sm max-w-none"
              dangerouslySetInnerHTML={{
                __html:
                  basicInfo.aboutYou ||
                  "<p>Hi! I'm David, a full-stack developer with over 10 years of experience in the tech industry. I've worked at companies like Google and Microsoft, and I'm passionate about teaching others to code.</p><ul><li>Project-based learning with real-world applications</li><li>Step-by-step explanations with visual diagrams</li><li>Code reviews and best practices feedback</li></ul>",
              }}
            />

            <h3 className="text-[18px] font-bold text-gray-900 mb-3">
              Teaching Skill
            </h3>
            <div className="grid grid-cols-2 gap-2 mb-6">
              {(basicInfo.skills.length > 0
                ? basicInfo.skills
                : [
                    "JavaScript & ES6+",
                    "React & Next.js",
                    "Node.js & Express",
                    "Python & Django",
                    "Database Design (SQL & NoSQL)",
                    "Git & Version Control",
                    "API Development",
                    "Algorithm & Data Structures",
                  ]
              ).map((skill) => (
                <div
                  key={skill}
                  className="flex items-center gap-2 bg-green-50 rounded-lg px-3 py-2.5"
                >
                  <span className="text-green-500 text-[14px]">✓</span>
                  <span className="text-[13px] text-gray-700 font-medium">
                    {skill}
                  </span>
                </div>
              ))}
            </div>

            <h3 className="text-[18px] font-bold text-gray-900 mb-3">
              Credentials & Experience
            </h3>
            <div className="space-y-2 mb-6">
              {(credentials.length > 0
                ? credentials
                : [
                    {
                      degree: "BS Computer Science",
                      school: "Stanford University",
                    },
                    {
                      degree: "MS Computer Science",
                      school: "Stanford University",
                    },
                  ]
              ).map((c, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3 bg-gray-50 rounded-xl px-4 py-3"
                >
                  <span className="text-gray-500">🎓</span>
                  <span className="text-[14px] text-gray-700 font-medium">
                    {c.degree}, {c.school}
                  </span>
                </div>
              ))}
            </div>

            <div className="relative rounded-xl overflow-hidden bg-gray-800 h-48 flex items-center justify-center">
              <img
                src="https://images.unsplash.com/photo-1543269865-cbf427effbad?w=800&auto=format&fit=crop&q=60"
                alt="Intro Video"
                className="absolute inset-0 w-full h-full object-cover opacity-70"
              />
              <button className="relative z-10 w-14 h-14 bg-white/90 rounded-full flex items-center justify-center hover:bg-white transition-colors">
                <span className="text-gray-800 text-xl ml-1">▶</span>
              </button>
            </div>
          </>
        )}

        {subTab === "Availability" && (
          <div>
            <h3 className="text-[16px] font-bold text-gray-900 mb-3">
              Available Days
            </h3>
            <div className="flex flex-wrap gap-2 mb-4">
              {(profileInfo.availability.days.length > 0
                ? profileInfo.availability.days
                : ["Saturday", "Friday"]
              ).map((day) => (
                <span
                  key={day}
                  className="bg-gray-100 text-gray-700 px-4 py-2 rounded-xl text-[14px] font-medium"
                >
                  {day}
                </span>
              ))}
            </div>
            <div className="flex gap-8 mt-4">
              <div>
                <p className="text-[13px] text-gray-400 mb-1">From</p>
                <p className="text-[15px] font-semibold text-gray-800">
                  {profileInfo.availability.from || "12:00 pm"}
                </p>
              </div>
              <div>
                <p className="text-[13px] text-gray-400 mb-1">To</p>
                <p className="text-[15px] font-semibold text-gray-800">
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

// ─── Default values ───────────────────────────────────────────────────────────
const DEFAULT_BASIC_INFO: BasicInfoData = {
  name: "Sarah John",
  email: "sofia@gmail.com",
  teachingCategory: "Programming",
  yearsOfExperience: "8",
  bio: "Senior Software Engineer & Programming Instructor",
  languages: ["English"],
  aboutYou:
    "<p>Hi! I'm David, a full-stack developer with over 10 years of experience in the tech industry. I've worked at companies like Google and Microsoft, and I'm passionate about teaching others to code. I specialize in JavaScript, React, Node.js, and Python.</p><ul><li>Project-based learning with real-world applications</li><li>Step-by-step explanations with visual diagrams</li><li>Code reviews and best practices feedback</li></ul>",
  skills: [
    "JavaScript & ES6+",
    "Node.js & Express",
    "Database Design (SQL & NoSQL)",
  ],
};

const DEFAULT_PROFILE_INFO: ProfileInfoData = {
  photoUrl: "",
  introVideoFile: null,
  education: [
    {
      id: "1",
      school: "National University of USA",
      degree: "Bachelor of Philosophy",
      country: "USA",
      city: "Los Angeles",
      passingYear: "2020",
    },
    {
      id: "2",
      school: "National University of USA",
      degree: "Masters of Philosophy",
      country: "USA",
      city: "Los Angeles",
      passingYear: "2022",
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

  // ── State persisted in localStorage so route changes don't wipe it ──
  const [basicInfo, setBasicInfo] = useState<BasicInfoData>(() => {
    try {
      const saved = localStorage.getItem("teacher_basic_info");
      return saved ? JSON.parse(saved) : DEFAULT_BASIC_INFO;
    } catch {
      return DEFAULT_BASIC_INFO;
    }
  });

  const [profileInfo, setProfileInfo] = useState<ProfileInfoData>(() => {
    try {
      const saved = localStorage.getItem("teacher_profile_info");
      return saved
        ? { ...JSON.parse(saved), introVideoFile: null }
        : DEFAULT_PROFILE_INFO;
    } catch {
      return DEFAULT_PROFILE_INFO;
    }
  });

  const updateBasicInfo = (d: BasicInfoData) => {
    setBasicInfo(d);
    localStorage.setItem("teacher_basic_info", JSON.stringify(d));
  };

  const updateProfileInfo = (d: ProfileInfoData) => {
    setProfileInfo(d);
    localStorage.setItem(
      "teacher_profile_info",
      JSON.stringify({ ...d, introVideoFile: null }),
    );
  };

  const editStep = location.pathname.split("/").pop();

  if (isEditFlow) {
    return (
      <div className="p-4 md:p-8 bg-[#F9FAFB] min-h-full">
        <div className="mb-6">
          <h1 className="text-[28px] font-bold text-gray-900">Settings</h1>
          <p className="text-[14px] text-gray-500 mt-1">
            Manage your account and preferences
          </p>
        </div>

        {editStep === "basic-info" && (
          <BasicInfoPage data={basicInfo} onUpdate={updateBasicInfo} />
        )}
        {editStep === "profile-info" && (
          <ProfileInfoPage data={profileInfo} onUpdate={updateProfileInfo} />
        )}
        {editStep === "profile-info-2" && (
          <ProfileInfo2Page data={profileInfo} onSave={updateProfileInfo} />
        )}
      </div>
    );
  }

  return (
    <div className="p-4 md:p-8 bg-[#F9FAFB] min-h-full">
      <div className="mb-6">
        <h1 className="text-[28px] font-bold text-gray-900">Settings</h1>
        <p className="text-[14px] text-gray-500 mt-1">
          Manage your account and preferences
        </p>
      </div>

      <TabBar active={activeTab} onChange={setActiveTab} />

      {activeTab === "Profile" && (
        <ProfileTabContent basicInfo={basicInfo} profileInfo={profileInfo} />
      )}
      {activeTab === "Security" && <SecurityTab />}
      {activeTab === "Payment & Billing" && <PaymentBillingTab />}
      {activeTab === "Notification" && <NotificationTab />}
    </div>
  );
}
