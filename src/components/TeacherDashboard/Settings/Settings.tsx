// components/TeacherDashboard/Settings/Settings.tsx

import { useState } from "react";
import { User, CreditCard, Bell, Shield, Pencil } from "lucide-react";
import BasicInfoPage from "./BasicInfoPage";
import ProfileInfoPage from "./ProfileInfoPage";
import ProfileInfo2Page from "./ProfileInfo2Page";
import ProfileViewPage from "./ProfileViewPage";
import PaymentBillingTab from "./PaymentBillingTab";
import NotificationTab from "./NotificationTab";
import SecurityTab from "./SecurityTab";

type TabType = "profile" | "payment" | "notification" | "security";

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
  avatarFile: File | null;
  introVideoFile: File | null;
  education: Education[];
  availability: {
    days: string[];
    from: string;
    to: string;
  };
}

export default function Settings() {
  const [activeTab, setActiveTab] = useState<TabType>("profile");
  const [isEditing, setIsEditing] = useState(false);

  const [basicInfo, setBasicInfo] = useState<BasicInfoData>({
    name: "Morgan Pill",
    email: "pro@gmail.com",
    teachingCategory: "Programming",
    yearsOfExperience: "5",
    bio: "Programming tutor focused on practical learning.",
    languages: ["English"],
    aboutYou: "I help students learn programming with real projects.",
    skills: ["Python", "Web Development"],
  });

  const [profileInfo, setProfileInfo] = useState<ProfileInfoData>({
    photoUrl: "https://example.com/avatar.jpg",
    avatarFile: null,
    introVideoFile: null,
    education: [
      {
        id: "1",
        school: "National University of USA",
        country: "United States",
        city: "New York",
        degree: "Bachelor of Philosophy",
        passingYear: "2020",
      },
    ],
    availability: {
      days: ["MONDAY", "FRIDAY"],
      from: "09:00",
      to: "17:00",
    },
  });

  const handleBasicInfoUpdate = (data: BasicInfoData) => {
    setBasicInfo(data);
  };

  const handleProfileInfoUpdate = (data: ProfileInfoData) => {
    setProfileInfo(data);
  };

  // ✅ FIXED HERE (important change)
  const handleProfileInfoSave = async (
    data: ProfileInfoData,
  ): Promise<void> => {
    setProfileInfo(data);
    setIsEditing(false);
  };

  const tabs = [
    { id: "profile", icon: User, label: "Profile" },
    { id: "payment", icon: CreditCard, label: "Payment" },
    { id: "notification", icon: Bell, label: "Notification" },
    { id: "security", icon: Shield, label: "Security" },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case "profile":
        if (isEditing) {
          return (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-gray-900">
                  Edit Profile
                </h2>
                <button
                  onClick={() => setIsEditing(false)}
                  className="text-gray-500 hover:text-gray-700 transition-colors"
                >
                  Cancel
                </button>
              </div>

              <BasicInfoPage
                data={basicInfo}
                onUpdate={handleBasicInfoUpdate}
              />

              <ProfileInfoPage
                data={profileInfo}
                onUpdate={handleProfileInfoUpdate}
              />

              <ProfileInfo2Page
                data={profileInfo}
                onSave={handleProfileInfoSave} // ✅ now matches Promise<void>
              />
            </div>
          );
        }

        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-gray-900">
                Profile Overview
              </h2>

              <button
                onClick={() => setIsEditing(true)}
                className="flex items-center gap-2 bg-[#0E3128] hover:bg-black text-white px-4 py-2 rounded-xl text-sm font-semibold transition-colors"
              >
                <Pencil size={16} />
                Edit Profile
              </button>
            </div>

            <ProfileViewPage
              profileData={{
                name: basicInfo.name,
                bio: basicInfo.bio,
                location: "United States, Los Angeles",
                rating: 4.8,
                reviews: 112,
                experience: `${basicInfo.yearsOfExperience} Years of experience`,
                lessonsCompleted: "200+ Lessons completed",
                languages: basicInfo.languages.join(", "),
                price: `$${25}/hr`,
                aboutMe: basicInfo.aboutYou,
                skills: basicInfo.skills,
                credentials: profileInfo.education.map((edu) => ({
                  degree: edu.degree,
                  school: edu.school,
                })),
                photoUrl: profileInfo.photoUrl,
              }}
            />
          </div>
        );

      case "payment":
        return <PaymentBillingTab />;
      case "notification":
        return <NotificationTab />;
      case "security":
        return <SecurityTab />;
      default:
        return null;
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-6">
      <div className="mb-6 border-b border-gray-100">
        <div className="flex flex-wrap gap-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as TabType)}
              className={`flex items-center gap-2 px-4 py-2.5 text-[14px] font-medium transition-all rounded-xl ${
                activeTab === tab.id
                  ? "bg-[#0E3128] text-white shadow-sm"
                  : "text-gray-500 hover:bg-gray-50 hover:text-gray-700"
              }`}
            >
              <tab.icon size={18} />
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6">{renderContent()}</div>
    </div>
  );
}
