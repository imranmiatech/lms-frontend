import { useEffect, useState } from "react";
import { toast } from "sonner";
import { 
  useGetNotificationPreferencesQuery, 
  useUpdateNotificationPreferencesMutation,
  NotificationPreferences as NotificationPreferencesType
} from "@/redux/features/studentDashboard/settings/settingsApi";

const PREFERENCE_CONFIG = [
  {
    id: "notifyCourseUpdates" as keyof NotificationPreferencesType,
    title: "Course Updates",
    description: "Get notified when courses are updated",
  },
  {
    id: "notifyNewContent" as keyof NotificationPreferencesType,
    title: "New Content",
    description: "Notifications about new courses and resources",
  },
  {
    id: "notifyLessonReminders" as keyof NotificationPreferencesType,
    title: "Lesson Reminders",
    description: "Get notified 1 hour before your lessons",
  },
  {
    id: "notifyNewMessages" as keyof NotificationPreferencesType,
    title: "New Messages",
    description: "Receive alerts for new teacher messages",
  },
  {
    id: "notifyWeeklyDigest" as keyof NotificationPreferencesType,
    title: "Weekly Digest",
    description: "Weekly summary of your learning progress",
  },
];

export default function NotificationPreferences() {
  const { data: response, isLoading: isFetching } = useGetNotificationPreferencesQuery();
  const [updatePreferences, { isLoading: isUpdating }] = useUpdateNotificationPreferencesMutation();
  
  const [preferences, setPreferences] = useState<NotificationPreferencesType>({
    notifyCourseUpdates: true,
    notifyNewContent: true,
    notifyLessonReminders: true,
    notifyNewMessages: true,
    notifyWeeklyDigest: false,
  });

  // Sync with API data
  useEffect(() => {
    if (response?.data) {
      setPreferences(response.data);
    }
  }, [response]);

  const togglePreference = (id: keyof NotificationPreferencesType) => {
    setPreferences((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const handleSave = async () => {
    try {
      const res = await updatePreferences(preferences).unwrap();
      toast.success(res.message || "Notification preferences updated successfully");
    } catch (err: any) {
      toast.error(err?.data?.message || err?.error || "Failed to update preferences.");
    }
  };

  if (isFetching) {
    return (
      <div className="bg-white rounded-[20px] border border-gray-100 p-6 sm:p-8">
        <h2 className="text-[20px] sm:text-[22px] font-semibold text-[#111827] mb-6 sm:mb-8">
          Notification Preferences
        </h2>
        <div className="text-gray-500">Loading preferences...</div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-[20px] border border-gray-100 p-6 sm:p-8">
      <h2 className="text-[20px] sm:text-[22px] font-semibold text-[#111827] mb-6 sm:mb-8">
        Notification Preferences
      </h2>

      <div className="flex flex-col gap-6 mb-8">
        {PREFERENCE_CONFIG.map((config, index) => (
          <div
            key={config.id}
            className={`flex items-center justify-between gap-4 ${
              index !== PREFERENCE_CONFIG.length - 1
                ? "pb-6 border-b border-gray-100"
                : ""
            }`}
          >
            <div className="flex flex-col gap-1">
              <span className="text-[14px] sm:text-[15px] font-medium text-[#374151]">
                {config.title}
              </span>
              <span className="text-[13px] sm:text-[14px] text-gray-500">
                {config.description}
              </span>
            </div>

            {/* Custom Toggle Switch */}
            <button
              onClick={() => togglePreference(config.id)}
              className={`relative w-11 h-6 rounded-full transition-colors duration-300 shrink-0 ${
                preferences[config.id] ? "bg-[#0E3128]" : "bg-gray-200"
              }`}
            >
              <div
                className={`absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-white rounded-full transition-transform duration-300 shadow-sm ${
                  preferences[config.id] ? "left-[24px]" : "left-1"
                }`}
              />
            </button>
          </div>
        ))}
      </div>

      <button 
        onClick={handleSave}
        disabled={isUpdating}
        className="w-full sm:w-auto px-5 sm:px-6 py-2.5 sm:py-3 bg-[#0E3128] hover:bg-[#0a241d] text-white text-[14px] sm:text-[15px] font-medium rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isUpdating ? "Saving..." : "Save changes"}
      </button>
    </div>
  );
}
