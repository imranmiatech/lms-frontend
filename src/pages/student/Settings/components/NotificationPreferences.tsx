import { useState } from "react";

export default function NotificationPreferences() {
  const [preferences, setPreferences] = useState([
    {
      id: "course_updates",
      title: "Course Updates",
      description: "Get notified when courses are updated",
      enabled: true,
    },
    {
      id: "new_content",
      title: "New Content",
      description: "Notifications about new courses and resources",
      enabled: true,
    },
    {
      id: "lesson_reminders",
      title: "Lesson Reminders",
      description: "Get notified 1 hour before your lessons",
      enabled: true,
    },
    {
      id: "new_messages",
      title: "New Messages",
      description: "Receive alerts for new teacher messages",
      enabled: true,
    },
    {
      id: "weekly_digest",
      title: "Weekly Digest",
      description: "Weekly summary of your learning progress",
      enabled: true,
    },
  ]);

  const togglePreference = (id: string) => {
    setPreferences((prev) =>
      prev.map((pref) =>
        pref.id === id ? { ...pref, enabled: !pref.enabled } : pref,
      ),
    );
  };

  return (
    <div className="bg-white rounded-[20px] border border-gray-100 p-6 sm:p-8">
      <h2 className="text-[20px] sm:text-[22px] font-semibold text-[#111827] mb-6 sm:mb-8">
        Notification Preferences
      </h2>

      <div className="flex flex-col gap-6 mb-8">
        {preferences.map((pref, index) => (
          <div
            key={pref.id}
            className={`flex items-center justify-between gap-4 ${
              index !== preferences.length - 1
                ? "pb-6 border-b border-gray-100"
                : ""
            }`}
          >
            <div className="flex flex-col gap-1">
              <span className="text-[14px] sm:text-[15px] font-medium text-[#374151]">
                {pref.title}
              </span>
              <span className="text-[13px] sm:text-[14px] text-gray-500">
                {pref.description}
              </span>
            </div>

            {/* Custom Toggle Switch */}
            <button
              onClick={() => togglePreference(pref.id)}
              className={`relative w-11 h-6 rounded-full transition-colors duration-300 shrink-0 ${
                pref.enabled ? "bg-[#0E3128]" : "bg-gray-200"
              }`}
            >
              <div
                className={`absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-white rounded-full transition-transform duration-300 shadow-sm ${
                  pref.enabled ? "left-[24px]" : "left-1"
                }`}
              />
            </button>
          </div>
        ))}
      </div>

      <button className="w-full sm:w-auto px-5 sm:px-6 py-2.5 sm:py-3 bg-[#0E3128] hover:bg-[#0a241d] text-white text-[14px] sm:text-[15px] font-medium rounded-lg transition-colors">
        Save changes
      </button>
    </div>
  );
}
